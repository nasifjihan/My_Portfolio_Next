import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const References: CollectionConfig = {
  slug: "references",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.references])],
    afterDelete: [() => revalidateContent([CONTENT_TAGS.references])],
  },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "designation", "company"],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "designation",
      type: "text",
    },
    {
      name: "company",
      type: "text",
    },
    {
      name: "address",
      type: "text",
    },
    {
      name: "desc",
      type: "textarea",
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
