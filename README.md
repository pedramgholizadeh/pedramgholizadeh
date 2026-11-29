# Pedram Gholizadeh — Immersive 3D Portfolio

A single-page, cinematic creative-developer portfolio built around one continuous idea: **the visitor is inside Pedram's workspace**. A near-dark WebGL atmosphere — slow fog, fine grain, faint floating particles and warm light scattering through haze — reacts to scroll and pointer position while the portfolio content stays fully readable without WebGL. Workspace objects are reduced to almost invisible silhouettes.

## Technologies

- **Next.js 15** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS 3** with a small token layer in `src/app/globals.css`
- **Three.js**, **@react-three/fiber**, **@react-three/drei**
- **GSAP + ScrollTrigger** for editorial scroll reveals
- **Framer Motion** for interface motion, magnetic links and tilt cards
- **Lucide React** for icons
- Locally hosted **Sora**, **Inter** and **Vazirmatn** variable fonts (no runtime font requests)

There is exactly one route: `/`.

## Project structure

```text
src/
  app/
    layout.tsx            metadata, Open Graph, Person JSON-LD
    page.tsx              the single page, section order
    globals.css           design tokens, typography, grain, motion rules
    opengraph-image.tsx   generated social card
    robots.ts / sitemap.ts
  components/
    navigation/           floating desktop nav + mobile overlay
    scene/                WebGL workspace, camera rig, CSS fallback
    interactions/         cursor, magnetic links, tilt, scroll choreography
    sections/             hero, about, experience, businesses, collaborations,
                          experiments, github, contact, footer
    ui/                   shared heading + reveal primitives
  data/                   ALL editable content (single source of truth)
  hooks/                  motion preference, WebGL detection, scene input
  lib/                    utilities + shared mutable scene state
  types/                  shared TypeScript interfaces
public/fonts/             self-hosted woff2 files
```

## Run locally

Requires Node.js 20.9+ (Node 22 recommended) and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm ci
npm run typecheck
npm run build
```

The static export is written to `out/`.

## Deploy

Pushes to `Main` run `.github/workflows/static.yml`: it installs dependencies, type-checks, builds the static export, restores the legacy static routes (`/assets`, `/cv`, `/cv.pdf`, `/linkinbio`, `/uploads`, `/data`, `/i18n`, `/services.json`, `/sw.js`) alongside it, and deploys `out/` to GitHub Pages. No environment variable is required for a working deployment.

The old plain-HTML site maintenance notes are preserved in `docs/legacy-static-site.md`.

## Optional configuration

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_CONTACT_EMAIL` — if set, the contact section renders a `mailto:` row. It is deliberately hidden when empty; no email address is invented.
- `NEXT_PUBLIC_SITE_URL` — canonical URL used in metadata, robots.txt and sitemap.xml. Defaults to `https://pedramgholizadeh.ir`.

## Editing content

Everything personal lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `profile.ts` | identity, roles, intro, about copy, stats, phone, links |
| `navigation.ts` | section labels and index numbers |
| `experience.ts` | the full chronological role history |
| `skills.ts` | technology groups (no proficiency percentages) |
| `businesses.ts` | the ten owned products and their visual motifs |
| `collaborations.ts` | **editable placeholders** — replace with real projects |
| `experiments.ts` | personal projects |
| `repositories.ts` | GitHub snapshot (12 repos, stars, languages, profile URL) |
| `social.ts` | social profile links |

To add a collaboration, copy one object in `collaborations.ts`, set `placeholder: false`, and fill in the real name, description, role, technologies, URL and optional thumbnail. The three current entries are clearly labelled in the UI so they cannot be mistaken for claimed projects.

Repository star counts are a snapshot from the existing website and may be outdated; refresh `repositories.ts` from the GitHub API when desired.

## 3D, performance and accessibility notes

- The WebGL bundle is code-split behind a client-only `next/dynamic` boundary. The DOM content is server-rendered and readable before it arrives.
- A pure-CSS atmospheric fallback is shown while WebGL loads and when WebGL is unavailable.
- `prefers-reduced-motion` is observed live: reveals settle immediately, camera movement, fog drift and dust stop, tilt/magnetic/cursor effects disable, and the canvas renders a single static frame.
- Pointer parallax, custom cursor and tilt are enabled only for fine pointers; touch devices get no simulated desktop hover behaviour.
- Rendering pauses when the tab is hidden. DPR, fog layers, particle count and light shafts are reduced on small screens.
- Semantic sections, heading hierarchy, skip link, keyboard focus states and safe external links (`noopener noreferrer`) are in place.

## Verification checklist

```bash
npm install
npm run typecheck
npm run build
```

Then check the homepage at desktop and mobile widths, navigation scrolling, external links, reduced-motion mode and a browser with WebGL disabled.

---

© 2026 Pedram Gholizadeh. Designed with curiosity. Built with code.
