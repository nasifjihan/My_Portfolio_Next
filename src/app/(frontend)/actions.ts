"use server";

import config from "@payload-config";
import { after } from "next/server";
import { getPayload } from "payload";
import { z } from "zod";
import { contactSchema, HONEYPOT, type ContactFields } from "@/lib/contact";
import { getSiteSettings } from "@/lib/payload";

const HOUR_MS = 60 * 60 * 1000;
// shortcut: one limit for all visitors together, move to a per-visitor limit if real people hit it.
const MAX_PER_HOUR = 20;

const requestSchema = contactSchema.extend({ [HONEYPOT]: z.literal("") });

/** Emails the site owner. Best effort: the message is already in the admin inbox. */
async function notifyOwner({ name, phone, email, subject, message }: ContactFields) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;

  try {
    const site = await getSiteSettings();
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // resend.dev only delivers to the address the Resend account was opened with.
        from: "Portfolio <onboarding@resend.dev>",
        to: site.email,
        reply_to: email,
        subject: `Portfolio message: ${subject.replace(/\s+/g, " ")}`,
        text: `${message}\n\n--\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "not given"}\n\nReply to this email to answer.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend: ${response.status} ${await response.text()}`);
  } catch (error) {
    console.error("Contact form: message stored, but the email was not sent.", error);
  }
}

/** Stores a contact form message. Returns false if it was not stored, so the form can say so. */
export async function sendMessage(input: unknown): Promise<boolean> {
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success) return false;
  const { name, phone, email, subject, message } = parsed.data;

  try {
    const payload = await getPayload({ config });
    const { totalDocs } = await payload.count({
      collection: "messages",
      where: { createdAt: { greater_than: new Date(Date.now() - HOUR_MS).toISOString() } },
    });
    if (totalDocs >= MAX_PER_HOUR) {
      console.warn("Contact form: hourly limit reached, message not stored.");
      return false;
    }

    await payload.create({
      collection: "messages",
      data: { name, phone, email, subject, message },
    });
    after(() => notifyOwner({ name, phone, email, subject, message }));
    return true;
  } catch (error) {
    console.error("Contact form: message not stored.", error);
    return false;
  }
}
