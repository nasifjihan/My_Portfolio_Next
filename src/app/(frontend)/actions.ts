"use server";

import config from "@payload-config";
import { getPayload } from "payload";
import { z } from "zod";
import { contactSchema, HONEYPOT } from "@/lib/contact";

const HOUR_MS = 60 * 60 * 1000;
// shortcut: one limit for all visitors together, move to a per-visitor limit if real people hit it.
const MAX_PER_HOUR = 20;

const requestSchema = contactSchema.extend({ [HONEYPOT]: z.literal("") });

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
    return true;
  } catch (error) {
    console.error("Contact form: message not stored.", error);
    return false;
  }
}
