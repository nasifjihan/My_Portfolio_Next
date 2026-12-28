# Nasif Jihan — Portfolio

Personal portfolio site for **Nasif Jihan**, MERN Stack Developer — rebuilt from the original
Create React App project as a static-first **Next.js 16 App Router** application.

The goal was visual parity with the legacy site, with the runtime cost removed: no Bootstrap, no
jQuery, no FontAwesome Kit, no third-party carousel, no client-side rendering for static content.

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16.5.1 (App Router, Turbopack, `cacheComponents`) |
| UI runtime | React 19.3.1 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4 — CSS-first config via `@theme` tokens in `globals.css` |
| Class merging | `clsx` + `tailwind-merge` through the `cn()` helper |
| Icons | `react-icons` (tree-shaken SVG imports only) |
| Fonts | `next/font/google` — Poppins, self-hosted and preloaded |
| Animation | CSS keyframes + scroll-driven animations (`animation-timeline: view()`) |
| Dialogs | Radix UI Dialog (mobile nav drawer) |
| Forms | Zod 4 validation + a Server Action that stores messages in the CMS |
| CMS | Payload 3 — SQLite locally, Neon Postgres + Vercel Blob in production |
| Package manager | npm |

Removed from the legacy app: `bootstrap`, `react-bootstrap`, `jquery`, `aos`, `slick-carousel`,
`axios`, `@fortawesome/*`, `react-table`, `react-scripts`.

---

## Features

- **Home** (`/`) is short: hero, the first three projects, skills, the two latest jobs, contact.
- **Projects** (`/projects`) lists every project; each card opens its case study at `/projects/<slug>`.
- **About** (`/about`) has the biography, full resume, certifications and references.
- **Sticky header** that highlights the current page, with a Radix drawer for mobile navigation.
- **Hero** with a looping blob image, an animated inner ring, and a reduced-motion-aware typewriter
  cycling through roles.
- **Skills** — groups edited in the CMS, with an icon picked from each skill's name.
- **Resume** — dual-column timeline (Education / Job Experience) with a fixed-offset rail.
- **References** — a plain grid of quotes.
- **Contact** — Zod-validated form (name, phone, email, subject, message) stored in
  the CMS, with per-field errors and an `aria-live` status region. A hidden field catches bots, and at
  most 20 messages an hour are accepted (`src/app/(frontend)/actions.ts`).
- **Scroll-to-top** progress ring, rAF-throttled, with a real focusable button state.

---

## Project structure

```
src/
  app/
    layout.tsx        # fonts, metadata, viewport, Person JSON-LD, shell (Header/Footer/ScrollToTop)
    (frontend)/       # home, /projects, /projects/[slug], /about
    (payload)/        # admin panel and its API
    globals.css       # @theme design tokens, base layer, scroll-driven utilities
    favicon.ico       # metadata file convention
    manifest.ts       # MetadataRoute.Manifest
    robots.ts         # MetadataRoute.Robots
    sitemap.ts        # MetadataRoute.Sitemap
  components/         # one file per page section
    ui/               # reusable primitives: Container, Section, SectionHeading, Grid,
                      # NeoCard, NeoButton, NeoLink
  content/            # typed data modules — no JSX
  lib/
    cn.ts             # clsx + tailwind-merge
public/
  image/              # hero, portfolio, reference, certification assets
  favicon.png
  resume.pdf
```

Content lives in the CMS. `src/content/*.ts` holds the first version of it, which `npm run seed` copies
in, and the navigation links.

### Server vs Client components

Server Components are the default; `"use client"` is opt-in and limited to components that genuinely
need a browser API.

| Server (HTML only)                                                             | Client (hydrated island)                      |
| ------------------------------------------------------------------------------ | --------------------------------------------- |
| `Portfolio`, `Skills`, `Experience`, `Resume`, `Certification`, `Reference`, `Footer` | `Header`, `Hero`, `Contact`, `ScrollToTop` |

---

## Getting started

Requires **Node.js >= 20.9.0**.

```bash
npm install
npm run seed   # first time only: creates payload.db and fills it with src/content/*
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Script                 | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack)                   |
| `npm run build`        | Production build; the database must exist first    |
| `npm run vercel-build` | What Vercel runs: migrations, admin account, build |
| `npm run seed`         | Copy `src/content/*` into the CMS (see below)      |
| `npm run start`        | Serve the production build                         |
| `npm run lint`         | ESLint (flat config, `eslint-config-next`)         |
| `npm run format`       | Prettier + Tailwind class sorting                  |
| `npm run format:check` | Prettier check without writing                     |

---

## Configuration

Site details, the hero text, skills, the About page, projects, resume, certifications and references are
edited in the admin panel (`/admin`, or `admin.nasifjihan.com` in production). Contact form messages
arrive there under **Inbox → Messages**. The
navigation still lives in `src/content/site.ts`. A skill gets its icon from its name; add new icons in
`src/lib/skill-icons.ts`.

`npm run seed` overwrites the matching CMS entries with `src/content/*`, so do not run it against
production once you have edited content there.

### Environment variables

None are needed for `npm run dev`. Production needs all of them except `RESEND_API_KEY`:

| Variable                | Purpose                                                              |
| ----------------------- | -------------------------------------------------------------------- |
| `PAYLOAD_SECRET`        | Long random value that signs admin logins; the build fails without it |
| `DATABASE_URI`          | Neon connection string (`postgresql://…`)                            |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob, where uploads are stored                                |
| `ADMIN_EMAIL`           | Email of the one admin account                                       |
| `ADMIN_PASSWORD`        | Password of the one admin account                                    |
| `RESEND_API_KEY`        | Emails you new contact messages; without it they only go to the inbox |

### Email notifications

New contact messages are emailed to the address in **Site Settings → Email** through [Resend](https://resend.com).
Open the Resend account with that same address: without a verified domain, Resend only delivers to the
account's own email. A failed email is logged in Vercel and the message stays in the inbox.

### Admin account

There is one account and no way to create, edit or delete users in the admin panel. To change the email
or password, change `ADMIN_EMAIL` / `ADMIN_PASSWORD` in Vercel and redeploy. Every deploy also signs the
admin out.

### Uploads

Uploads can be JPG, PNG, WebP, AVIF or PDF, up to 2 MB each. The limit is `MAX_UPLOAD_MB` in
`src/collections/Media.ts`. Keep it under 4.5 MB, which is the most Vercel accepts in one request.

### Deploying

Vercel runs `vercel-build`, which applies new migrations from `src/migrations` and syncs the admin
account (`src/deploy-db.ts`) before building. Preview deployments do this too, so give them their own
`DATABASE_URI`.

If the build stops with a message about a `dev` row in `payload_migrations`, the tables were once
created by a local run instead of a migration. Look at the rows in Neon's SQL editor:

```sql
SELECT name, batch FROM payload_migrations;
```

- The migrations are listed next to `dev`: remove the marker with
  `DELETE FROM payload_migrations WHERE batch = -1;`
- Only `dev` is listed: the first migration's tables already exist, so record it as applied with
  `UPDATE payload_migrations SET name = '20261207_172126_initial', batch = 1 WHERE batch = -1;`

Design tokens (palette, shadows, fonts, animation names) are declared once in the Tailwind v4
`@theme` block at the top of `src/app/globals.css` and referenced as CSS variables everywhere else,
so the neumorphic theme can be re-skinned from one place.

---

## SEO, PWA & metadata

- `metadata` and `viewport` exports in `src/app/layout.tsx`: title template, description, keywords,
  canonical URL, Open Graph, Twitter `summary_large_image`, icons, robots directives.
- **Person JSON-LD** structured data built from `site.ts` and the profile links.
- `sitemap.xml`, `robots.txt`, and a web manifest generated by `MetadataRoute` conventions.
- `next/image` with AVIF + WebP output, explicit `sizes`, and `priority` on the hero only.

---

## Accessibility & performance notes

- Reduced motion is honoured by the typewriter, the reveal animations, and smooth
  scrolling.
- Focus states use `:focus-visible`; hover styling on interactive cards is mirrored with
  `group-focus-visible` so keyboard users get the same affordances.
- The off-screen social rail slides in on `focus-within`, never trapping focus.
- Page content is capped at a 1400px container so layouts stay intact on ultra-wide displays.
- Scroll and pointer listeners are passive, cleaned up on unmount, and rAF-throttled where needed.

---

## Known limitations

- The Open Graph image is the portrait hero (`1065×1156`), while `summary_large_image` expects a
  landscape ~`1200×630` asset — some scrapers will centre-crop it.
- Unused assets remain in `public/`: the scaffold SVGs (`file.svg`, `globe.svg`, `next.svg`,
  `vercel.svg`, `window.svg`) and a few duplicate certificate images.
- Dependency majors intentionally held back for now: `eslint` 9 → 10, `typescript` 5 → 7,
  `@types/node` 20 → 26.

See [`DEVELOPMENT_JOURNAL.md`](./DEVELOPMENT_JOURNAL.md) for the full migration rationale,
per-section decisions, and the issues hit along the way.
