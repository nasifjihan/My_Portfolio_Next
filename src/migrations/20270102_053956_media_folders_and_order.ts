import { type MigrateDownArgs, type MigrateUpArgs, sql } from "@payloadcms/db-postgres";
import { copy } from "@vercel/blob";
import { generateNKeysBetween } from "payload/shared";

/**
 * Adds the dragged order, a row per skill and the media folders, and fills them from
 * the old data. The old `order` columns, `skills_texts` and the files outside the folders
 * stay for now: the version that is live while this runs still uses them.
 */

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "media_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"section" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "skills_groups_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"icon" varchar,
  	"image_id" integer
  );
  
  ALTER TABLE "projects" ADD COLUMN "_order" varchar;
  ALTER TABLE "resume" ADD COLUMN "_order" varchar;
  ALTER TABLE "certifications" ADD COLUMN "_order" varchar;
  ALTER TABLE "references" ADD COLUMN "_order" varchar;
  ALTER TABLE "media" ADD COLUMN "folder_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_folders_id" integer;
  ALTER TABLE "skills_groups_skills" ADD CONSTRAINT "skills_groups_skills_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skills_groups_skills" ADD CONSTRAINT "skills_groups_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skills_groups"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "media_folders_name_idx" ON "media_folders" USING btree ("name");
  CREATE INDEX "media_folders_updated_at_idx" ON "media_folders" USING btree ("updated_at");
  CREATE INDEX "media_folders_created_at_idx" ON "media_folders" USING btree ("created_at");
  CREATE INDEX "skills_groups_skills_order_idx" ON "skills_groups_skills" USING btree ("_order");
  CREATE INDEX "skills_groups_skills_parent_id_idx" ON "skills_groups_skills" USING btree ("_parent_id");
  CREATE INDEX "skills_groups_skills_image_idx" ON "skills_groups_skills" USING btree ("image_id");
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_media_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."media_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_folders_fk" FOREIGN KEY ("media_folders_id") REFERENCES "public"."media_folders"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  CREATE INDEX "resume__order_idx" ON "resume" USING btree ("_order");
  CREATE INDEX "certifications__order_idx" ON "certifications" USING btree ("_order");
  CREATE INDEX "references__order_idx" ON "references" USING btree ("_order");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "payload_locked_documents_rels_media_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("media_folders_id");
  ALTER TABLE "site_settings" DROP COLUMN "form_endpoint";`);

  for (const table of ["projects", "resume", "certifications", "references"]) {
    const { rows } = await db.execute<{ id: number }>(
      sql`SELECT "id" FROM ${sql.identifier(table)} ORDER BY "order" NULLS LAST, "created_at" DESC`,
    );
    const keys = generateNKeysBetween(null, null, rows.length);
    for (const [index, { id }] of rows.entries()) {
      await db.execute(
        sql`UPDATE ${sql.identifier(table)} SET "_order" = ${keys[index]} WHERE "id" = ${id}`,
      );
    }
  }

  await db.execute(sql`
  -- A list remembers how it was last sorted, which could be by the removed order number.
  DELETE FROM "payload_preferences" WHERE "key" IN
    ('collection-projects', 'collection-resume', 'collection-certifications', 'collection-references', 'collection-media');

  INSERT INTO "skills_groups_skills" ("_order", "_parent_id", "id", "name")
  SELECT t."order", g."id", substr(md5(random()::text || t."id"), 1, 24), t."text"
  FROM "skills_texts" t
  JOIN "skills_groups" g ON g."_parent_id" = t."parent_id" AND t."path" = 'groups.' || g."_order" - 1 || '.skills'
  WHERE t."text" <> '';

  INSERT INTO "media_folders" ("name", "section") VALUES
    ('Projects', 'projects'),
    ('Certifications', 'certifications'),
    ('References', 'references'),
    ('About', 'about'),
    ('Resume', 'site-settings'),
    ('Skills', 'skills');

  UPDATE "media" m SET "folder_id" = f."id" FROM "media_folders" f WHERE
    (f."section" = 'projects' AND m."id" IN (SELECT "image_id" FROM "projects"))
    OR (f."section" = 'certifications' AND m."id" IN (SELECT "image_id" FROM "certifications"))
    OR (f."section" = 'references' AND m."id" IN (SELECT "image_id" FROM "references"))
    OR (f."section" = 'about' AND m."id" IN (SELECT "image_id" FROM "about"))
    OR (f."section" = 'site-settings' AND m."id" IN (SELECT "resume_id" FROM "site_settings"));`);

  // Without Vercel Blob, files are on the local disk in one folder.
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  const { rows: files } = await db.execute<{ filename: string; prefix: string }>(
    sql`SELECT m."filename", lower(f."name") AS "prefix" FROM "media" m JOIN "media_folders" f ON f."id" = m."folder_id"`,
  );
  await Promise.all(
    files.map(({ filename, prefix }) =>
      copy(filename, `${prefix}/${filename}`, {
        access: "public",
        allowOverwrite: true,
        cacheControlMaxAge: 60 * 60 * 24 * 365,
      }),
    ),
  );
  await db.execute(
    sql`UPDATE "media" m SET "prefix" = lower(f."name") FROM "media_folders" f WHERE f."id" = m."folder_id"`,
  );
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media_folders" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "skills_groups_skills" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media_folders" CASCADE;
  DROP TABLE "skills_groups_skills" CASCADE;
  ALTER TABLE "media" DROP CONSTRAINT "media_folder_id_media_folders_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_folders_fk";
  
  DROP INDEX "projects__order_idx";
  DROP INDEX "resume__order_idx";
  DROP INDEX "certifications__order_idx";
  DROP INDEX "references__order_idx";
  DROP INDEX "media_folder_idx";
  DROP INDEX "payload_locked_documents_rels_media_folders_id_idx";
  ALTER TABLE "site_settings" ADD COLUMN "form_endpoint" varchar;
  ALTER TABLE "projects" DROP COLUMN "_order";
  ALTER TABLE "resume" DROP COLUMN "_order";
  ALTER TABLE "certifications" DROP COLUMN "_order";
  ALTER TABLE "references" DROP COLUMN "_order";
  ALTER TABLE "media" DROP COLUMN "folder_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_folders_id";`);
}
