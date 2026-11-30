# Public assets

Drop your real assets here — the site references them by these exact names:

## Required / recommended
- `Nosheen-Fatima-Resume.pdf` — your résumé (linked from Home, About, Contact).
- `nosheen.jpg` — your professional photo (currently the "NF" monogram is used as a placeholder in `Hero.tsx` and `about/page.tsx`; swap it for a `<Image src="/nosheen.jpg" .../>`).

## Optional per-project media
For richer project detail pages, add images and swap the gradient placeholders in:
- `src/components/projects/ProjectCard.tsx` (card thumbnail)
- `src/app/projects/[slug]/page.tsx` (hero image, architecture diagram, video)
- `src/components/projects/ScreenshotCarousel.tsx` (screenshots)

Suggested structure:
```
public/
  Nosheen-Fatima-Resume.pdf
  nosheen.jpg
  projects/
    homeassist/
      hero.png
      architecture.png
      screenshot-1.png
```
