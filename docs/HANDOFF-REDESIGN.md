# Bella — redesign handoff

**Branch:** `claude/tender-ride-8vjyts` (not merged, no pull request, not deployed).
**Commits:** `9471fd2` redesign, `98d33ea` docs, then the final-review pass described in §11. The previous design is `72ceeda`.
**Status:** Direction A (Fashion Editorial) is approved and **live at https://rjovicic.github.io/BellaGrooming/**, deployed from `5153f0b` on 2026-12-03 at the repository owner's request. The owner approvals in §11.4 are still open. The site was published before them by decision; Melinda reviews on the live site, and anything she declines is switched off afterwards.

## 1. Why a redesign

The first version was technically sound but its look was not approved. What was wrong with it:

- ivory on almost every section;
- blush bands and thin passe-partout "mats" around every photo;
- gingham and perforated "stamp" frames;
- the same text-left / photo-right split in five sections;
- big Gloock headings that were large without a reason.

The brief asked for a distinctive, art-directed boutique identity, not new paint on the same layout.

## 2. References: what was seen and what was taken

| Reference                                         | How it was seen                                                                                                                 | What Bella takes from it                                                                                                                                                                             |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GroomerAna** (Kvant studio case study)          | Full page screenshot at 1440 and its text                                                                                       | Every gallery photo carries the dog's name. On phones the message and the button come before the big portrait. Services are agreed by message, not priced on the page (the same situation as Bella). |
| **Good Dog Grooming Club** (Summer Street Studio) | Full page screenshot and its text                                                                                               | A poster-like opening with one obvious booking action. Humour lives in short copy, not in paw icons. Services as a **word field**. **One warm colour per scene.** Labelled profile cards.            |
| **GOOD DOG** (Framer template)                    | The marketplace page only. The live preview (`possible-polygon-521660.framer.app`) is outside this environment's network policy | A huge masthead wordmark across the hero, judged from the marketplace screenshots.                                                                                                                   |
| **The Pawlour** (Kathalyst)                       | Text and layout only. Its images are served from `lib.showit.com`, which the network policy blocks                              | Spacious, warm, restrained editorial layouts, as described in its copy. **I did not see its images, so no visual claim is made about them.**                                                         |

From the three AI mock-up directions the client supplied, only the direction (A, Fashion Editorial) and the palette cues were used. The mock-ups use stock dogs and a dog-head "BELLA GROOMING SALON" logo that is **not Bella's logo**. The real script logo and the real photos stay.

## 3. Direction: A, Fashion Editorial, with a little of B's confidence

**Concept: "Bella — mali modni magazin za pse".** The page is a small fashion magazine whose cover stars are Poreč's freshly groomed dogs.

| Magazine part     | Section                       |
| ----------------- | ----------------------------- |
| Cover             | Hero                          |
| Menu              | Services                      |
| Lookbook          | Gallery                       |
| Profile           | About                         |
| The family        | Bellissime                    |
| Pull-quote spread | Why the salon is called Bella |
| Letters           | Reviews                       |
| Back cover        | Contact                       |

**Why A won:**

- **C, Quiet Luxury, would expose the photos.** All 16 salon photos are phone shots of one set-up: a dog on a black table against a white wall, about 1440×1800, soft at full-bleed desktop size. Quiet Luxury depends on large, perfect photography.
- **B, Playful Boutique, would need illustration.** There are no illustration assets, so it would slide into clip-art.
- **In A, typography carries the drama, so the photos don't have to.** The identical set-up stops being a weakness and reads as an intentional cover-star series.

**From B, one thing only:** wit in the layout (cover lines, names as credits, "Head of Chaos & Charm" on a profile card). B's shapes are not used.

## 4. The system

**Type.** Both families are self-hosted through Fontsource, so there are no third-party requests. Both cover latin-ext, so č ć đ š ž are drawn by the designer, not synthesised.

- **Bodoni Moda** (variable, with optical sizes) for display: the masthead, headlines, credits and quotes. The italic is Bella's warm voice ("malo _Bella_ njege").
- **Schibsted Grotesk** for text and labels: a newspaper grotesque, plainer and more workmanlike than Hanken.

**Palette.** One ground per scene; pink is no longer the default surface.

| Token             | Hex                   | Use                                         |
| ----------------- | --------------------- | ------------------------------------------- |
| paper             | `#f5eee6`             | profile and reviews                         |
| blush             | `#f1dcd6`             | cover, lookbook, Bellissime, contact        |
| cherry            | `#5e1129`             | services, name story, footer, menu, buttons |
| rose / rose-light | `#c98f8f` / `#e8b9b9` | rules, numerals, secondary text on cherry   |
| ink               | `#241310`             | text                                        |
| paw               | `#d33274`             | logo colour; not used for text              |

**Contrast:**

| Pair                    | Ratio  |
| ----------------------- | ------ |
| ink on paper            | 15.5:1 |
| secondary text on paper | 8.2:1  |
| secondary text on blush | 7.2:1  |
| paper on cherry         | 11.5:1 |
| rose-light on cherry    | 7.6:1  |

Every body-text pair is above 7:1.

**Image treatments.** Each one appears where it has a reason, and no two neighbouring sections share one:

1. **Cut-out cover star.** `scripts/make-posters.py` makes the white wall transparent (flood fill from the frame's edges) and crops above the table. The dog then stands in front of the masthead, and the letters disappear behind her head.
   - **Cherry** is the cover star because she is the only warm coat whose whole head is inside the frame. Hugo's photo cuts the top of his head, which left a flat edge on the cut-out, so he opens the lookbook instead.
   - White dogs cannot be cut out this way: they merge with the wall.
2. **Bleed.** Melinda's portrait runs off the left edge of the screen on desktop and still "develops" the first time it is seen.
3. **Lookbook spread.** A hand-composed 12-column layout of three packed columns that close on one line. Frame sizes vary, and every photo carries its dog's name in italic.
4. **Small prints.** The certificates appear as slightly turned "clippings". Grom, Loki and Mica are plain squares, staggered.

**Motion.**

- The cover enters once: the masthead letters rise out of their baseline (CSS, from the first paint), Cherry steps up, and the headline follows.
- Melinda's portrait develops like a print.
- Hover: underlines draw, buttons step, photos zoom 1.03.
- No carousels, no marquees, no scroll-jacking.
- Under `prefers-reduced-motion` everything is at rest.

## 5. Section by section: removed and replaced

| Section                          | Before                                   | Now                                                                                                                                                                                        |
| -------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Header                           | Ivory bar                                | Blush over the cover, paper once scrolled. Script wordmark (a paw-free version of the real logo, `bella-wordmark.svg`), small-caps nav, cherry "Dogovori termin"                           |
| Mobile menu                      | Ivory sheet                              | Full-screen cherry page, numbered Bodoni-italic links, phone and WhatsApp at the bottom                                                                                                    |
| Hero                             | Text + matted photo + seal + trust strip | **Cover:** "Bella" masthead across the full width, Cherry cut out in front of it, headline + one button, three cover lines in a strip she stands on. The trust strip and seal are removed. |
| Services                         | Split with a matted photo                | Cherry ground: word field, a numbered menu of the four services beside Kiki, then **"Kako do termina"** (3 steps) with WhatsApp and call actions                                           |
| Gallery                          | Uniform matted grid                      | Lookbook spread, named credits. Lightbox moved to blush with an italic name credit                                                                                                         |
| About                            | Split                                    | Magazine profile: drop cap, **full** owner text, pull quote, portrait bleed, certificate clippings, closing line in italic                                                                 |
| Bellissime                       | Gingham + stamp frames                   | Staggered trio, each with a labelled card (Tko / Uloga) from her own text                                                                                                                  |
| Name story                       | Inside Bellissime                        | Its own cherry spread: „Gdje su moje ljepote!?“ set very large                                                                                                                             |
| Reviews                          | Split + grid                             | Featured Mila quote beside her portrait, then four in two columns                                                                                                                          |
| Contact                          | Split                                    | Back cover on blush: the phone number as a headline-sized link, one WhatsApp button, the other channels in a ruled list, Benito and Melinda                                                |
| Footer                           | Ivory columns                            | Cherry: one line about booking, three columns, legal line, the script logo set very large and cropped by the page's edge                                                                   |
| Phone action bar                 | Cream, berry                             | Paper, ink outline + cherry, small caps. Behaviour unchanged                                                                                                                               |
| Share image, favicon, touch icon | Old style                                | Regenerated in the new style                                                                                                                                                               |

The old components were also deleted from the codebase: `.gingham`, `.stamp`, `.mat`, `.frame`, `.printed`, the berry, cocoa and cream tokens, and both old font packages.

## 6. Content rules kept

- **Nothing invented.** No service, price, hour, address, qualification, award, testimonial or before/after was added.
- **Reviews** are the five transcribed word for word, as before.
- **New short copy** is built only from existing facts and is flagged for the owner in `docs/OWNER-CHECKLIST.md` (items 15 and 16):
  - the cover headline, lead and cover lines;
  - the service word field and service descriptions;
  - the three booking steps;
  - the Bellissime card labels;
  - the footer line.
- **The owner's story is complete.** It was not shortened to fit a screen.

## 7. Files changed

- **New:**
  - `src/components/NameStory.astro`
  - `scripts/make-posters.py`
  - `src/assets/photos/poster/cherry.png`
  - `src/assets/brand/bella-wordmark.svg`
  - this file
- **Rewritten:**
  - `src/styles/global.css`
  - every section component: `Header`, `Hero`, `Services`, `Gallery`, `About`, `Bellissime`, `Reviews`, `Contact`, `Footer`, `ActionBar`
- **Updated:**
  - `src/content/copy.ts` and `src/content/photos.ts`
  - `src/scripts/site.ts` (cover entrance; lightbox fix)
  - `src/pages/index.astro`
  - `src/layouts/Base.astro`
  - `astro.config.mjs` (inline stylesheet)
  - `scripts/make-social.mjs`
  - `tests/qa.mjs`
  - `package.json`
  - `README.md`
  - `docs/OWNER-CHECKLIST.md`

## 8. Checks

The technical result and the visual result are judged separately.

**Technical**

- `npm run check`: 0 errors, 0 warnings, 0 hints; Prettier clean.
- `npm run build` + `npm run qa` on the GitHub Pages build (`/BellaGrooming/`): **43/43** at the redesign commit (45/45 after §11).
  - The suite covers:
    - failed requests and console errors at 1440 and 390;
    - horizontal overflow;
    - axe (WCAG 2.2 AA + best practice) at both widths;
    - tel / wa.me / mailto / social / maps links;
    - canonical, OG, JSON-LD, robots and sitemap;
    - the menu dialog (modal, aria-expanded, Esc, link scroll);
    - the phone action bar;
    - lightbox keyboard flow and focus return;
    - reduced motion, no-JS and the skip link.
  - Five new checks:
    - the lightbox photo is actually visible;
    - the masthead is decorative and the page has one h1;
    - all 12 lookbook photos are named;
    - the name-story quote is present;
    - the portrait finishes developing on a phone.
- The same build and QA with `SITE_URL=https://example.hr BASE_PATH=/`: **43/43** (45/45 after §11).
- Lighthouse 12, on `astro preview`:

  | Mode    | Performance | Accessibility | Best practices | SEO | LCP                        | CLS |
  | ------- | ----------- | ------------- | -------------- | --- | -------------------------- | --- |
  | Mobile  | 93          | 100           | 100            | 100 | ~2.9 s (simulated slow 4G) | 0   |
  | Desktop | 100         | 100           | 100            | 100 | 0.64 s                     | —   |

**Bug found and fixed.** The lightbox photo rendered at zero size, because Motion could not interpolate `scale(.97)` to `none`. This bug existed in the previous version too. Its QA check only tested that the image had loaded; it now also tests that the image is visible.

**Visual.** Every section was reviewed by eye in screenshots:

- widths 390, 768, 1024, 1440 and 1920;
- the cherry menu at 390;
- the lightbox at 1440.

Fixes made after looking:

- **Cover:** the headline collided with the masthead, so it was rebuilt as three rows. The cover star changed from Hugo to Cherry because of Hugo's flat cut head.
- **Lookbook:** rebuilt from a sparse scatter, about 3,500 px tall at 1440, into three packed columns of about 2,100 px. Rows that left a single photo alone on phones and tablets were fixed.
- **Profile:** the pull quote moved away from the sentence it repeats, and on phones "Edukacije" now follows the story.
- **Smaller fixes:** the email no longer breaks mid-word in the footer, and the WhatsApp label no longer wraps.

## 9. Honest limitations

- **Performance cost of the fonts.** Mobile performance is 92–93, down from 98 before the redesign. The cost is Bodoni Moda with its optical-size axis: about 150 KB across four files for the latin and latin-ext ranges. That axis is what gives the masthead its hairlines. The `wght`-only files would save about 70 KB but flatten the look. A custom subset was measured in §11.2: it gains at most 1 point, so it was not adopted.
- **The photos stay phone photos.** The lookbook frames are moderate in size for that reason. Originals without the watermark, or a short shoot against the same wall, would lift the whole site more than any design change.
- **Only one cover star.** Cherry is the only cut-out that works. White dogs cannot be cut out from a white wall with this method. A new cover means a new photo of a warm or dark coat with the whole head in frame.
- **The lookbook placement is hand-set.** Changing the number of photos means editing the `spread` table in `Gallery.astro`; the README explains how.
- **Two references were only partly seen.** The Pawlour's images and the GOOD DOG live preview were blocked by the network policy (see §2).

## 10. Next steps

_Superseded by §11.5 (remaining tasks and blockers). Kept for the record._

1. **Review the branch and judge the visual direction.** Preview locally (`npm ci && npm run build && npm run preview`), or look at the screenshots in `qa-output/look/` after `node qa-output/look.mjs` (local only; `qa-output/` is git-ignored).
2. **Owner confirmations** in `docs/OWNER-CHECKLIST.md`, especially:
   - 16: the new short copy;
   - 15: the cover cut-out;
   - review permissions;
   - photo permissions.
3. **Merge and deployment only with explicit approval.** After approval, merging to `main` deploys through the existing `.github/workflows/deploy.yml`. Nothing about the Pages set-up changed.
4. **Optional:**
   - font subsetting for mobile performance (measured in §11.2, not worth it);
   - original photos without overlays;
   - a second cut-out cover star for variety.

## 11. Final review preparation

Direction A is approved. This pass made the branch review-ready without new creative decisions. Only objective defects were fixed.

### 11.1 Audit: what was inspected and what was fixed

**Inspected:**

- metadata and SEO (title, description, canonical, OG, JSON-LD, robots, sitemap) in both builds;
- every local URL in the built HTML, including the lazy `srcset` variants a browser test never requests: 278 references per build, 0 missing;
- keyboard focus on every stop (39 at 1440, 37 at 390), with the ring's contrast against its ground;
- responsive layout at 320, 360, 390, 768, 820, 1024, 1440 and 1920:
  - page overflow;
  - element overflow and clipping;
  - target sizes;
  - a screenshot of every section;
- dependencies, unused CSS and leftover markup;
- the GitHub Pages workflow;
- the owner checklist against what the site actually publishes.

**Fixed:**

| Issue                                                                                                                                                                                                 | Why it mattered                                                                               | Fix                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Focus ring on solid buttons was the label's colour: paper on a blush ground (1.14:1), cherry on a cherry ground (1:1). The phone action bar's WhatsApp button and the skip link had the same problem. | WCAG 1.4.11 / 2.4.7: keyboard users could not see where they were on the main calls to action | The ring takes the ground's ink: cherry on light grounds, paper on cherry. A new QA check fails if any ring drops below 3:1 at 1440 or 390. |
| The email broke mid-word, e.g. "gmail.co / m" at 320 and "gmai / l.com" at 1024 (Contact and footer)                                                                                                  | A broken address looks like a typo                                                            | A `<wbr>` after the "@" means it wraps only as "groomingsalonbella@ / gmail.com". The rendered text and the `mailto:` are unchanged.        |
| `og:image:alt` described the old cover dog ("smeđi kovrčavi pas")                                                                                                                                     | The share image now shows Cherry                                                              | It now describes Cherry                                                                                                                     |
| `data-type` and `page-type` / `page-kind` / `site-kind` meta tags                                                                                                                                     | Leftovers from the design tool's checker; no browser or search engine reads them              | Removed                                                                                                                                     |
| `.t-display`, `.t-h3`, `.t-italic`                                                                                                                                                                    | Unused CSS                                                                                    | Removed                                                                                                                                     |

**Checked and deliberately left alone:**

- The About pull quote stepping over the portrait's edge at desktop widths is designed that way (negative margin, z-index), not a collision.
- The portrait bleeding off the left edge is intentional and is clipped by its section.
- The inline Instagram link inside the lookbook intro is smaller than 24 px tall. Links inside a sentence are exempt from WCAG 2.5.8.
- **`.nojekyll`:** not added. The deploy workflow uploads `dist` as a Pages artifact, so Jekyll never runs and the `_assets` folder is served as is. The file would only matter for a branch-based Pages source, which this project does not use and which would not work anyway (the branch holds source, not the build).
- **Dependencies:** all used. `simple-icons` is build-time only. `src/assets/photos/cherry.jpg` is the master that `scripts/make-posters.py` cuts the cover from, so it stays.
- **CI** builds both base paths but does not run the browser QA. That is acceptable for a one-page site; run `npm run qa` locally before merging.
- **GitHub Pages settings** (Source: GitHub Actions, repository variables) cannot be read from this environment. Confirm them in the repository settings before the first deploy, as described in `docs/DEPLOYMENT.md`.

### 11.2 Performance: what was measured

Lighthouse 12 mobile on `astro preview`, 3 runs each. LCP is the "Bella" masthead text. Its time is almost entirely render delay waiting for the fonts, not image bytes. Observed on an unthrottled run, FCP and LCP are about 0.2 s; the 2.3 s and 2.9 s below are Lighthouse's simulation of a slow 4G phone.

| Experiment                                                                                                                                                                                                                 | Score        | FCP       | LCP       | Kept?                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Baseline (`98d33ea`)                                                                                                                                                                                                       | 93 / 93 / 93 | 2.3 s     | 2.9 s     | —                                                                                                                                                                                                                                                   |
| Image `widths` tuned (cover 600w, Kiki 640w) and `fetchpriority` removed from the cover image                                                                                                                              | 91 / 91 / 92 | 2.3–2.4 s | 3.0–3.1 s | **No.** The emulated phone still picked the 720w file; without `fetchpriority` LCP got slightly worse.                                                                                                                                              |
| Fonts subset to the characters in use (Basic Latin + Latin-1 + Latin Ext-A + typographic punctuation + €) and the `wght` axis limited to 400–600 (the weights in use), `opsz` untouched. Fonts went from 221 KB to 172 KB. | 93 / 93 / 94 | 2.1 s     | 2.8 s     | **No.** It gains at most 1 point and 0.1 s of LCP, below the bar of 2 points or 150 ms. It would mean replacing the Fontsource packages with a hand-maintained font pipeline, and any glyph outside the subset would silently fall back to Georgia. |

**Final (this commit):**

| Mode    | Performance | Accessibility | Best practices | SEO | FCP   | LCP   | TBT     | CLS |
| ------- | ----------- | ------------- | -------------- | --- | ----- | ----- | ------- | --- |
| Mobile  | 92–93       | 100           | 100            | 100 | 2.3 s | 2.9 s | 0–40 ms | 0   |
| Desktop | 100         | 100           | 100            | 100 | 0.5 s | 0.6 s | 0 ms    | 0   |

Mobile ran 6 times: 92, 92, 92, 93, plus two outliers at 99 and 100 that the simulation produced on the same build. Bodoni Moda with its optical sizes stays, as the brief requires; the remaining gap to 95+ is its weight.

### 11.3 Test results (this commit)

- `npm run check`: 0 errors, 0 warnings, 0 hints; Prettier clean.
- GitHub Pages build (`/BellaGrooming/`) + `npm run qa`: **45/45**. Canonical `https://rjovicic.github.io/BellaGrooming/`.
- Root build (`SITE_URL=https://example.hr BASE_PATH=/`) + `npm run qa`: **45/45**. Canonical `https://example.hr/`.
- Referenced local assets: 278 per build, 0 missing.
- New QA checks: focus rings visible on their ground at 1440 and 390.

### 11.4 Owner approvals still open

None are confirmed. The full list, in an English table and a Croatian letter, is in `docs/OWNER-CHECKLIST.md`.

**Deploy blockers**, which must not go live without her written OK:

- the photos and names of 16 dogs;
- her portrait, name and certificates;
- Grom, Loki and Mica;
- the 5 reviews (source and the authors' consent);
- the Cherry cut-out on the cover;
- the AURI DIGITAL credit.

**Missing information**, which the site already handles gracefully:

- street address;
- full Google Maps link;
- opening hours;
- price policy;
- the services list, cats, and any limits.

**Texts to approve:**

- her edited story;
- the short copy written for the site (cover, word field, service descriptions, booking steps, Bellissime labels, footer line).

### 11.5 Remaining tasks and blockers

1. **Reviewer:** review the branch (`npm ci && npm run build && npm run preview`).
2. **Owner (open, site already live):** send Melinda the live link together with `docs/OWNER-CHECKLIST.md` and record her answers. For each "no", apply the switch named in its table row, then redeploy.
3. **Owner (non-blocking):**
   - the address and hours go in `src/content/business.ts`; they then appear on the page and in the JSON-LD automatically;
   - original photos without the logo overlay;
   - a vector logo.
4. **Deployment state:**
   - GitHub Pages is on (Source: GitHub Actions).
   - The live deploy ran via **Actions → Deploy to GitHub Pages → Run workflow** on `claude/tender-ride-8vjyts`, which is the repository's default branch. The `github-pages` environment only accepts deploys from that branch.
   - A `main` branch now exists at the same commit (`5153f0b`). Its push-triggered deploy was rejected by that environment rule.
   - **To redeploy today:** run the workflow by hand on `claude/tender-ride-8vjyts`.
   - **To make `main` the production branch, as the workflow intends:** in Settings → General, set the default branch to `main`, and in Settings → Environments → `github-pages`, allow `main`. After that, every push to `main` deploys by itself.
5. **Later, optional:**
   - her own domain, registered in her name (`docs/CUSTOM-DOMAIN.md`);
   - a second cover star.
