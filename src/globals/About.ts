import type { GlobalConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

export const About: GlobalConfig = {
  slug: "about",
  access: {
    read: () => true,
  },
  admin: {
    group: "Website",
  },
  hooks: {
    afterChange: [() => revalidateContent([CONTENT_TAGS.about])],
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      defaultValue: "ABOUT ME",
    },
    {
      name: "heading",
      type: "text",
      required: true,
      defaultValue: "Know Me Better",
    },
    {
      name: "intro",
      type: "textarea",
      label: "Intro (lead paragraph)",
    },
    {
      name: "bio",
      type: "textarea",
      label: "Biography",
      admin: {
        description: "Separate paragraphs with a blank line.",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Portrait",
    },
    {
      name: "stats",
      type: "array",
      fields: [
        {
          name: "value",
          type: "text",
          required: true,
        },
        {
          name: "label",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "highlights",
      type: "array",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "desc",
          type: "textarea",
        },
      ],
    },
  ],
};
