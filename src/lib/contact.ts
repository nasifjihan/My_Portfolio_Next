import { z } from "zod";

/** Checked in the browser for quick feedback, and again on the server. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "This name is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Please enter a valid phone number.")
    .refine((value) => !value || value.length >= 6, "Please enter a valid phone number."),
  email: z.email("Please enter a valid email address.").max(254, "This email is too long."),
  subject: z
    .string()
    .trim()
    .min(2, "Please enter a subject.")
    .max(150, "Please use at most 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(5000, "Please use at most 5000 characters."),
});

export type ContactFields = z.infer<typeof contactSchema>;

/** Hidden from people. Bots that fill in every field give themselves away here. */
export const HONEYPOT = "company_website";
