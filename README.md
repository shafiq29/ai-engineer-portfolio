# AI Systems Engineer — Portfolio

A production-ready portfolio for an AI Engineer positioning around **RAG, Agents,
LLMOps, and Evals**. Built with **Next.js 16.5 (App Router)**, **TypeScript**, and
**Tailwind CSS v4**. Deploys to Vercel with zero config.

## Features

- **Hero** positioning you as a Production AI Systems Engineer.
- **Interactive AI Engineering Roadmap Tracker** — a client component driven by
  `data/projects.ts`, with `Queued → Building → Deployed` statuses and status filters.
- **Dynamic case studies** at `/projects/[slug]` with: Problem & Business ROI,
  an SVG **System Architecture Diagram**, Tech Stack, **Eval & Cost Benchmarks**
  (latency, faithfulness, model-routing savings), Live Demo, and GitHub links.
- **Build-in-public notes** at `/notes`, authored as MDX in `content/notes`.

## Project structure

```
ai-portfolio/
├── app/
│   ├── layout.tsx              # Root layout, metadata, nav + footer
│   ├── page.tsx                # Home: hero + roadmap + case-study grid + notes
│   ├── globals.css             # Tailwind v4 + design tokens (@theme)
│   ├── projects/[slug]/
│   │   ├── page.tsx            # Case-study template (statically generated)
│   │   └── not-found.tsx
│   └── notes/
│       ├── page.tsx            # Notes index
│       └── [slug]/page.tsx     # MDX note (statically generated)
├── components/                 # Hero, RoadmapTracker (client), diagram, etc.
├── data/
│   └── projects.ts             # ⭐ Single source of truth — edit this
├── content/notes/*.mdx         # Build-in-public logs
└── lib/notes.ts                # MDX frontmatter loader
```

## The data model

Everything on the site flows from `data/projects.ts`. Add or edit a `Project`
object (status, benchmarks, architecture layers, links) and the roadmap, the
case-study grid, and the `/projects/[slug]` page all update. See the typed
`Project` interface at the top of that file.

To add a note, drop an `.mdx` file in `content/notes/` with frontmatter:

```mdx
---
title: "..."
date: "2026-12-06"
summary: "..."
tags: ["rag", "evals"]
---

Body in **MDX**.
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import it in Vercel — it auto-detects Next.js. No build config needed.
3. (Optional) set `NEXT_PUBLIC_SITE_URL` in Project → Settings → Environment
   Variables for correct Open Graph URLs.

## Customize

- Replace `your-handle` / `your-domain.com` in `components/Navbar.tsx`,
  `components/Footer.tsx`, and `data/projects.ts`.
- Swap the accent colors in `app/globals.css` (`@theme` block).
