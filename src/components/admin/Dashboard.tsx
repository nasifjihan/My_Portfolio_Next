import Link from "next/link";
import type { Payload } from "payload";
import { MAX_UPLOAD_MB } from "@/collections/Media";

const CONTENT = [
  { slug: "projects", label: "Projects", hint: "The work in your portfolio" },
  { slug: "resume", label: "Resume", hint: "Education and job experience" },
  { slug: "certifications", label: "Certifications", hint: "Courses and certificates" },
  { slug: "references", label: "References", hint: "What people say about you" },
] as const;

const WEBSITE = [
  {
    icon: "site-settings",
    href: "/admin/globals/site-settings",
    label: "Site settings",
    hint: "Name, hero text, contact details, resume PDF and social links",
  },
  {
    icon: "about",
    href: "/admin/globals/about",
    label: "About page",
    hint: "Biography, portrait and highlights",
  },
];

/** Vercel Blob's free plan. */
const STORAGE_LIMIT_MB = 1024;

export default async function Dashboard({ payload }: { payload: Payload }) {
  const [site, skills, unread, counts, { docs: files }] = await Promise.all([
    payload.findGlobal({ slug: "site-settings", depth: 0 }),
    payload.findGlobal({ slug: "skills", depth: 0 }),
    payload.count({ collection: "messages", where: { read: { not_equals: true } } }),
    Promise.all(CONTENT.map(({ slug }) => payload.count({ collection: slug }))),
    payload.find({
      collection: "media",
      depth: 0,
      pagination: false,
      select: { filesize: true },
    }),
  ]);
  const usedMB = files.reduce((sum, file) => sum + (file.filesize ?? 0), 0) / 1024 / 1024;

  return (
    <div className="dash">
      <header className="dash__header">
        <div>
          <h1>Dashboard</h1>
          <p>Changes you save here show up on your website.</p>
        </div>
        {site.url && (
          <a className="dash__site" href={site.url} target="_blank" rel="noopener noreferrer">
            View website
          </a>
        )}
      </header>

      <h2>Inbox</h2>
      <ul className="dash__grid">
        <li className="dash__card">
          <span className="admin-ico admin-ico--messages" aria-hidden />
          <span className="dash__count">{unread.totalDocs}</span>
          <Link className="dash__link" href="/admin/collections/messages">
            Messages
          </Link>
          <p>Unread, from your contact form</p>
        </li>
      </ul>

      <h2>Content</h2>
      <ul className="dash__grid">
        {CONTENT.map(({ slug, label, hint }, index) => (
          <li key={slug} className="dash__card">
            <span className={`admin-ico admin-ico--${slug}`} aria-hidden />
            <span className="dash__count">{counts[index].totalDocs}</span>
            <Link className="dash__link" href={`/admin/collections/${slug}`}>
              {label}
            </Link>
            <p>{hint}</p>
            <Link className="dash__add" href={`/admin/collections/${slug}/create`}>
              Add new<span className="dash__sr"> to {label}</span>
            </Link>
          </li>
        ))}
        <li className="dash__card">
          <span className="admin-ico admin-ico--skills" aria-hidden />
          <span className="dash__count">
            {(skills.groups ?? []).reduce((sum, group) => sum + group.skills.length, 0)}
          </span>
          <Link className="dash__link" href="/admin/globals/skills">
            Skills
          </Link>
          <p>What you work with, in groups</p>
        </li>
      </ul>

      <h2>Website</h2>
      <ul className="dash__grid">
        {WEBSITE.map(({ icon, href, label, hint }) => (
          <li key={href} className="dash__card">
            <span className={`admin-ico admin-ico--${icon}`} aria-hidden />
            <Link className="dash__link" href={href}>
              {label}
            </Link>
            <p>{hint}</p>
          </li>
        ))}
        <li className="dash__card">
          <span className="admin-ico admin-ico--media" aria-hidden />
          <Link className="dash__link" href="/admin/collections/media">
            Media storage
          </Link>
          <p>
            {usedMB.toFixed(1)} MB of 1 GB used by {files.length} files. Up to {MAX_UPLOAD_MB} MB
            per file.
          </p>
          <progress aria-label="Storage used" value={usedMB} max={STORAGE_LIMIT_MB} />
        </li>
      </ul>
    </div>
  );
}
