import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const References: CollectionConfig = {
  slug: "references",
  // Rows are dragged into order. Bulk edit is off: it writes one value into every selected row.
  orderable: true,
  disableBulkEdit: true,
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
    description: "Drag a row to change the order.",
    defaultColumns: ["name", "designation", "company"],
    pagination: { defaultLimit: 100 },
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
  ],
};
