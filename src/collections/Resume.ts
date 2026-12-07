import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const Resume: CollectionConfig = {
  slug: "resume",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.resume])],
    afterDelete: [() => revalidateContent([CONTENT_TAGS.resume])],
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "year", "order"],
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
    {
      name: "order",
      type: "number",
      admin: {
        position: "sidebar",
      },
    },
  ],
};
