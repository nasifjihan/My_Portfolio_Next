import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const Resume: CollectionConfig = {
  slug: "resume",
  // Rows are dragged into order. Bulk edit is off: it writes one value into every selected row.
  orderable: true,
  disableBulkEdit: true,
  labels: { singular: "Resume entry", plural: "Resume" },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.resume])],
    afterDelete: [() => revalidateContent([CONTENT_TAGS.resume])],
  },
  admin: {
    group: "Content",
    useAsTitle: "title",
    description: "Drag a row to change the order. The first 4 jobs are on the home page.",
    defaultColumns: ["title", "category", "year"],
    pagination: { defaultLimit: 100 },
  },
  fields: [
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Education", value: "education" },
        { label: "Experience", value: "experience" },
      ],
    },
    {
      name: "year",
      type: "text",
      required: true,
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "desc",
      type: "textarea",
    },
    {
      name: "rate",
      type: "text",
    },
  ],
};
