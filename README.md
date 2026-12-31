# andrescdo.github.io

Portfolio, resume and technical blog of Andres Caicedo, full-stack and DevOps engineer. Built with [Astro](https://astro.build).

🌐 **Live site:** [andrescdo.github.io](https://andrescdo.github.io)

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Astro 7 |
| Language | TypeScript (strict) |
| Styling | CSS custom properties (single global token file) |
| Fonts | Chivo and Chivo Mono, self-hosted through Astro's Fonts API |
| Content | Astro Content Collections + Zod |
| Package manager | pnpm |
| Deploy | GitHub Pages via GitHub Actions |
| Forms | Formspree |
| Syntax highlighting | Shiki (`github-dark-default` theme) |

---

## Local development

**Prerequisites:** Node 22, pnpm 10 (the versions used in CI)

```bash
# Install dependencies
pnpm install

# Start dev server at http://localhost:4321
pnpm dev

# Type-check all Astro + TS files
pnpm check

# Production build (output → dist/)
pnpm build

# Preview the production build locally
pnpm preview
```

---

## Project structure

```
.
├── src/
│   ├── components/       # Header, Footer, ProjectEntry, NewTabHint
│   ├── content.config.ts # Content Collections schema (Zod)
│   ├── content/
│   │   └── blog/         # Markdown blog posts
│   ├── data/
│   │   ├── site.ts       # Name, role and profile links
│   │   ├── experience.ts # Work history, education, publication
│   │   ├── projects.ts   # Typed project data
│   │   └── skills.ts     # Typed skills/tech-stack data
│   ├── layouts/
│   │   ├── BaseLayout.astro   # HTML shell, SEO, theme flash prevention
│   │   └── PostLayout.astro   # Blog post wrapper (reading time etc.)
│   ├── pages/
│   │   ├── index.astro        # Home
│   │   ├── about.astro        # About
│   │   ├── projects.astro     # Projects portfolio
│   │   ├── projects/
│   │   │   └── starexec.astro # StarExec case study
│   │   ├── resume.astro       # Resume, with a print layout
│   │   ├── contact.astro      # Contact form (Formspree)
│   │   ├── 404.astro          # Custom 404
│   │   ├── blog/
│   │   │   ├── index.astro    # Blog archive
│   │   │   └── [slug].astro   # Dynamic post pages
│   │   ├── rss.xml.js         # RSS feed
│   │   └── robots.txt.js      # robots.txt
│   └── styles/
│       └── global.css         # Design tokens + component styles
├── public/                    # Static assets (favicons, OG image)
├── docs/
│   └── adr/
│       └── ADR-001-migrate-jekyll-to-astro.md
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## Adding a blog post

Create a new `.md` file in `src/content/blog/`:

```markdown
---
title: "Your Post Title"
description: "A short description (used for SEO and previews)"
date: 2026-01-01
categories: [devops, kubernetes]
draft: false
---

Your content here...
```

The post will automatically appear in the blog archive, RSS feed, and sitemap.

---

## Configuration notes

### Contact form
The form submits to [Formspree](https://formspree.io) (`xvzwwjeo`).
The endpoint is set in `src/pages/contact.astro`.

### Theme
Dark/light mode is implemented with CSS `data-theme` on `<html>`. The active theme
persists in `localStorage` and respects `prefers-color-scheme` as the initial
default. A `<script is:inline>` in `<head>` applies it before first render —
no flash of unstyled content.

---

## Design

The site reads as a technical record: plain statements, with each figure next to
the public source that backs it. These rules keep it that way.

- **Type.** Chivo for headings (weight 800) and text (400), Chivo Mono for
  anything that is data: dates, sources, technology lists and code. Both are
  declared under `fonts` in `astro.config.mjs`. Astro downloads them from Google
  Fonts during the build and serves them from the site, so `pnpm build` needs
  network access and visitors make no third-party font requests.
- **Colour.** Paper, ink and one highlighter yellow (`--color-mark`). The yellow
  marks evidence figures, the hover and focus state of links and buttons
  (fill, and the outline or border that goes with it), a completed code copy
  and text selection, and is the ground of the site icon. Nothing is yellow at
  rest except those figures and the icon: no section backgrounds, rules or
  decoration. Tokens sit at the top of `src/styles/global.css`, with the dark
  set under `[data-theme='dark']`.
- **Layout.** Page sections share one twelve-column grid. A section is a ruled
  row (`.record`) with its label in the first three columns, and the rows inside
  it repeat the columns it spans. Projects and posts are rows separated by
  hairlines, not cards. Three things divide their own box instead: the paired
  form fields on the contact page, the six-stage release path in the case
  study, and the resume, which is a single narrow column laid out for print.
- **Motion.** Colour transitions on hover and focus, the mobile menu sliding in
  and smooth scrolling for in-page links, all switched off under
  `prefers-reduced-motion`. No scroll-triggered or looping animation: content
  never waits for JavaScript or scrolling to become visible.
- **Not used.** Gradients, shadows, blur, pill badges, decorative icons and emoji.

---

## Deployment

Push to `master` → GitHub Actions runs:
1. `pnpm install --frozen-lockfile`
2. `pnpm check` (TypeScript + Astro diagnostics)
3. `pnpm build` → `dist/`
4. Deploy `dist/` to GitHub Pages via `actions/deploy-pages`

See [`.github/workflows/ci.yml`](.github/workflows/ci.yml) for the full pipeline.

**Required GitHub settings:**
- Settings → Pages → Source: **GitHub Actions**
- No branch-based deploy needed

---

## Architecture decision records

See [`docs/adr/`](docs/adr/) for design decisions made during development.

---

## License

No license file is currently included in this repository.
