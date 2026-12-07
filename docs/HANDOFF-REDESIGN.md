# Bella — redesign handoff ("Slastičarnica")

**Status:** pre-launch preparation done on `claude/tender-ride-8vjyts`; **ready for final approval, not deployed** (see section 12). Launch still waits on Melinda's written confirmations. The live site (https://rjovicic.github.io/BellaGrooming/) still shows the earlier "Fashion Editorial" design (`5153f0b`). That design was not approved, and this branch replaces it.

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
- **21st.dev:** **not used.** The connected credential is valid but is injected in the wrong header for catalog search (diagnosis in section 12.3), so no components were inspected. The patterns below (shelf gallery, lightbox, phone action bar) are hand-built in Astro and vanilla Motion, with no React added.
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
- **Impeccable critique:** run in full during pre-launch preparation, with two isolated sub-agents (section 12.2).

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
2. **If approved, redeploy by hand:** Actions → Deploy to GitHub Pages → Run workflow, on `claude/tender-ride-8vjyts`. Nothing deploys automatically from this branch. The exact procedure is in section 12.4.
3. **Owner:** send Melinda the checklist; apply each "no" with the switch named in its table row.

## 12. Pre-launch preparation (7 Dec 2026)

The Slastičarnica direction stays. This pass made it reliable and documented. It did not redesign anything.

### 12.1 Final design decisions (unchanged by this pass)

- **Page order:** the brief's eight-part journey.
  - Hero → "Njega bez žurbe" with reviews → gallery → Melinda → Bellissime → services → "Kako do termina" → contact.
- **Palette:** a chocolate hero and contact; paper, paper-2, blush and pistachio grounds in between; raspberry is the only action colour.
- **Type and shape:** Young Serif and Rethink Sans; the arched "shop window"; the logo as a sticker seal; the ribbon seam.
- **Gallery:** three shelves of four.
  - From 760 px they stand on one counter line.
  - On phones each shelf scrolls sideways.

### 12.2 Impeccable

**Doctor**

- **Before:** one finding, `hook-not-installed`.
- **Fix:** `impeccable hooks on`.
  - It wired the design hook into Claude Code and wrote `.impeccable/config.json`, which is committed.
  - Per-machine files are gitignored and excluded from Prettier: `.impeccable/config.local.json`, `hook.cache.json`, `live/` and `.claude/settings.local.json`.
- **After:** "No drift found."
- **Limitation:** the hook wiring lives in this container's user settings. On another machine, run `impeccable hooks on` once.

**Critique workflow (`reference/critique.md`)**

Both assessments ran as isolated sub-agents. No degraded banner was needed.

**Assessment B (detector).**

- The source scan of 15 files found 0 findings. That doesn't mean clean, because the scan doesn't judge layout.
- The URL scan and the browser overlay agreed:
  - `tight-leading` on Melinda's closing quote at 390 px. This was fixed (1.28 → 1.3).
  - `cream-palette` on the paper ground. This was kept on purpose.
  - `repeating-stripes-gradient`, the ribbon. This was kept on purpose.
- Both kept items come from the packaging concept and are the approved design. They are not reflex defaults, so they were not changed to satisfy a score.

**Assessment A (design review).**

- **Verdict:** specific. The design could not be lifted onto another salon unchanged.
- **Nielsen scores:** 3, 3, 4, 2, 3, 3, 3, 3, n/a and 2.

**Fixed in this pass** (findings from both assessments and from the audit):

| Finding                                                                                                      | Fix                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| The phone action bar showed through the lightbox backdrop, behind the prev/next buttons.                     | It slides away while any dialog is open.                                                                                      |
| At 360–414 px the third shelf showed no peek of its next photo, so nothing suggested more photos were there. | Phone shelf widths now follow the viewport, and every shelf shows a 22–133 px sliver. The swipe hint moved above the shelves. |
| Mixed informal and formal address (F4).                                                                      | "Nazovite" and "Dogovorite termin na WhatsAppu" everywhere.                                                                   |
| The WhatsApp prefill had "Želio/željela" (F8).                                                               | It now reads "Pozdrav Melinda! Molim termin za njegu ljubimca." It is gender-neutral and still needs owner approval.          |
| Screen readers heard nothing when the photo changed, and gallery button names repeated themselves (F9).      | The lightbox caption is `aria-live="polite"`. Each photo button has one name: the alt text plus "povećaj fotografiju".        |
| The reviews block was a `div` with `aria-labelledby` but no role.                                            | It is now a labelled `section`.                                                                                               |
| The About heading was hard-coded while `copy.ts` held a different, unused title (F14).                       | It renders from `copy.ts`.                                                                                                    |

**Kept on purpose, and why**

- **F1:** reorder the page so Melinda and the gallery come first.
- **F2:** merge booking into contact.
- **F5:** shrink Bellissime on phones.
- The page order and sections are the journey the brief prescribed and the approved design. They are worth revisiting only after real visitor feedback.
- **F3:** a two-up wrapping gallery on phones. The sideways shelves are part of the approved counter idea, and the peek and hint fix makes them discoverable.
- **Smaller suggestions, not genuine defects:**
  - F6: digits on the call button;
  - F7: Hugo and Cherry are both red poodles;
  - F10: review-caption wording;
  - F11: the price note looks like a pill;
  - F12: certificate thumbnails can't be enlarged;
  - F13: footer padding.

  Each can be done in under an hour if wanted.

- **Open owner questions the critique raised.** These are not invented on the page:
  - what a first visit is like;
  - whether the owner can stay;
  - opening hours;
  - the street address.
- Questions skipped: you asked for no unnecessary questions.

### 12.3 21st.dev

**Status: blocked by a configuration problem you need to fix. The code needs no change.**

- **The credential is valid.** `GET https://21st.dev/api/v1/component-workspaces` returns **200** with the injected credential.
- **Catalog search reads a different header.**
  - The environment's network secret for `21st.dev` is injected as `Authorization: Bearer …`.
  - Catalog search (`POST /api/search-mcp`, used by `21st search` and the `21st-cli-use` skill) reads only `x-api-key`.
  - It answers **401 "API key is required"**.
  - With a placeholder key, the CLI reports "Not logged in" or "search failed (HTTP 401)".
- **Fix (yours, in environment settings):** add a network secret for host `21st.dev` with header **`x-api-key`**.
  - Its value is your `21st_sk_…` key from 21st.dev/settings/api-keys.
  - Keep the existing `Authorization` secret too.
  - Never paste the key into chat or into the repo.
- **What it would be used for:** 21st components are React. The site stays Astro with no React. Nothing is needed from the library for launch. At most, patterns could be compared against the hand-built lightbox and shelf scroller.

### 12.4 GitHub Pages deployment

**Evidence from the GitHub API:**

- The default branch is `claude/tender-ride-8vjyts`.
- Neither `main` nor this branch has branch protection.
- **Pages settings and the `github-pages` environment settings could not be read.** The session's proxy refuses those API paths with 403.
- **Deploy run history:**
  - 3 Dec, `push` on `main` @ `5153f0b`: **failure**. The deploy job was rejected with: _Branch "main" is not allowed to deploy to github-pages due to environment protection rules._
  - 3 Dec, `workflow_dispatch` on `claude/tender-ride-8vjyts` @ `5153f0b`: **success**, deployed to https://rjovicic.github.io/BellaGrooming/.

**Conclusion (verified, not assumed):**

- The `github-pages` environment accepts deployments from `claude/tender-ride-8vjyts`, which is the default branch. It rejects `main`.
- So `workflow_dispatch` from this branch works.
- A push to `main` triggers the workflow but always fails at the deploy job, until `github-pages` → Deployment branches allows `main`.
- Nothing deploys automatically from this branch, because the workflow's `push` trigger is `main` only.

**Safest launch procedure** (not executed):

1. Confirm every row in `docs/OWNER-CHECKLIST.md` that is a deploy blocker has Melinda's written OK, or apply the "if she says no" switch for that row.
2. Note the commit to ship (`git log -1 origin/claude/tender-ride-8vjyts`). Check that CI is green on exactly that SHA.
3. Note the rollback point. The live site is `5153f0b`; tag it if you like: `git tag live-2026-12-03 5153f0b`.
4. Run Actions → **Deploy to GitHub Pages** → Run workflow, with **Use workflow from: `claude/tender-ride-8vjyts`**. From a terminal: `gh api -X POST repos/rJovicic/BellaGrooming/actions/workflows/deploy.yml/dispatches -f ref=claude/tender-ride-8vjyts`.
5. Watch both jobs go green, then open https://rjovicic.github.io/BellaGrooming/. Hard-refresh, because Pages caches for about 10 minutes.
6. Smoke test on a phone:
   - the hero, the shelves and the lightbox;
   - the WhatsApp and call buttons;
   - the link preview (OG image) in WhatsApp.
7. **Rollback:** a workflow dispatch builds the branch tip, so to roll back, push a revert commit to the branch and dispatch again.
   - The other option is to dispatch from a branch created at `5153f0b`. That branch must first be allowed in the environment's deployment branches.

**Optional later step:** make `main` the production branch. Allow it in `github-pages` and fast-forward it to the approved commit. Until then, never push to `main`, because its deploy run always fails.

### 12.5 QA and Lighthouse (after the fixes)

- `npm run check`: 0 errors, 0 warnings; Prettier clean.
- `npm run qa`: **49/49** on the `/BellaGrooming/` build and **49/49** on the root build. It covers:
  - axe at 1440 and 390;
  - links and SEO;
  - the menu, lightbox, action bar, skip link and focus rings;
  - reduced motion and no-JS.
- Asset references: 293 local, 0 missing.
- **Lighthouse** (local preview, 3 runs each):

  |                   | Performance | A11y | Best practices | SEO | LCP   | Weight |
  | ----------------- | ----------- | ---- | -------------- | --- | ----- | ------ |
  | Mobile, median    | 99          | 100  | 100            | 100 | 2.1 s | 242 KB |
  | Desktop, all runs | 100         | 100  | 100            | 100 | 0.5 s | 347 KB |

- **Manual audit at 360, 390, 414, 768, 1440 and 1920:**
  - colour rhythm; Croatian diacritics in Young Serif at every size; Cherry's crop;
  - shelf peek; the menu and lightbox;
  - the `tel:`, `wa.me`, `mailto:`, Instagram and Facebook links;
  - title, description, canonical, OG image, JSON-LD and `lang="hr"`.
  - No further defects were found.

### 12.6 Remaining owner approvals

**None is confirmed.** Every row in `docs/OWNER-CHECKLIST.md` is marked _Unconfirmed_.

Deploy blockers:

- consent for the photos and names (16 dogs);
- her portrait, name and certificates;
- Grom, Loki and Mica;
- the reviews' source and the authors' consent;
- the AURI credit;
- all written copy, including the new button wording and the WhatsApp prefill.

### 12.7 Branch and commit

- **Branch:** `claude/tender-ride-8vjyts`. Nothing merged, no PR, `main` untouched at `5153f0b`.
- **Code:** the last code commit of this pass is the one titled "Pre-launch: critique fixes…". This documentation is committed on top of it. Verify the exact SHA with `git log -2 --oneline origin/claude/tender-ride-8vjyts`.

### 12.8 Exact steps before launch

1. **You:** add the `x-api-key` secret for 21st.dev, only if you want 21st later. It is not needed for launch.
2. **You:** send Melinda the Croatian letter in `docs/OWNER-CHECKLIST.md`. Record each answer and where it is kept.
3. **Apply her answers:** use each row's switch, or replace the text. Then run `npm run check && npm run build && npm run qa`.
4. **You:** review the final page on a real phone (`npm run preview -- --host`).
5. **You:** approve the deploy explicitly, then follow 12.4.

### 12.9 Owner approval stage

- **The site is frozen** at `d6f5cea`. No design, copy or code changes until Melinda answers.
- **The message to send her** (friendly, numbered so she can answer item by item) and the **internal tracking tables** are in `docs/OWNER-APPROVAL.md`.
- **Every status stays _Unconfirmed_** until she answers explicitly.
- **Launch-blocking:** items 1–5 (photos and names, her portrait and pets, reviews, the AURI credit, all copy).
- **Not blocking:**
  - the two questions only she can answer (the first visit, and whether owners can stay);
  - the business details (address, hours, limits).

## 13. Real-content release (7 Dec 2026)

**Approval:** the project owner confirmed on 7 Dec 2026 that Melinda approved the photos and their content for the site. That is recorded as _Approved\*_ in `docs/OWNER-APPROVAL.md` and `docs/OWNER-CHECKLIST.md`, with the source noted.

**What changed**

1. **`d33da81`** reverts the temporary preview redaction (`769b811`). That brings back:
   - the real dog photos and names, Melinda's portrait, name, story and certificates;
   - Grom, Loki and Mica, and the name story "Gdje su moje ljepote!?";
   - the 5 reviews and the AURI DIGITAL credit;
   - JSON-LD `founder`, indexing (`robots: Allow`, no `noindex`), and no preview banner.

   The redacted preview stays in history at `7ac459c`. See `docs/PREVIEW-NOTES.md` for how to restore it.

2. **New photo masters.** The owner's iCloud archive (235 originals) was fully inventoried in `docs/PHOTO-INVENTORY.md`.
   - All 16 named dogs were matched image-to-image against their original camera files, so the names are reliable.
   - They are re-cropped by `scripts/prepare-photos.py --originals`: 3:4, whole dog, crop and re-encode only, no retouching, no EXIF.
   - This replaces the old Instagram exports, which needed watermark inpainting and had the name tab cut off.
   - Gallery focus points are retuned in `Gallery.astro`, and the OG image is regenerated from the new Cherry master.
3. **Not in the archive:** Grom, Loki, Mica, the certificates and Melinda's certificate portrait. They keep their earlier owner-supplied files.
4. **Unnamed photos:** 204 client photos have no confirmed name, so they are flagged for manual naming by P-number. They are not shown, because every gallery tile carries a name.

**Checks on this build**

| Check                                                 | Result                                                     |
| ----------------------------------------------------- | ---------------------------------------------------------- |
| `npm run check`                                       | 0 errors, 0 warnings; Prettier clean                       |
| `npm run build && npm run qa`                         | 49/49                                                      |
| `BASE_PATH=/ npm run build && BASE_PATH=/ npm run qa` | 49/49                                                      |
| Local references                                      | 291 per build, 0 missing                                   |
| Lighthouse mobile (3 runs)                            | 98–99 / 100 / 100 / 100                                    |
| Lighthouse desktop (3 runs)                           | 100 / 100 / 100 / 100                                      |
| Page weight                                           | about 254 KB mobile, about 372 KB desktop                  |
| Interactions                                          | menu, gallery shelves, lightbox (1/12…), action bar        |
| Visual check                                          | full-page screenshots at 360, 390, 414, 768, 1024 and 1440 |

**Deployed (7 Dec 2026):** commit `19d51ac`, Actions run [`47901036412`](https://github.com/rJovicic/BellaGrooming/actions/runs/47901036412) (workflow_dispatch from `claude/tender-ride-8vjyts`, success). The live check at https://rjovicic.github.io/BellaGrooming/ shows the real content, `robots.txt` set to `Allow: /`, no `noindex` or preview banner, every asset returning 200, and 0 broken images at 390 and 1440.

To redeploy later, run `gh api -X POST repos/rJovicic/BellaGrooming/actions/workflows/deploy.yml/dispatches -f ref=claude/tender-ride-8vjyts`, or use Actions → Deploy to GitHub Pages → Run workflow on that branch.
