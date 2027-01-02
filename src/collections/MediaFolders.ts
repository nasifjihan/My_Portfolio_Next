import type { CollectionConfig } from "payload";

import { slugify } from "../lib/slugify.ts";

/**
 * Folders for the media library. Files also sit in a folder of the same name on
 * Vercel Blob (see `Media.ts`).
 */
export const MediaFolders: CollectionConfig = {
  slug: "media-folders",
  labels: { singular: "Folder", plural: "Folders" },
  // A copy would also take over the section's new files.
  disableDuplicate: true,
  admin: {
    // Not in the menu: folders are managed from the Media list.
    group: false,
    useAsTitle: "name",
  },
  hooks: {
    afterChange: [
      // Saving the files again moves them to the renamed folder on Blob.
      async ({ doc, operation, previousDoc, req }) => {
        if (operation !== "update" || doc.name === previousDoc.name) return;
        await req.payload.update({
          collection: "media",
          where: { folder: { equals: doc.id } },
          data: {},
          req,
        });
      },
    ],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      unique: true,
      validate: (value: string | null | undefined) =>
        Boolean(value && slugify(value)) || "Use at least one English letter or number.",
    },
    {
      // Slug of the collection or global whose new files start in this folder.
      name: "section",
      type: "text",
      admin: { hidden: true },
    },
  ],
};
