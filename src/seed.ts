/**
 * Seed script — copies the hardcoded content in `src/content/*` into Payload.
 *
 * Idempotent: every record is matched on a natural key (slug / name / title)
 * and updated if it already exists, so running it twice is safe.
 *
 * Run with:  npx tsx src/seed.ts
 */
import fs from "fs";
import path from "path";
import {
  getPayload,
  type CollectionSlug,
  type Payload,
  type RequiredDataFromCollectionSlug,
  type Where,
} from "payload";

import config from "../payload.config";
import { certifications } from "./content/certifications";
import { projects } from "./content/portfolio";
import { references } from "./content/references";
import { resume } from "./content/resume";
import { site, socials } from "./content/site";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

/** Cache of basename -> media id so shared images are uploaded only once. */
const mediaCache = new Map<string, number>();

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolvePublicFile(publicPath: string): string {
  const filePath = path.join(PUBLIC_DIR, publicPath.replace(/^\/+/, ""));
  if (!fs.existsSync(filePath)) {
    throw new Error(`Media file not found: ${filePath}`);
  }
  return filePath;
}

/** Upload a file from `public/` into the media collection (skips duplicates). */
async function importMedia(payload: Payload, publicPath: string, alt: string) {
  const filename = path.basename(publicPath);
  const cached = mediaCache.get(filename);
  if (cached !== undefined) return cached;

  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: filename } },
    limit: 1,
  });

  if (existing.docs.length > 0) {
    mediaCache.set(filename, existing.docs[0].id);
    return existing.docs[0].id;
  }

  const doc = await payload.create({
    collection: "media",
    data: { alt },
    filePath: resolvePublicFile(publicPath),
  });

  console.log(`  media created: ${filename}`);
  mediaCache.set(filename, doc.id);
  return doc.id;
}

/** Update the first matching document, otherwise create it. */
async function upsert<T extends CollectionSlug>(
  payload: Payload,
  collection: T,
  where: Where,
  data: RequiredDataFromCollectionSlug<T>,
) {
  const found = await payload.find({ collection, where, limit: 1 });
  if (found.docs.length > 0) {
    // TypeScript cannot match the generic full record to its own partial type.
    return payload.update({ collection, id: found.docs[0].id, data: data as never });
  }
  return payload.create({ collection, data });
}

async function seedSiteSettings(payload: Payload) {
  const resumeId = await importMedia(payload, "/image/Nasif Resume New.pdf", "Nasif Jihan — Resume / CV");

  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      name: site.name,
      role: site.role,
      tagline: site.tagline,
      heroTaglines: site.rotatingTaglines.map((value) => ({ text: value.trim() })),
      url: site.url,
      email: site.email,
      phone: site.phone,
      description: site.description,
      basedIn: site.basedIn,
      employer: site.employer,
      jobTitle: site.jobTitle,
      formEndpoint: site.formEndpoint,
      resume: resumeId,
      socials: socials.map((social) => ({ label: social.label, href: social.href })),
    },
  });

  console.log(`site-settings: 1 global`);
}

async function seedProjects(payload: Payload) {
  for (const [index, project] of projects.entries()) {
    const slug = slugify(project.title);
    const image = await importMedia(payload, project.image, project.title);

    await upsert(
      payload,
      "projects",
      { slug: { equals: slug } },
      {
        title: project.title,
        slug,
        category: project.category,
        subtitle: project.subtitle,
        description: project.description,
        image,
        technologies: project.technologies.map((name) => ({ name })),
        features: project.features.map((name) => ({ name })),
        view: project.view,
        totalLike: project.totalLike,
        order: index + 1,
      },
    );
  }

  console.log(`projects: ${projects.length}`);
}

async function seedResume(payload: Payload) {
  for (const [index, entry] of resume.entries()) {
    await upsert(
      payload,
      "resume",
      { and: [{ title: { equals: entry.title } }, { category: { equals: entry.category } }, { year: { equals: entry.year } }] },
      {
        category: entry.category,
        year: entry.year,
        title: entry.title,
        desc: entry.desc,
        rate: entry.rate,
        order: index + 1,
      },
    );
  }

  console.log(`resume: ${resume.length}`);
}

async function seedCertifications(payload: Payload) {
  for (const [index, cert] of certifications.entries()) {
    const image = await importMedia(payload, cert.image, cert.name);

    await upsert(
      payload,
      "certifications",
      { name: { equals: cert.name } },
      {
        name: cert.name,
        company: cert.company,
        date: cert.date,
        link: cert.link,
        image,
        order: index + 1,
      },
    );
  }

  console.log(`certifications: ${certifications.length}`);
}

async function seedReferences(payload: Payload) {
  for (const [index, reference] of references.entries()) {
    const image = await importMedia(payload, reference.image, reference.name);

    await upsert(
      payload,
      "references",
      { name: { equals: reference.name } },
      {
        name: reference.name,
        designation: reference.designation,
        company: reference.company,
        address: reference.address,
        desc: reference.desc,
        image,
        order: index + 1,
      },
    );
  }

  console.log(`references: ${references.length}`);
}

async function seedAbout(payload: Payload) {
  const image = await importMedia(payload, "/image/nasif-hero.jpeg", site.name);

  await payload.updateGlobal({
    slug: "about",
    data: {
      eyebrow: "ABOUT ME",
      heading: "Know Me Better",
      intro:
        "I'm Nasif Jihan — a MERN Stack Developer based in Bangladesh who loves turning ideas into fast, accessible, and reliable web products.",
      bio: [
        "I specialize in building dynamic, responsive web applications with the MERN stack — MongoDB, Express.js, React, and Node.js. Over the last few years I've shipped an enterprise ERP system, e-commerce storefronts, and AI content platforms, always focusing on clean architecture, reusable components, and a thoughtful user experience.",
        "Whether it's crafting a polished frontend with React and Next.js or building a robust backend with Node.js and Express, I bring a comprehensive skill set to every project. I care about the details — smooth interactions, accessible components, and performance budgets.",
        "My goal is to deliver high-quality, user-centric solutions that genuinely improve digital experiences. When I'm not coding, I'm exploring new tools and mentoring other developers.",
      ].join("\n\n"),
      image,
      stats: [
        { value: "4+", label: "Years of experience" },
        { value: "6", label: "Projects shipped" },
        { value: "12", label: "Certifications & courses" },
        { value: "5", label: "Professional references" },
      ],
      highlights: [
        {
          title: "Full-Stack Development",
          desc: "Building dynamic web applications using MongoDB, Express.js, React, and Node.js.",
        },
        {
          title: "Frontend Development",
          desc: "Creating responsive and engaging user interfaces with React and modern JavaScript.",
        },
        {
          title: "Backend Development",
          desc: "Developing robust server-side applications with Node.js and Express.js.",
        },
        {
          title: "API Integration",
          desc: "Integrating third-party APIs to enhance application functionality and performance.",
        },
      ],
    },
  });

  console.log(`about: 1 global`);
}

async function seed() {
  const payload = await getPayload({ config });

  console.log("Seeding content...\n");
  await seedSiteSettings(payload);
  await seedAbout(payload);
  await seedProjects(payload);
  await seedResume(payload);
  await seedCertifications(payload);
  await seedReferences(payload);
  console.log("\n✅ Seed complete.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Seed failed:", error);
    process.exit(1);
  });
