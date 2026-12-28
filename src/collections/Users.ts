import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  // One fixed account, written by `src/deploy-db.ts` from ADMIN_EMAIL / ADMIN_PASSWORD.
  access: {
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  auth: {
    // Secure over HTTPS in production; plain HTTP locally so the cookie is stored on localhost.
    cookies: {
      secure: process.env.NODE_ENV === "production",
    },
  },
  admin: {
    useAsTitle: "email",
  },
  fields: [
    {
      name: "name",
      type: "text",
    },
  ],
};
