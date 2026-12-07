# Bella — redesign handoff ("Slastičarnica")

**Status:** built and checked on `claude/tender-ride-8vjyts`, **not deployed**. The live site (https://rjovicic.github.io/BellaGrooming/) still shows the earlier "Fashion Editorial" design (`5153f0b`). That design was not approved, and this branch replaces it.

Nothing here has been merged, deployed or opened as a PR, and `main` is untouched.

## 1. Why a creative reset

The brief rejected the Fashion Editorial design: a Bodoni masthead, magazine kickers and a cut-out cover dog. It asked for a **warm boutique studio**: a small, personal, European neighbourhood salon where dogs are family, with the message **"Malo njege. Puno ljubavi."**

Its test: without the logo, the page should still feel like a warm, distinctive grooming salon, and leave an owner thinking "my dog would be in good hands here."

What was kept from the old site:

- the content truth (`src/content/*`);
- the contact links;
- the menu, lightbox and action-bar behaviour;
- the QA harness;
- the Pages build.

The look was rebuilt from scratch.

## 2. References: what was seen and what Bella takes

All six sites were opened in a real browser, after their hosts were added to this environment's network allowlist. Captures are in `qa-output/refs/`, which is gitignored.

| Reference                                                 | How it was seen                                                                                         | What Bella takes from it                                                                                                                                                                                          |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Petoria** (rockysoft.ca case study and live petoria.ca) | Full case study and the live site, at 1440 and 390                                                      | A one-groomer boutique can lead with the groomer's care. Real client pets in phone photos work when given air and varied sizes. A short menu "done carefully". Proof through reviews and credentials, not claims. |
| **Groomingdales** (elendilstudio.co.uk)                   | Case-study text and one laptop mock-up only; the site itself was not shown                              | Booking is the main action everywhere, and services are in plain language.                                                                                                                                        |
| **Woofmans** (jadeinnes.co.uk)                            | Partial: some images loaded                                                                             | A palette that comes from the salon's own world, and the owners' own dogs in the brand.                                                                                                                           |
| **Enzo's Groom Room** (ebbflowandgrow.com)                | The case study, which shows little beyond signage and a laptop mock-up                                  | A warm tone of voice, client stories, simple booking.                                                                                                                                                             |
| **Tubwell** (contra.com)                                  | All 12 boards (images from media.contra.com)                                                            | One brand idea taken from the salon's own world. Handwriting only where a groomer would write. For Bella, the only handwriting is her real script logo.                                                           |
| **Coat Check** (Webflow template)                         | Viewport slices, because scroll animations hide content in full-page captures; its imagery is AI-styled | Each pet named in captions, numbered booking steps, and a short "book the next groom" close.                                                                                                                      |

Nothing was copied: no layouts, assets or copy.

## 3. Process and skills

- **Impeccable (primary):**
  - `PRODUCT.md` was written from the brief. You asked for no unnecessary questions, so Impeccable's interview was skipped, and inferred lines are marked in the file.
  - The concept roll ran offline. impeccable.style was not reachable, so no challenger worlds were dealt. It assigned grounded candidate 4 of 7.
  - Craft-floor rules applied: no kickers, no section numbers except the booking order, varied image sizes, 16px radius and one elevation, themed selection, caret, scrollbar and focus rings, and one authored motion moment.
  - The detector was run on the changed UI, and its single finding (an empty lightbox `src`) was fixed.
- **design-taste-frontend:** used for direction critique only. Its section-height gates were not applied, as the brief asked.
- **UI UX Pro Max:**
  - Its design-system search for "pet grooming salon" proposed orange and blue with Varela Round / Nunito Sans. That is the generic pet template the brief rules out, so it was rejected.
  - Its checklist was used: contrast, touch targets, reduced motion, image optimisation and alt text.
- **21st.dev:** **not used.** The connected 21st.dev credential is not accepted by its search endpoint (`POST /api/search-mcp` returns 401 "API key is required"), so no components were inspected. The patterns below (shelf gallery, lightbox, phone action bar) are hand-built in Astro and vanilla Motion, with no React added.
- **Motion:** the hero enters once on load. The dealt moment is the shelf moment (below). Hover and press feedback is CSS. Everything rests under reduced motion.

## 4. Three concepts, one chosen

The boards and scores are in [`docs/concepts/`](concepts/README.md). Each board shows the hero, the gallery and one flowing section at 1440 and 390, with real photos and copy.

- **A · Slastičarnica (chosen, 23/25).** The neighbourhood pastry shop: chocolate field, paper, blush, pistachio, ribbon and a sticker seal. Pets go home "wrapped with care". It is closest to the owner's own mood image (cream, burgundy, blush) and the warmest.
- **B · Knjiga gostiju (21/25).** Melinda leads and the gallery is a guest-book spread. It is the most personal, but bisque plus a serif is the most generic look, and it loses its identity without the logo. **Kept in A:** names on every photo, and Melinda as a real person with her full story.
- **C · Izlog u Poreču (20/25).** Shutter green, Istrian stone and an arched window. It reads closer to a restaurant or hotel. **Kept in A:** the arched hero window.

## 5. The design system (`src/styles/global.css`)

### Colour

Pink is never the dominant ground. Every text pair was measured:

| Token                | Value                     | Use                                | Contrast                      |
| -------------------- | ------------------------- | ---------------------------------- | ----------------------------- |
| `choc`               | `#3a2320`                 | hero, contact, menu                | cream text 12.3:1             |
| `paper`              | `#fbf3ec`                 | main ground                        | ink 14:1                      |
| `paper-2`            | `#f5e9df`                 | the gallery counter ground         |                               |
| `blush`              | `#f2d6cf`                 | Melinda's section, featured review |                               |
| `pist-soft` / `pist` |                           | services, the name story, notes    | ink-soft 6.1:1 on `pist-soft` |
| `rasp`               | `#b8325f`, the logo's paw | buttons                            | white 5.7:1                   |
| `rasp-ink`           | `#a52a55`                 | links                              | 6.2:1 on paper, 5:1 on blush  |

Secondary ink `#6a4d47` is 6.9:1 on paper and 5.5:1 on blush.

### Type

- **Young Serif** for headlines: one weight, soft and round, like old shop signage. It is warm without the Didone fashion look, and it is not on Impeccable's list of over-used faces.
- **Rethink Sans** for text: friendly, open, and readable on phones.
- Both are self-hosted (`@fontsource`) with latin-ext, and their č ć đ š ž glyphs were verified with fontTools. One preload (Young Serif latin).
- The only handwriting on the page is the salon's real script logo: in the header, as the "sticker seal" on the hero photo, and as the signature in the contact section.

### Shape and depth

- 16px radius on photos and panels.
- The arch (`--arch`) is used **only** on the hero window.
- Pills for buttons, tags and notes.
- One shadow (`--shadow`), used on the seal and the name tags.

### Ribbon

A 14px striped seam under the hero: the striped paper of a boutique box. It is the one place stripes appear.

### Buttons

- One primary: the raspberry pill.
- One secondary: the outlined pill.
- One text link, whose underline draws away on hover.

### Motion

- **Hero:** the lines, lead and actions rise in turn, and the window settles in. Once, on load.
- **The dealt moment:** the first time a gallery shelf comes into view, its guests step up onto the counter one by one. It is armed only while the shelf is below the fold, so nothing visible ever disappears.
- Under reduced motion everything is at rest; a QA check confirms this.

## 6. The page (the brief's eight-part journey)

1. **Welcome** (`Hero.astro`):
   - Cherry in an arched window with the logo seal;
   - "Malo njege. / Puno ljubavi.", one sentence and one action (WhatsApp), plus the phone number as a text link;
   - on phones the window shrinks, so the line and the action sit above the fold on a 390×844 screen.
2. **Njega bez žurbe** (`Experience.astro`, new):
   - Benito's paw in Melinda's hand, which is the only photo of her at work;
   - three short points built from her text and the reviews;
   - the **five real reviews**: Mila's featured beside her photo, the rest as a quiet two-column list. `reviewsEnabled` still hides them.
3. **Naši mali gosti** (`Gallery.astro`), the _vitrina_:
   - three shelves of four, with photos of different heights standing on one chocolate counter line;
   - a name tag on each, and Hugo as the large portrait;
   - phones swipe each shelf (scroll-snap);
   - every photo opens the accessible lightbox (keyboard, arrows, Esc, swipe, focus return).
4. **Bok, ja sam Melinda** (`About.astro`):
   - her full four-paragraph story, unchanged;
   - her real portrait (sticky on desktop);
   - her closing line as a quote;
   - both certificates with their details.
5. **Bellissime** (`Bellissime.astro`):
   - Grom, Loki and Mica in her words, stepping down the page at three sizes;
   - the "Zašto Bella" name story folded in on pistachio (`NameStory.astro` was removed).
6. **Usluge** (`Services.astro`): "Mali izbor, napravljen s pažnjom", the four verified services beside Kiki, and the no-prices note.
7. **Kako do termina** (`Booking.astro`, new): three numbered steps, plus WhatsApp and phone buttons.
8. **Javite se Melindi** (`Contact.astro` + `Footer.astro`):
   - the phone number set large, the WhatsApp button, then email, Instagram, Facebook and "Poreč, Istra · Google karte";
   - the script logo signs the page;
   - the footer carries the AURI DIGITAL credit, pending approval.

Two persistent elements sit outside the journey:

- **Header:** chocolate, with the script logo, four links and the phone pill. The phone menu is a full chocolate dialog.
- **Phone action bar:** Nazovi / WhatsApp. It is hidden while the hero action or the contact section is on screen.

**The logo-removal test:**

- Every screen shows real groomed pets, by name, on the salon's grooming table.
- The copy speaks of šišanje, kupanje, nokti, uši and Melinda.
- Without the logo, the page still reads as a small grooming salon, not a bakery or a template.

## 7. Files changed

- **New:** `PRODUCT.md`, `docs/concepts/*`, `src/components/Experience.astro`, `src/components/Booking.astro`.
- **Rewritten:**
  - `src/styles/global.css`;
  - the `Hero`, `Gallery`, `About`, `Bellissime`, `Services`, `Contact`, `Footer` and `Header` components;
  - `src/scripts/site.ts` (the moment);
  - `scripts/make-social.mjs` (OG image, favicon and touch icon in the new identity).
- **Edited:**
  - `src/content/copy.ts`: the new hero, experience and gallery texts;
  - `src/content/photos.ts`: the uncut Cherry as hero, shelf order;
  - `src/layouts/Base.astro`: font preload, theme colour;
  - `src/pages/index.astro`;
  - `src/components/ActionBar.astro`;
  - `tests/qa.mjs`;
  - `package.json`;
  - `.prettierignore`.
- **Removed:**
  - `NameStory.astro` and `Reviews.astro`, both folded into other sections;
  - the cut-out pipeline (`scripts/make-posters.py`, `src/assets/photos/poster/`);
  - the Bodoni Moda and Schibsted Grotesk packages.

## 8. Checks (this branch)

- **`npm run check`:** 0 errors, 0 warnings, and Prettier is clean.
- **`npm run qa`:** 49/49 on the `/BellaGrooming/` build and 49/49 on the root build (`BASE_PATH=/`). The suite covers:
  - axe with 0 violations at 1440 and 390;
  - links, SEO and robots;
  - the menu dialog, lightbox, action bar and skip link;
  - focus-ring contrast at both widths;
  - reduced motion and no-JS;
  - new content checks: the one h1 is "Malo njege. Puno ljubavi.", the hero action opens WhatsApp, 12 name tags, 3 booking steps with WhatsApp and phone, 5 reviews, the full story, the name story, and the shelves stay visible after their moment.
- **Asset references:** 292 local references, 0 missing.
- **Lighthouse** (median of 3, local preview):
  - mobile: performance **98**, a11y 100, best practices 100, SEO 100 (LCP about 2.3 s, 242 KB);
  - desktop: **100/100/100/100** (LCP 0.5 s).
  - The previous design scored 92–93 on mobile.
- **Visual review:**
  - full pages at 390, 768, 1024, 1440 and 1920;
  - the phone menu, the lightbox, and the gallery on a phone.
  - Fixes from that review:
    - larger shelves (three of four);
    - two-column layouts from 760 px, so tablets don't stack;
    - a two-up Bellissime layout on tablets;
    - a smaller hero window on phones, so the CTA is above the fold;
    - "Puno ljubavi." kept on one line;
    - a missing space in the footer.
- **Impeccable's finish reviewer:** not spawned, because subagents run only when you ask. The review was done in-thread against the craft floor and the brief instead.

## 9. Honest limitations

- **Photos:**
  - All 16 dog photos are from the same grooming table and wall.
  - The shelf layout embraces this as "today's guests" rather than hiding it.
  - There is only one photo of Melinda and one of her hands at work. No salon-interior or before/after photos exist, and none were invented.
- **Image quality:** Grom, Loki and Mica are small originals (570–600 px), so they are shown at most about 430 px wide.
- **Logo:** the hero seal uses the logo converted from JPG. A vector original would be sharper.
- **Owner-approved copy:** the hero lead, the "Njega bez žurbe" points, the gallery and services headings, and the contact lead are texts written for the site. They need her approval (`docs/OWNER-CHECKLIST.md`, item 16).

## 10. Owner approvals still open

These are unchanged from before; see `docs/OWNER-CHECKLIST.md`:

- consent for the photos and names;
- her portrait and her pets;
- the reviews' source and consent;
- the written texts (updated for this design);
- the AURI credit;
- address, hours and the service list.

Item 15 now asks only whether Cherry may lead the page: the hero uses her original photo, not a cut-out.

## 11. Next steps

1. **You:** review the branch locally (`npm ci && npm run build && npm run preview`) or from the boards in `docs/concepts/`.
2. **If approved, redeploy by hand:** Actions → Deploy to GitHub Pages → Run workflow, on `claude/tender-ride-8vjyts`. Nothing deploys automatically from this branch. The workflow runs on pushes to `main`, which is untouched, and the `github-pages` environment only accepts the default branch.
3. **Owner:** send Melinda the checklist; apply each "no" with the switch named in its table row.
