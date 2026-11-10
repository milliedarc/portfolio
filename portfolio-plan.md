# Portfolio site: build plan

A personal portfolio site to show four projects, built with **Vue (Nuxt 4) + Nuxt UI v4 + Tailwind CSS v4**, generated as a static site.

---

## 1. Decisions so far

- **Projects to show:** Vinyl Shelf (personal), Word Guesser, Job Tracker, Proofsite (employer: get sign-off before going live).
- **Stack:** Nuxt 4, Nuxt UI v4 (the same major version Proofsite and Job Tracker already use, ^4.12), Tailwind v4 (comes with Nuxt UI), TypeScript.
- **Hosting:** static output (`nuxt generate`) so there's no server to run. Netlify, Cloudflare Pages or GitHub Pages all work.
- **Screenshots:** already taken, in `shots/<project>/` (see section 6). They show only demo data.

---

## 2. Stack & modules

| Package                   | Why                                                                                           |
| ------------------------- | --------------------------------------------------------------------------------------------- |
| `nuxt` (v4)               | Vue framework, file-based routing, static generation                                          |
| `@nuxt/ui` (v4)           | Components (UButton, UCard, UBadge, UCarousel, UModal…), dark mode, icons; brings Tailwind v4 |
| `@nuxt/content` (v3)      | One Markdown file per project, with frontmatter for stack, links and images                   |
| `@nuxt/image`             | Responsive WebP/AVIF from the retina PNGs, plus lazy loading                                  |
| `@nuxt/eslint` (optional) | Linting to match your other projects                                                          |

Scaffold:

```bash
npm create nuxt@latest . -- --template ui
npm i @nuxt/content @nuxt/image
```

(`--template ui` starts a Nuxt project with Nuxt UI and Tailwind already wired up. If you'd rather start bare, use `npm create nuxt@latest` then `npx nuxi module add ui`.)

---

## 3. Folder structure

```
portfolio/
├─ app/
│  ├─ app.vue                  # <UApp> wrapper, header + footer
│  ├─ app.config.ts            # Nuxt UI theme: primary colour, neutral
│  ├─ assets/css/main.css      # @import "tailwindcss"; @import "@nuxt/ui";
│  ├─ components/
│  │  ├─ SiteHeader.vue        # name, nav, colour-mode toggle
│  │  ├─ HeroSection.vue
│  │  ├─ ProjectCard.vue       # screenshot, title, one-liner, stack badges
│  │  ├─ ScreenshotGallery.vue # desktop + mobile shots, opens in UModal
│  │  ├─ SkillsSection.vue
│  │  └─ ContactSection.vue
│  └─ pages/
│     ├─ index.vue             # home: hero, featured projects, skills, contact
│     └─ projects/[slug].vue   # case-study page for one project
├─ content/
│  └─ projects/
│     ├─ vinyl-shelf.md
│     ├─ word-guesser.md
│     ├─ job-tracker.md
│     └─ proofsite.md
├─ content.config.ts           # schema for project frontmatter
├─ public/images/projects/<slug>/   # screenshots moved here from shots/
└─ nuxt.config.ts
```

### Project content model (`content.config.ts`)

```ts
import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        tagline: z.string(), // one line for the card
        order: z.number(), // display order
        kind: z.enum(['personal', 'professional']),
        stack: z.array(z.string()),
        cover: z.string(), // main screenshot path
        gallery: z.array(
          z.object({ src: z.string(), alt: z.string(), mobile: z.boolean().optional() })
        ),
        repo: z.string().optional(), // only for personal/public repos
        demo: z.string().optional()
      })
    })
  }
})
```

Example `content/projects/vinyl-shelf.md`:

```md
---
title: Vinyl Shelf
tagline: My Spotify library as a tactile 3D record shelf.
order: 1
kind: personal
stack: [Laravel, Inertia, Vue 3, GSAP, Spotify API]
cover: /images/projects/vinyl-shelf/01-shelf.png
gallery:
  - {
      src: /images/projects/vinyl-shelf/01-shelf.png,
      alt: Record shelf with Back to Black selected
    }
  - { src: /images/projects/vinyl-shelf/02-pulled.png, alt: channel ORANGE pulled from the shelf }
  - { src: /images/projects/vinyl-shelf/03-mobile.png, alt: Mobile layout, mobile: true }
repo: https://github.com/milliedarc/vinyl-shelf
---

## The problem

...

## What I built

...

## Interesting bits

- Colours taken from each album's artwork tint the glow behind the record
- ...
```

---

## 4. Pages & sections

**Home (`/`)**

1. **Hero:** name, role ("Full-stack developer: Laravel, Vue, Nuxt UI"), short intro, buttons for GitHub and Contact.
2. **Featured projects:** grid of `ProjectCard`s (Vinyl Shelf largest), each linking to `/projects/<slug>`.
3. **Skills:** grouped badges: Backend (PHP, Laravel, MariaDB, Pest) · Frontend (Vue 3, Svelte 5, Inertia, Tailwind, Nuxt UI, GSAP) · Tooling (Docker, Vite, Puppeteer, Git).
4. **Contact:** email link plus GitHub. Don't use a form; that keeps the site fully static.

**Project page (`/projects/[slug]`)**

- Title, tagline, stack badges, repo/demo buttons.
- Gallery: desktop shots in a `UCarousel`, phone shots shown side by side in a phone frame.
- Rendered Markdown (`<ContentRenderer>`): problem, what I built, technical highlights, what I'd do next.
- Prev/next project links.

**Global:** dark mode by default (the screenshots are mostly dark), colour-mode toggle, responsive from 360px up.

---

## 5. Build steps

### Phase 1: Setup

- [x] Scaffold Nuxt 4 + Nuxt UI in this folder (keep `portfolio-plan.md` and `shots/`)
- [x] Add `@nuxt/content` and `@nuxt/image` to `nuxt.config.ts`
- [x] Set theme in `app.config.ts` (e.g. `ui: { colors: { primary: 'violet', neutral: 'zinc' } }`)
- [ ] `git init`, first commit, then a GitHub repo

### Phase 2: Layout & home

- [x] `app.vue` with `<UApp>`, `SiteHeader`, footer
- [x] `HeroSection`
- [x] `ProjectCard` + featured grid reading `queryCollection('projects').order('order', 'ASC').all()`
- [x] `SkillsSection`, `ContactSection`

### Phase 3: Content

- [x] Move `shots/<project>/` to `public/images/projects/<slug>/`
- [x] Write the 4 project Markdown files (draft copy in section 7)
- [x] Alt text for every image

### Phase 4: Project pages

- [x] `pages/projects/[slug].vue` with `queryCollection('projects').path(route.path).first()`
- [x] `ScreenshotGallery` (carousel + `UModal` lightbox)
- [x] `useSeoMeta` per page (title, description, og:image = cover)

### Phase 5: Polish & ship

- [x] Optimise images with `<NuxtImg format="webp" sizes="...">`
- [ ] Check mobile layout and keyboard navigation; Lighthouse ≥ 90 across the board
- [ ] `nuxt generate`, then deploy `.output/public`
- [ ] Custom domain (optional)

---

## 6. Screenshots (ready to use)

All shots are retina (2x): desktop 1440×900, mobile 390×844.

| Project      | Files in `shots/`                                                       | Redaction applied                                                                        |
| ------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Vinyl Shelf  | `01-shelf`, `02-pulled`, `03-mobile`                                    | 18 well-known albums added through the app's own Spotify search; greeting shows "Millie" |
| Word Guesser | `01-start`, `02-mid-game`, `03-solved`, `04-profile`, `05-mobile`       | Fake demo user; "Helia Bucks" shown as "Word Bucks"                                      |
| Job Tracker  | `01-dashboard`, `02-analytics`, `03-workload`, `04-client`, `05-mobile` | All clients, jobs and staff replaced with fictional ones (Northline, Meridian…)          |
| Proofsite    | `01-preview`, `02-project`, `03-mobile`                                 | Fictional "Bluefjord Cruises" demo email; no real proofs loaded                          |

The shots were made with separate `portfolio_demo_*` databases, so real data was never used. Those databases still exist in local MariaDB for re-shoots and can be dropped when you're done.

Nice-to-haves: short MP4 loops of the record pull-out and Word Guesser tile flips; light-mode variants.

---

## 7. Draft project copy (edit freely)

**Vinyl Shelf** (personal)
Turns a Spotify album library into a virtual record shelf. Albums stand as spines whose colours come from their artwork. You can pull one out, slide the disc from its sleeve, flip it for the tracklist and start playback on any of your Spotify devices.
_Highlights:_ GD-based palette extraction, GSAP physics-style animations, keyboard and touch navigation, Spotify OAuth plus a client-credentials search flow.

**Word Guesser** (professional)
A daily word game for the whole office: one shared word per workday, with leaderboards, streaks, badges and an in-game currency for cosmetic rewards. It also has practice mode, hard mode and archive play.
_Highlights:_ separate services for daily, practice and archive play so stats stay clean; Microsoft SSO; Vue 3 + Inertia v3 on Laravel 13.

**Job Tracker** (professional)
Tracks agency jobs from quote to completion: budgets, quoted vs actual hours, change requests, rounds of amends and how accurate quotes were, with dashboards and a full audit history.
_Highlights:_ Nuxt UI dashboard, Chart.js analytics, role-based access (admin / producer / lead).

**Proofsite** (professional)
An email proofing platform. You upload HTML emails, preview them at different viewport sizes and in different email clients, leave pinned comments, and share with external reviewers through time-limited guest links that don't need an account.
_Highlights:_ versioned uploads (draft → published), sandboxed iframe previews, signed visitor links.

> For employer projects, describe what they do and what you built, never the client names. Don't link private repos.

---

## 8. Working in VS Code

- Open the folder: `code ~/Projects/personal/portfolio`
- Dev server: `npm run dev` → http://localhost:3000
- Suggested extensions: Vue (Official), Tailwind CSS IntelliSense, ESLint, MDC (for Nuxt Content Markdown), and Claude Code if you want the assistant inside the editor.
- If you continue with Claude Code in VS Code, point it at this file: _"Follow portfolio-plan.md, starting at Phase 1."_
