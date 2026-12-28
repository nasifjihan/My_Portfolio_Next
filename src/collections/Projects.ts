import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const Projects: CollectionConfig = {
  slug: "projects",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.projects])],
    afterDelete: [() => revalidateContent([CONTENT_TAGS.projects])],
  },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "order"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "category",
      type: "text",
      required: true,
    },
    {
      name: "subtitle",
      type: "text",
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "technologies",
      type: "array",
      labels: {
        singular: "Technology",
        plural: "Technologies",
      },
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "features",
      type: "array",
      labels: {
        singular: "Feature",
        plural: "Features",
      },
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "view",
      type: "text",
      label: "Live URL",
    },
    {
      name: "github",
      type: "text",
      label: "GitHub URL",
      admin: {
        description: "Leave empty to hide the link, for example for a private repository.",
      },
      validate: (value: string | null | undefined) =>
        !value || /^https?:\/\//.test(value) || "Start the link with https://",
    },
    {
      name: "totalLike",
      type: "text",
      label: "Total Likes",
    },
    {
      name: "order",
      type: "number",
      admin: {
        description: "Lower numbers come first. The first 3 are on the home page.",
        position: "sidebar",
      },
    },
  ],
};
