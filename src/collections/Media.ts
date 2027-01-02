import { copy, del } from "@vercel/blob";
import { after } from "next/server";
import type {
  CollectionAfterChangeHook,
  CollectionBeforeChangeHook,
  CollectionConfig,
  PayloadRequest,
} from "payload";

import { folderInQuery } from "../lib/folder-in-query.ts";
import { CONTENT_TAGS, revalidateContent } from "../lib/revalidate.ts";
import { slugify } from "../lib/slugify.ts";
import type { Media as MediaDoc } from "../payload-types.ts";

/** Storage is Vercel Blob's free 1 GB, and Vercel itself rejects uploads over 4.5 MB. */
export const MAX_UPLOAD_MB = 2;

/** Media can be referenced from any content collection/global. */
const MEDIA_TAGS = [
  CONTENT_TAGS.media,
  CONTENT_TAGS.projects,
  CONTENT_TAGS.skills,
  CONTENT_TAGS.certifications,
  CONTENT_TAGS.references,
  CONTENT_TAGS.siteSettings,
  CONTENT_TAGS.about,
];

/** A new file starts in the folder that is open, or in the folder of the section it is added from. */
async function startFolder({ req }: { req: PayloadRequest }) {
  const page = decodeURIComponent(req.headers.get("referer") ?? "");
  const open = folderInQuery(page);
  if (open) return open;

  const section = /\/(?:collections|globals)\/([\w-]+)/.exec(page)?.[1];
  if (!section) return undefined;
  const { docs } = await req.payload.find({
    collection: "media-folders",
    where: { section: { equals: section } },
    limit: 1,
    depth: 0,
    req,
  });
  return docs[0]?.id;
}

/** Keeps each file in the Blob folder named after its folder in the admin. */
const setBlobFolder: CollectionBeforeChangeHook<MediaDoc> = async ({ data, originalDoc, req }) => {
  // Without Blob, files sit on the local disk in one folder.
  if (!process.env.BLOB_READ_WRITE_TOKEN) return data;

  const folder = data.folder
    ? await req.payload.findByID({
        collection: "media-folders",
        id: typeof data.folder === "object" ? data.folder.id : data.folder,
        req,
      })
    : null;
  const prefix = folder ? slugify(folder.name) : "";

  // A newly picked file is uploaded after this hook, straight into its folder.
  if (originalDoc?.url && !req.file && prefix !== (originalDoc.prefix ?? "")) {
    await copy(originalDoc.url, [prefix, originalDoc.filename].filter(Boolean).join("/"), {
      access: "public",
      allowOverwrite: true,
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    });
  }
  return { ...data, prefix };
};

/** Removes a moved file from its old folder, but only once the new place is saved for good. */
const removeMovedFile: CollectionAfterChangeHook<MediaDoc> = ({ doc, previousDoc, req }) => {
  const { payload, file } = req;
  const oldUrl = previousDoc?.url;
  // When a new file was picked, the storage plugin removes the old one itself.
  if (file || !oldUrl || (doc.prefix ?? "") === (previousDoc.prefix ?? "")) return;

  after(async () => {
    const saved = await payload.findByID({ collection: "media", id: doc.id, depth: 0 });
    if (saved.prefix === doc.prefix) await del(oldUrl);
  });
};

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  hooks: {
    beforeOperation: [
      ({ args }) => {
        // Only the folder decides the Blob path. Without this, Payload would look for a
        // taken file name inside that path alone, while names are unique across all folders.
        if ("data" in args && args.data && "prefix" in args.data) delete args.data.prefix;
        return args;
      },
    ],
    beforeChange: [setBlobFolder],
    afterChange: [removeMovedFile, () => revalidateContent(MEDIA_TAGS)],
    afterDelete: [() => revalidateContent(MEDIA_TAGS)],
  },
  admin: {
    group: "Website",
    description: `JPG, PNG, WebP, AVIF or PDF, up to ${MAX_UPLOAD_MB} MB per file.`,
    defaultColumns: ["filename", "folder", "alt", "updatedAt"],
    components: {
      beforeListTable: ["/components/admin/MediaFolders"],
    },
  },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "application/pdf"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      admin: { disableBulkEdit: true },
    },
    {
      name: "folder",
      type: "relationship",
      relationTo: "media-folders",
      defaultValue: startFolder,
    },
  ],
};
