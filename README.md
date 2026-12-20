# Anubhav Gupta portfolio

A static Next.js portfolio for a backend software engineer. The site uses the App Router, TypeScript, Tailwind CSS, Motion, Lucide icons, and a locally bundled Manrope font. It exports to `out/` for free GitHub Pages hosting. There is no server, database, or API key.

## Prerequisites

- Node.js 22 or newer and npm
- Git

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Check and build

```bash
npm run typecheck
npm run lint
npm run build
```

The static site is generated in `out/`. You can preview it with a static file server such as `npx serve out`.

## Visual checks

Install Playwright's free Chromium browser once, then capture desktop (1440 × 900) and mobile (390 × 844) screenshots from the static export:

```bash
npx playwright install chromium
npm run visual:test
```

The command builds the site, serves `out/` only for the duration of the test, waits for fonts and images, checks for horizontal overflow and browser errors, and writes screenshots plus `visual-audit.json` under the ignored `screenshots/` folder. Section images cover each complete homepage section; project pages and the homepage are captured full-page.

## Structure

- `app/`: pages, metadata, sitemap, robots and global styles
- `components/`: navigation, interactions and architecture visual
- `data/site.ts`: profile, projects, skills and learning interests
- `.github/workflows/deploy.yml`: GitHub Pages deployment
- `references/`: local design and resume source files; ignored by Git
- `scripts/visual-test.mjs`: repeatable visual capture and layout checks
- `screenshots/`: local visual evidence; ignored by Git

The technical-stack brand marks come from the locally bundled Simple Icons package. Other concepts use the bundled Lucide icons; no icon CDN is required.

## Update content

Edit `data/site.ts` for profile links, project text, technology lists and AI learning interests. The main page is in `app/page.tsx`. Keep professional claims tied to a reviewed source.

To add a project, add a new entry to `projects` in `data/site.ts`. The overview card, route and sitemap entry are generated from that array. Give each project a unique URL-safe `slug`.

## Resume

The current source resume is `references/Anubhav_Resume2.pdf` (ignored by Git). It is copied unchanged to `public/resume.pdf` for the site's View and Download links. To update it, replace `public/resume.pdf` with the new PDF and rebuild. Review contact details before publishing the repository.

## GitHub Pages

The workflow is configured for `https://sleektown.github.io/`, which requires a public repository named `sleektown.github.io` under the `sleektown` account. After approval to publish, create that repository, push the `main` branch, and set Pages source to **GitHub Actions** in repository settings. The workflow builds and deploys `out/`. GitHub Pages supplies HTTPS and a free `github.io` address. A different repository name requires changing `metadataBase`, canonical and sitemap URLs and adding a `basePath` in `next.config.ts`.

The workflow exists in this local project; nothing has been pushed or deployed.

## Troubleshooting

- Missing dependencies: run `npm ci` with Node.js 22 or newer.
- A static export error: avoid server actions, API routes and dynamic routes without `generateStaticParams`.
- Wrong asset paths on a project repository: configure `basePath` for the repository name and rebuild.
- A stale local page: stop the dev server, remove `.next/`, and restart.
