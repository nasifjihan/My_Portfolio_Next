import type { GlobalConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
  },
  admin: {
    group: "Website",
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.siteSettings])],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      defaultValue: "Nasif Jihan",
    },
    {
      name: "role",
      type: "text",
      defaultValue: "MERN Stack Developer",
    },
    {
      name: "tagline",
      type: "text",
    },
    {
      name: "heroTaglines",
      type: "array",
      label: "Hero rotating taglines",
      fields: [
        {
          name: "text",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "url",
      type: "text",
      label: "Site URL",
    },
    {
      name: "email",
      type: "email",
    },
    {
      name: "phone",
      type: "text",
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "basedIn",
      type: "text",
    },
    {
      name: "employer",
      type: "text",
    },
    {
      name: "jobTitle",
      type: "text",
    },
    {
      name: "formEndpoint",
      type: "text",
      label: "Contact Form Endpoint",
    },
    {
      name: "resume",
      type: "upload",
      relationTo: "media",
      label: "Resume / CV (PDF)",
    },
    {
      name: "socials",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
        {
          name: "href",
          type: "text",
          required: true,
        },
      ],
    },
  ],
};
