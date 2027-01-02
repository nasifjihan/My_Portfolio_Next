/**
 * Cached data layer for the public site.
 *
 * Every getter is wrapped in the `use cache` directive, tagged with the same
 * tag the Payload admin hooks invalidate (see `src/lib/revalidate.ts`), so admin
 * edits revalidate the affected content on the next visit.
 */
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";

import type {
  About as AboutDoc,
  Certification as CertificationDoc,
  Media,
  Project as ProjectDoc,
  Reference as ReferenceDoc,
  Resume as ResumeDoc,
  SiteSetting,
} from "@/payload-types";
import { CONTENT_TAGS } from "@/lib/revalidate";

// ---- View models -----------------------------------------------------------

export type ProjectView = {
  id: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  view: string;
  github: string;
};

export type ResumeView = {
  id: number;
  category: "education" | "experience";
  year: string;
  title: string;
  desc: string;
  rate: string;
};

export type SkillGroupView = {
  title: string;
  skills: { name: string; icon: string; image: string }[];
};

export type CertificationView = {
  id: number;
  name: string;
  company: string;
  date: string;
  link: string;
  image: string;
};

export type ReferenceView = {
  id: number;
  name: string;
  designation: string;
  company: string;
  address: string;
  desc: string;
  image: string;
};

export type SocialView = {
  label: string;
  href: string;
};

export type SiteView = {
  name: string;
  role: string;
  tagline: string;
  heroTaglines: string[];
  heroEyebrow: string;
  heroIntro: string;
  yearsOfExperience: string;
  educationRange: string;
  experienceRange: string;
  url: string;
  email: string;
  phone: string;
  description: string;
  basedIn: string;
  employer: string;
  jobTitle: string;
  availability: string;
  resumeUrl: string;
  socials: SocialView[];
};

export type AboutView = {
  eyebrow: string;
  heading: string;
  intro: string;
  paragraphs: string[];
  image: string;
  stats: { value: string; label: string }[];
  highlights: { title: string; desc: string }[];
};

// ---- Helpers ---------------------------------------------------------------

function mediaUrl(media: Media | number | null | undefined): string {
  if (!media || typeof media === "number") return "";
  return media.url ?? "";
}

function text(value: string | null | undefined): string {
  return value ?? "";
}

function mapProject(doc: ProjectDoc): ProjectView {
  return {
    id: doc.id,
    slug: doc.slug,
    category: doc.category,
    title: doc.title,
    subtitle: text(doc.subtitle),
    description: text(doc.description),
    image: mediaUrl(doc.image),
    technologies: (doc.technologies ?? []).map((item) => item.name),
    features: (doc.features ?? []).map((item) => item.name),
    view: text(doc.view),
    github: text(doc.github),
  };
}

// ---- Cached getters --------------------------------------------------------

export async function getSiteSettings(): Promise<SiteView> {
  "use cache";
  cacheTag(CONTENT_TAGS.siteSettings);
  cacheLife("max");

  const payload = await getPayload({ config });
  const doc: SiteSetting = await payload.findGlobal({ slug: "site-settings", depth: 1 });
  const resume = mediaUrl(doc.resume);

  return {
    name: doc.name,
    role: text(doc.role),
    tagline: text(doc.tagline),
    heroTaglines: (doc.heroTaglines ?? []).map((item) => item.text),
    heroEyebrow: text(doc.heroEyebrow),
    heroIntro: text(doc.heroIntro),
    yearsOfExperience: doc.yearsOfExperience,
    educationRange: text(doc.educationRange),
    experienceRange: text(doc.experienceRange),
    url: text(doc.url),
    email: text(doc.email),
    phone: text(doc.phone),
    description: text(doc.description),
    basedIn: text(doc.basedIn),
    employer: text(doc.employer),
    jobTitle: text(doc.jobTitle),
    availability: text(doc.availability),
    // Browsers ignore a link's `download` attribute across origins; this makes Blob send an attachment.
    resumeUrl: resume && `${resume}?download=1`,
    socials: (doc.socials ?? []).map((social) => ({ label: social.label, href: social.href })),
  };
}

export async function getAbout(): Promise<AboutView> {
  "use cache";
  cacheTag(CONTENT_TAGS.about);
  cacheLife("max");

  const payload = await getPayload({ config });
  const doc: AboutDoc = await payload.findGlobal({ slug: "about", depth: 1 });

  return {
    eyebrow: text(doc.eyebrow),
    heading: doc.heading,
    intro: text(doc.intro),
    paragraphs: text(doc.bio)
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    image: mediaUrl(doc.image),
    stats: (doc.stats ?? []).map((stat) => ({ value: stat.value, label: stat.label })),
    highlights: (doc.highlights ?? []).map((item) => ({ title: item.title, desc: text(item.desc) })),
  };
}

export async function getProjects(): Promise<ProjectView[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.projects);
  cacheLife("max");

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "projects",
    depth: 1,
    limit: 100,
    sort: "_order",
  });

  return docs.map(mapProject);
}

export async function getProjectBySlug(slug: string): Promise<ProjectView | null> {
  "use cache";
  cacheTag(CONTENT_TAGS.projects);
  cacheLife("max");

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "projects",
    depth: 1,
    limit: 1,
    where: { slug: { equals: slug } },
  });

  const doc: ProjectDoc | undefined = docs[0];
  return doc ? mapProject(doc) : null;
}

export async function getResume(): Promise<ResumeView[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.resume);
  cacheLife("max");

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "resume",
    depth: 0,
    limit: 100,
    sort: "_order",
  });

  return docs.map((doc: ResumeDoc) => ({
    id: doc.id,
    category: doc.category,
    year: doc.year,
    title: doc.title,
    desc: text(doc.desc),
    rate: text(doc.rate),
  }));
}

export async function getSkills(): Promise<SkillGroupView[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.skills);
  cacheLife("max");

  const payload = await getPayload({ config });
  const { groups } = await payload.findGlobal({ slug: "skills", depth: 1 });

  return (groups ?? []).map((group) => ({
    title: group.title,
    skills: group.skills.map((skill) => ({
      name: skill.name,
      icon: text(skill.icon),
      image: mediaUrl(skill.image),
    })),
  }));
}

export async function getCertifications(): Promise<CertificationView[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.certifications);
  cacheLife("max");

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "certifications",
    depth: 1,
    limit: 200,
    sort: "_order",
  });

  return docs.map((doc: CertificationDoc) => ({
    id: doc.id,
    name: doc.name,
    company: text(doc.company),
    date: text(doc.date),
    link: text(doc.link),
    image: mediaUrl(doc.image),
  }));
}

export async function getReferences(): Promise<ReferenceView[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.references);
  cacheLife("max");

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "references",
    depth: 1,
    limit: 100,
    sort: "_order",
  });

  return docs.map((doc: ReferenceDoc) => ({
    id: doc.id,
    name: doc.name,
    designation: text(doc.designation),
    company: text(doc.company),
    address: text(doc.address),
    desc: text(doc.desc),
    image: mediaUrl(doc.image),
  }));
}
