import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Certifications } from "./src/collections/Certifications.ts";
import { Media } from "./src/collections/Media.ts";
import { Projects } from "./src/collections/Projects.ts";
import { References } from "./src/collections/References.ts";
import { Resume } from "./src/collections/Resume.ts";
import { Users } from "./src/collections/Users.ts";
import { About } from "./src/globals/About.ts";
import { SiteSettings } from "./src/globals/SiteSettings.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

/**
 * Local development uses SQLite (the default `file:./payload.db`). Production
 * (Vercel + Neon) passes a `postgres://` / `postgresql://` connection string,
 * which selects the Postgres adapter instead.
 */
const databaseURI = process.env.DATABASE_URI || "file:./payload.db";
const isPostgres = /^postgres(ql)?:\/\//.test(databaseURI);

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
    },
  },
  collections: [Users, Media, Projects, Resume, Certifications, References],
  globals: [SiteSettings, About],
  plugins: [
    vercelBlobStorage({
      // Disabled without a token, so local dev keeps writing uploads to disk.
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Keep the Media schema identical whether or not Blob is enabled, so
      // migrations generated locally stay valid against production.
      alwaysInsertFields: true,
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "insecure-dev-secret",
  typescript: {
    outputFile: path.resolve(dirname, "src/payload-types.ts"),
  },
  db: isPostgres
    ? postgresAdapter({ pool: { connectionString: databaseURI } })
    : sqliteAdapter({ client: { url: databaseURI } }),
  sharp,
});
