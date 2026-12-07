import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

/** Media can be referenced from any content collection/global. */
const MEDIA_TAGS = [
  CONTENT_TAGS.media,
  CONTENT_TAGS.projects,
  CONTENT_TAGS.certifications,
  CONTENT_TAGS.references,
  CONTENT_TAGS.siteSettings,
  CONTENT_TAGS.about,
];

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => revalidateContent(MEDIA_TAGS)],
    afterDelete: [() => revalidateContent(MEDIA_TAGS)],
  },
  upload: true,
  fields: [
    {
      name: "alt",
      type: "text",
    },
  ],
};
