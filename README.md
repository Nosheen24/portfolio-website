# Nosheen Fatima — AI Engineer Portfolio

A premium, AI-inspired portfolio built to feel like a modern AI product website — not a template. Dark by default, heavily animated, fully responsive, and deploy-ready.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons

---

## ✨ Features

- **Custom design system** — layered near-black surfaces, iris/cyan/fuchsia gradients, glassmorphism, animated aurora background with cursor-tracking spotlight, and a custom springy cursor.
- **Six pages** — Home, Projects, Skills, Experience, About, Contact.
- **Dynamic project detail pages** — every project has its own richly structured page (hero, overview, architecture placeholder, features, problems solved, screenshots carousel, video placeholder, timeline, challenges, lessons, future work, metrics, next-project nav).
- **Animated project filters** — filter by AI Agents, LLMs, Computer Vision, ML, Web Apps, Systems, Hardware.
- **AI Engineering Focus** showcase — 11 animated capability cards (agents, RAG, tool calling, memory, evals, observability, and more).
- **Future flagship projects** — premium "Coming Soon" placeholders with animated gradient borders.
- **Micro-animations everywhere** — page transitions, scroll reveals, magnetic buttons, typing hero, marquee, spotlight cards.
- **SEO-ready** — metadata, Open Graph, sitemap, robots, semantic HTML.
- **Accessible** — respects `prefers-reduced-motion`, keyboard-friendly, touch-aware (custom cursor disabled on touch).

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## 🖊️ Make it yours

All content lives in `src/data/` — no need to touch components:

| File | What it controls |
|------|------------------|
| `src/data/site.ts` | Name, role, tagline, email, socials, résumé link, hero stats, nav links |
| `src/data/projects.ts` | Every project + the future "Coming Soon" projects |
| `src/data/skills.ts` | Skill groups and the hero marquee |
| `src/data/experience.ts` | Work, education, leadership, certifications |
| `src/data/ai-focus.ts` | The "AI Engineering Focus" cards |

### Add real media
See `public/README.md`. Key files the site expects:
- `public/Nosheen-Fatima-Resume.pdf` — your résumé
- `public/nosheen.jpg` — your photo (swap the "NF" monogram in `Hero.tsx` / `about/page.tsx` for `<Image />`)
- Project images — replace the gradient placeholders in `ProjectCard.tsx`, `projects/[slug]/page.tsx`, and `ScreenshotCarousel.tsx`.

### Colors
Tweak the palette in `tailwind.config.ts` (`iris`, `cyan`, `fuchsia`, `base`). Everything else follows.

## 📦 Deploy

Push to GitHub and import into [Vercel](https://vercel.com) — zero config. Or:

```bash
npm run build && npm start
```

## 🗂️ Project structure

```
src/
  app/                 # routes (App Router) + layout, globals, SEO
    projects/[slug]/   # dynamic project detail pages
  components/
    layout/            # Navbar, Footer, PageTransition
    ui/                # Reveal, Magnetic, CustomCursor, AuroraBackground, ...
    home/              # Hero, Marquee, AIFocus, FeaturedProjects, CTA
    projects/          # ProjectCard, ProjectsExplorer, FutureProjects, Carousel
    skills/ experience/ contact/
  data/                # all editable content
  lib/                 # utils (cn)
```

---

Built with Next.js, Tailwind, and Framer Motion.
