import type { CollectionConfig } from "payload";

/** Written by the contact form (`sendMessage`). Only the signed-in admin can read or delete. */
export const Messages: CollectionConfig = {
  slug: "messages",
  access: {
    // Closed on the public API too, so nothing skips the checks in `sendMessage`.
    create: () => false,
  },
  admin: {
    group: "Inbox",
    useAsTitle: "subject",
    defaultColumns: ["subject", "name", "email", "read", "createdAt"],
    description: "Messages from the contact form, newest first.",
  },
  fields: [
    { name: "subject", type: "text", required: true, admin: { readOnly: true } },
    { name: "name", type: "text", required: true, admin: { readOnly: true } },
    { name: "email", type: "email", required: true, admin: { readOnly: true } },
    { name: "phone", type: "text", admin: { readOnly: true } },
    { name: "message", type: "textarea", required: true, admin: { readOnly: true, rows: 10 } },
    {
      name: "read",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description: "Tick and save when you have dealt with it.",
      },
    },
  ],
};
