# P CHAITHANYA — Portfolio

A premium, dark-first portfolio website for **P CHAITHANYA** — an AI/ML Engineer, Data Science enthusiast, and Generative AI developer. Built as a B.Tech (Computer Science – Artificial Intelligence) student portfolio targeting internships and entry-level AI/ML roles.

![Stack](https://img.shields.io/badge/React-18-blue) ![Stack](https://img.shields.io/badge/TypeScript-5-blue) ![Stack](https://img.shields.io/badge/Vite-5-purple) ![Stack](https://img.shields.io/badge/Tailwind-3-cyan)

---

## Overview

The site communicates, in order:

**Who I am → What I know → What I have built → What experience I have → What I have achieved → How to contact me**

- AI-themed neural-network canvas background with floating particles
- Dark / light mode (saved to `localStorage`)
- Project filtering, project detail modals with architecture diagrams
- Fully responsive (360px → 1440px+)
- Accessible (semantic HTML, keyboard navigation, ARIA, focus states, `prefers-reduced-motion` support)
- SEO + Open Graph metadata, favicon, `robots.txt`
- Optimized for Vercel deployment

## Features

- Sticky navbar with active-section highlighting and mobile hamburger menu
- Hero with typing effect, gradient identity, animated stats bar, AI "neural interface" visual
- About section with education timeline and quick facts
- Skills grouped by category as badges (no fake percentages)
- Experience timeline (internships & programs) + visual "Journey" timeline
- Projects (the visual centerpiece) with:
  - Filters: All / AI/ML / Generative AI / Data Science
  - Featured cards for AI Chatbot, AI Resume Analyzer, Medical Assistant
  - "Responsible AI" badge on the Medical Assistant project
  - Detail modal with problem, solution, key features, technologies, and architecture diagram
  - GitHub ("View Code") and "Live Demo" buttons (hidden when no demo exists)
- Certifications, Achievements (1st-place competition cards)
- Contact form with client-side validation, loading / success / error states, and a safe `mailto` + copy fallback (no fake email backend)
- Copy-email button, back-to-top button, scroll-reveal animations
- "Download Resume" button with a graceful notice if `public/resume.pdf` isn't added yet

## Tech stack

- **React 18** + **TypeScript** — component-based architecture
- **Vite 5** — fast dev server and production builds
- **Tailwind CSS 3** — utility-first styling with a custom design system
- **lucide-react** — lightweight icon set (tree-shakeable)

## Folder structure

```
portfolio/
├── public/
│   ├── images/            # add any real images here (currently SVG visuals used)
│   ├── favicon.svg
│   ├── resume.pdf         # <- add your real resume here
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── Certifications.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── BackToTop.tsx
│   │   ├── ResumeButton.tsx
│   │   ├── Reveal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── NeuralBackground.tsx
│   ├── data/
│   │   └── portfolio.ts   # <- ALL content lives here
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useTheme.ts
│   │   └── useTypewriter.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── README.md
```

## Local setup

Prerequisites: **Node.js 18+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open `http://localhost:5173`.

## Development commands

| Command            | Description                         |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Start the Vite dev server           |
| `npm run build`    | Type-check + production build       |
| `npm run preview`  | Preview the production build        |
| `npm run lint`     | Type-check without emitting         |

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the dist build locally
```

The build runs `tsc --noEmit` first, so type errors fail the build.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [vercel.com](https://vercel.com), click **New Project** → import the repo.
3. Vercel auto-detects **Vite**; the settings are already pinned in `vercel.json`:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**.

Alternatively, from the CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

No server or environment variables are required — this is a static SPA.

## Customization

Everything you need to edit lives in **`src/data/portfolio.ts`**:

- **Personal info** — name, headline, tagline, intro, location, stats
- **Skills** — add/remove categories and technology badges
- **Experience** — internships, periods, descriptions
- **Journey** — the visual timeline steps
- **Projects** — titles, descriptions, features, technologies, GitHub URLs, featured flags, architecture
- **Certifications & Achievements**

Project filters are derived from the `category` field on each project; only categories with projects are shown.

## Things to replace before going live

| Item | Where |
| ---- | ----- |
| Your real email | `src/data/portfolio.ts` → `profile.email` |
| Your real phone (optional) | `src/data/portfolio.ts` → `profile.phone` |
| Your GitHub username | `src/data/portfolio.ts` → `profile.github` |
| Your LinkedIn URL | `src/data/portfolio.ts` → `profile.linkedin` |
| Your resume PDF | `public/resume.pdf` |
| Real project repo URLs | each project's `github` field |
| Your deployed domain | `index.html` → `og:url` |

## Notes on honesty

- No invented companies, metrics, model accuracy, users, awards, or testimonials are included.
- The contact form does **not** pretend to send email — it validates, shows loading/success states, and lets the visitor send via their email app or copy the message. Wire up a service (EmailJS, Formspree, or a serverless function) to enable direct sending.
- The "Download Resume" button links to `public/resume.pdf`; until you add the file, it shows a helpful notice instead of a broken 404.

## License

Personal portfolio — free to use as a starting point for your own site.
