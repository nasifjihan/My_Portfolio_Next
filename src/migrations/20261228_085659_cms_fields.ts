import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "skills_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "skills" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "skills_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "projects" ADD COLUMN "github" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "hero_eyebrow" varchar DEFAULT 'WELCOME TO MY WORLD';
  ALTER TABLE "site_settings" ADD COLUMN "hero_intro" varchar DEFAULT 'I specialize in developing dynamic and responsive web applications using the MERN stack — MongoDB, Express.js, React, and Node.js. Whether it''s creating a sleek frontend with React or building a robust backend with Node.js and Express, I bring a comprehensive skill set to every project. My goal is to deliver high-quality, user-centric solutions that enhance digital experiences.';
  ALTER TABLE "site_settings" ADD COLUMN "years_of_experience" varchar DEFAULT '4+' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "education_range" varchar DEFAULT '2013-2023';
  ALTER TABLE "site_settings" ADD COLUMN "experience_range" varchar DEFAULT '2024-Present';
  ALTER TABLE "skills_groups" ADD CONSTRAINT "skills_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skills_texts" ADD CONSTRAINT "skills_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "skills_groups_order_idx" ON "skills_groups" USING btree ("_order");
  CREATE INDEX "skills_groups_parent_id_idx" ON "skills_groups" USING btree ("_parent_id");
  CREATE INDEX "skills_texts_order_parent" ON "skills_texts" USING btree ("order","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "skills_groups" CASCADE;
  DROP TABLE "skills" CASCADE;
  DROP TABLE "skills_texts" CASCADE;
  ALTER TABLE "projects" DROP COLUMN "github";
  ALTER TABLE "site_settings" DROP COLUMN "hero_eyebrow";
  ALTER TABLE "site_settings" DROP COLUMN "hero_intro";
  ALTER TABLE "site_settings" DROP COLUMN "years_of_experience";
  ALTER TABLE "site_settings" DROP COLUMN "education_range";
  ALTER TABLE "site_settings" DROP COLUMN "experience_range";`)
}
