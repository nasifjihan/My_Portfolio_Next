import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const Certifications: CollectionConfig = {
  slug: "certifications",
  // Rows are dragged into order. Bulk edit is off: it writes one value into every selected row.
  orderable: true,
  disableBulkEdit: true,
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
    description: "Drag a row to change the order. The first 4 are on the home page.",
    defaultColumns: ["name", "company", "date"],
    pagination: { defaultLimit: 100 },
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
  ],
};
