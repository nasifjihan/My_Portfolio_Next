import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Certifications } from "./src/collections/Certifications.ts";
import { MAX_UPLOAD_MB, Media } from "./src/collections/Media.ts";
import { MediaFolders } from "./src/collections/MediaFolders.ts";
import { Messages } from "./src/collections/Messages.ts";
import { Projects } from "./src/collections/Projects.ts";
import { References } from "./src/collections/References.ts";
import { Resume } from "./src/collections/Resume.ts";
import { Users } from "./src/collections/Users.ts";
import { About } from "./src/globals/About.ts";
import { SiteSettings } from "./src/globals/SiteSettings.ts";
import { Skills } from "./src/globals/Skills.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

/**
 * Local development uses SQLite (the default `file:./payload.db`). Production
 * (Vercel + Neon) passes a `postgres://` / `postgresql://` connection string,
 * which selects the Postgres adapter instead.
 */
const databaseURI = process.env.DATABASE_URI || "file:./payload.db";
const isPostgres = /^postgres(ql)?:\/\//.test(databaseURI);

// The fallback secret below is in the source code, so anyone who reads it could forge an admin login.
if (!process.env.PAYLOAD_SECRET && process.env.NODE_ENV === "production") {
  throw new Error("PAYLOAD_SECRET is not set. Add a long random value to the environment.");
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname, "src"),
    },
    meta: {
      titleSuffix: " · Nasif Jihan",
      description: "Content management for nasifjihan.com",
    },
    components: {
      graphics: {
        Logo: "/components/admin/Logo",
        Icon: "/components/admin/Icon",
      },
      beforeNavLinks: ["/components/admin/NavBrand"],
      providers: [
        { path: "/components/admin/UploadGuard", clientProps: { maxMB: MAX_UPLOAD_MB } },
        "/components/admin/FormDrawer",
      ],
      views: {
        dashboard: { Component: "/components/admin/Dashboard" },
      },
    },
  },
  // The order here is the order in the admin sidebar.
  collections: [Messages, Projects, Resume, Certifications, References, Media, MediaFolders, Users],
  globals: [Skills, SiteSettings, About],
  upload: {
    limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024 },
    responseOnLimit: `This file is too big. The limit is ${MAX_UPLOAD_MB} MB.`,
  },
  plugins: [
    vercelBlobStorage({
      // Disabled without a token, so local dev keeps writing uploads to disk.
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Keep the Media schema identical whether or not Blob is enabled, so
      // migrations generated locally stay valid against production.
      alwaysInsertFields: true,
      // Media is public, so link straight to Blob's CDN instead of proxying each
      // file through a serverless function.
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "insecure-dev-secret",
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
  db: isPostgres
    ? postgresAdapter({
        pool: { connectionString: databaseURI },
        // Postgres only changes through `src/migrations`, never from a local dev or seed run.
        push: false,
      })
    : sqliteAdapter({ client: { url: databaseURI } }),
  sharp,
});
