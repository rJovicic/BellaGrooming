# Bella — salon za njegu ljubimaca (Poreč)

The website of Bella, a pet grooming salon in Poreč run by Melinda Ademi. It is a static, single-page site in Croatian, hosted on GitHub Pages.

Built by AURI DIGITAL.

- **Live (once Pages is enabled):** https://rjovicic.github.io/BellaGrooming/
- **Stack:** Astro 7 (static output), TypeScript (strict), Tailwind CSS v4, `astro:assets` (AVIF/WebP), self-hosted fonts (Young Serif, Rethink Sans). Motion is CSS plus the Web Animations API (about 4 KB of script, no animation library).
- **Design:** "Bella — mali modni magazin za pse", a fashion-editorial direction. See [docs/HANDOFF-REDESIGN.md](docs/HANDOFF-REDESIGN.md) for the art direction and its decisions.
- **No backend, no forms, no cookies, no third-party requests at runtime.** Contact is by phone, WhatsApp, e-mail and social links.

## Commands

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm ci`          | Install exact dependencies (Node 22+)                                |
| `npm run dev`     | Dev server at `http://localhost:4321/BellaGrooming/`                 |
| `npm run check`   | `astro check` (types) and Prettier                                   |
| `npm run build`   | Static build into `dist/`                                            |
| `npm run preview` | Serve `dist/` locally                                                |
| `npm run qa`      | Browser QA on `dist/` (axe, links, menu, lightbox, reduced motion …) |

`npm run qa` needs a Playwright Chromium (`npx playwright install chromium`, or set `PW_CHROMIUM=/path/to/chrome`).

## Where things live

```
src/content/business.ts   every business fact (phone, e-mail, socials, address, hours, credentials)
src/content/copy.ts       hero, care points, gallery, services, booking steps, About, "Bellissime" and name-story text
src/content/reviews.ts    review quotes (+ reviewsEnabled flag)
src/content/photos.ts     which photo goes where, with alt text
src/components/           one component per section (Hero, Experience, Gallery = the display shelves, About, Bellissime, Services, Booking, Contact)
src/styles/global.css     design tokens (@theme) and the few shared components
src/scripts/site.ts       the only client script: hero entrance, the gallery shelves fill once, menu, lightbox, phone bar
src/assets/photos/        processed photos (output of scripts/prepare-photos.py)
src/assets/brand/         vectorised logo (output of scripts/vectorize-logo.py)
scripts/                  reproducible asset pipelines (photos, logo, social image)
tests/qa.mjs              browser QA
docs/                     deployment, custom domain, open questions for the owner
```

### Changing content

- **Facts** such as the phone number, address or hours: edit `src/content/business.ts` only. A field set to `null` is not shown.
  - Setting `street` or `hours` adds them to the page's structured data (JSON-LD) automatically.
- **Text:** edit `src/content/copy.ts`. To hide the review section, set `reviewsEnabled = false` in `reviews.ts`.
- **Photos:**
  1. Put the originals in a folder.
  2. Run `python3 scripts/prepare-photos.py <folder>`. This needs `opencv-python-headless`, `numpy` and `pillow`. It crops to 4:5, removes the logo watermark, strips EXIF and writes to `src/assets/photos/`.
  3. Reference the photos in `src/content/photos.ts`.
- **Hero photo:** `hero` in `src/content/photos.ts`. Then run `node scripts/make-social.mjs` so the share image follows.
- **Gallery shelves:** the `frames` table in `src/components/Gallery.astro` (share of the shelf width, frame aspect, focus point) and `shelves` (which photos stand on which shelf). Keep `frames` in the same order as `gallery` in `photos.ts`.
- **Social preview image** (`src/assets/social/og.jpg`), favicon and touch icon: run `node scripts/make-social.mjs`.

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

- `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
- Every other branch and every PR runs CI (`.github/workflows/ci.yml`).
- Moving to the owner's own domain later is a settings change; no code changes. See [docs/CUSTOM-DOMAIN.md](docs/CUSTOM-DOMAIN.md).

## Open items for the salon owner

[docs/OWNER-CHECKLIST.md](docs/OWNER-CHECKLIST.md) lists what still needs her confirmation (address, hours, review permission, photo originals …).
