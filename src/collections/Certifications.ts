import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const Certifications: CollectionConfig = {
  slug: "certifications",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.certifications])],
    afterDelete: [() => revalidateContent([CONTENT_TAGS.certifications])],
  },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "company", "date"],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "company",
      type: "text",
    },
    {
      name: "date",
      type: "text",
    },
    {
      name: "link",
      type: "text",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "order",
      type: "number",
      admin: {
        position: "sidebar",
      },
    },
  ],
};
