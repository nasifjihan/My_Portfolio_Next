/**
 * Cache tags shared between the frontend data layer (`src/lib/payload.ts`) and
 * the Payload admin hooks that invalidate them.
 */
export const CONTENT_TAGS = {
  projects: "projects",
  resume: "resume",
  skills: "skills",
  certifications: "certifications",
  references: "references",
  media: "media",
  siteSettings: "site-settings",
  about: "about",
} as const;

export type ContentTag = (typeof CONTENT_TAGS)[keyof typeof CONTENT_TAGS];

/**
 * Invalidate the cached frontend data for the given tags. With `expire: 0` the
 * next visit waits for the new content instead of showing the old page once more.
 *
 * Safe to call outside the Next.js server runtime (e.g. from the seed script):
 * the dynamic import and the call are both guarded, so seeding never crashes
 * because there is no cache context to revalidate.
 */
export async function revalidateContent(tags: ContentTag[]): Promise<void> {
  try {
    const { revalidateTag } = await import("next/cache");
    for (const tag of tags) revalidateTag(tag, { expire: 0 });
  } catch {
    // Not running inside the Next.js server runtime — nothing to revalidate.
  }
}
