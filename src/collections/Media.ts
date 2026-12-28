import type { CollectionConfig } from "payload";

import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";

/** Storage is Vercel Blob's free 1 GB, and Vercel itself rejects uploads over 4.5 MB. */
export const MAX_UPLOAD_MB = 2;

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
  admin: {
    group: "Website",
    description: `JPG, PNG, WebP, AVIF or PDF, up to ${MAX_UPLOAD_MB} MB per file.`,
  },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "application/pdf"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
    },
  ],
};
