# P1 visual review of the deployed build

Reviewed: the live preview at https://rjovicic.github.io/BellaGrooming/, serving commit `97e9bae` (docs `dcf804d`), on 8 Dec 2026.
Scope: report only. No site file, branch, setting or deploy was touched, and nothing from P2 or P3 was started.

## How this was reviewed, and what it cannot show

Everything below is based on frames I actually looked at, taken from videos of the live site recorded in headless Chromium at 390 × 844 and 1440 × 900.

- Reveals were recorded in two ways. A fast fling put each section in view in 0.7 s. A slow scroll took 2.6 s for the same distance, which is closer to a person reading.
- Frames were extracted at 6–12 fps from 25 fps video and assembled into contact sheets. Thin lines were checked on a 2× enlargement of a frame.
- The contact sheets are in the session scratchpad, outside the repository, and are not committed. Their names are given in each finding.

**Limits, stated plainly:**

- This is not Safari, and not an iPhone. iOS compositing, `clip-path` behaviour and finger-scroll feel are untested. The viewer swipe was driven with synthetic pointer events, not a finger.
- The capture network is fast, so image-loading artefacts on a real phone may look different from what I saw.
- 390 px was captured at device pixel ratio 1. One-pixel lines look thinner here than on a Retina screen, so line visibility is likely understated for an iPhone. I could not measure how much.
- Not inspected frame by frame, even though captured: the desktop About, Bellissime, Booking and Contact sheets; mobile Reviews, Services, Booking and Contact under slow scroll; the desktop viewer; the second and third family cards (only the first was in the frame).
- Nothing here is a Lighthouse or timing claim. Those numbers were reported earlier and measure speed, not visual impression.

## Per-requirement assessment

| P1 item                                   | Implemented? | Visible in a real browser?                       | Looks as intended? | Verdict                                                                                                     |
| ----------------------------------------- | ------------ | ------------------------------------------------ | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| Hero entrance                             | Yes          | Barely                                           | No                 | Mobile reads as loading, not an entrance. Desktop is a small photo shift plus a fade.                       |
| Headings rise from line                   | Yes          | Only as "text appeared"                          | Not convincingly   | The mask is there. The rise is too short and starts too low in the viewport to read as a line rising.       |
| Photos uncovered upward                   | Yes          | Yes, clearly                                     | Yes                | The best-looking part of P1. Seen on Experience, About and the services photo.                              |
| Cards set down in turn                    | Yes          | Not as a sequence                                | No                 | Reads as a fade-up. On a phone the stagger is spent before the lower cards are on screen.                   |
| Lines drawn                               | Yes          | Only when enlarged                               | No                 | A faint hairline drawing at the same moment the text rises. A viewer will not notice it.                    |
| Gallery viewer                            | Yes          | Yes                                              | Yes                | Tile-to-photo flight, finger-following swipe and animated close all look good.                              |
| Gallery shelves arriving                  | Yes          | Yes                                              | Adequate           | The shelves rise about 28 px and fade. Visible, but the same one move as everything else.                   |
| Menu                                      | Yes          | Link rise yes; the opening circle on the hero no | Partly             | The circle is chocolate on a chocolate hero, so the opening is invisible exactly where most people open it. |
| Hover gating, reduced motion, scroll lock | Yes          | Not a visual item                                | n/a                | Not assessed visually.                                                                                      |

## Findings by category

### (a) Implemented well

| What                                     | Evidence                                                                                                                                                                                                                                                          |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Photo uncovered bottom-up                | `m-slow-experience-2.4.png`, `m-slow-points-2.4.png`, `m-slow-about-2.4.png`, `d-s-experience-2.2.png`, `d-s-services-2.2.png`. The photo opens upward over roughly 0.5–0.9 s, with a slight settle, on both widths. Clearly visible and elegant.                 |
| Gallery viewer open, swipe, close        | `m-viewer-1.5.png`. At 3.9→4.1 s the tapped tile grows into the viewer. From 5.3 s the neighbouring photo follows the finger and settles on Santos. At 8.5–9.1 s the photo flies back to its tile as the backdrop fades. A real interaction, not just a lightbox. |
| Menu links rising out of their own lines | `m-menu-1.0.png`, frames 2.00–2.17 s. Each link rises from its own baseline, in turn.                                                                                                                                                                             |
| Nothing hidden that should be visible    | The hero photo is never hidden, and nothing below the fold flashes before it is armed.                                                                                                                                                                            |

### (b) Implemented but visually insufficient

| #   | Problem                                       | What the frames show                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Correction                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B1  | Hero reads as loading (mobile)                | `m-hero-0.2.png`, `m-hero-1.4.png`: blank, then an empty arch, then the text fades up, then the photo and logo arrive. No single gesture.                                                                                                                                                                                                                                                                                                                             | Make the arch the gesture. The arch opens `clip-path: inset(18% 0 0 0 round …)` → `inset(0 round …)` over 900 ms, `cubic-bezier(0.16, 1, 0.3, 1)`, with the photo scaling 1.06 → 1 over 1400 ms. Headline rises per line, 800 ms, 90 ms apart, starting 150 ms in. Lead and button follow at 450 ms, 14 px / 600 ms. The seal arrives last, at 700 ms. The photo must paint on the first frame at a partial inset so LCP does not regress. The audit placed this (S1) in P2. |
| B2  | Hero entrance on desktop                      | `d-hero-0.3.png`: a 20 px photo shift plus a fade of the lead and button. The headline is simply there.                                                                                                                                                                                                                                                                                                                                                               | Same as B1. On desktop add a 1.5% horizontal offset on the photo so it settles toward the text over 1400 ms.                                                                                                                                                                                                                                                                                                                                                                 |
| B3  | Headings do not read as rising from a line    | `m-slow-experience-2.4.png`, `m-slow-points-2.4.png`, `d-s-experience-2.2.png`. The heading is already mostly in place when the eye reaches it; the 800 ms mask rise plays largely while it is still scrolling in.                                                                                                                                                                                                                                                    | Trigger when the heading is 22% above the viewport bottom, not 10% (`rootMargin: "0px 0px -22% 0px"`). Mask each line separately, 110 ms apart, 1000 ms, `cubic-bezier(0.16, 1, 0.3, 1)`, starting from `translateY(110%)`. For a two-line heading this gives about a 0.3 s cascade, which can be seen.                                                                                                                                                                      |
| B4  | The action bar eats the trigger zone (mobile) | The sticky Nazovite/WhatsApp bar covers the lowest ~76 px (9%) of the screen, which is about where `-10%` fires. Reveals start while their element is under the bar. Visible in every `m-slow-*` sheet.                                                                                                                                                                                                                                                               | On mobile set the bottom margin to `-(bar height + 12%)`, read once from the bar's measured height. Reveals then begin in the visible zone. This single change makes B3, B5 and B6 more legible.                                                                                                                                                                                                                                                                             |
| B5  | Cards read as a late fade-up, not a set-down  | `m-s-family-2.4.png`: the first Bellissime card fades from pale to full and rises ~28 px in about 0.5 s. Cards below it are not on screen yet. `m-slow-reviews` and `m-s-reviews-2.6.png`: the featured review fades in a pink-to-pink transition under the bar. By code, `reveal.ts` observes the list as one host, so every child starts when the first reaches the trigger line. On a phone the stagger delay for card 3 or 4 has already passed before it enters. | Observe each child on its own. Set each card down over 900 ms at `cubic-bezier(0.16, 1, 0.3, 1)` from `translateY(28px)` with no opacity change until the last third (opacity 0 → 1 over the first 400 ms only). Stagger 90 ms only among items that enter in the same batch. On desktop keep the current grouped stagger. I did not see the later family cards, so this is based on the first card and on reading the code.                                                 |
| B6  | Rules are hardly seen                         | `zoom-points.png` (2× enlargement): the rule does draw, left to right, but it is a ~0.16-alpha 1 px hairline and the text rises at the same moment, so the eye goes to the text. At 1× in `m-slow-points-2.4.png` it is nearly invisible.                                                                                                                                                                                                                             | Draw first, then text. Rule 900 ms `cubic-bezier(0.76, 0, 0.24, 1)`; text set down starts at +300 ms (now +160 ms). Raise the rule's alpha 0.16 → 0.30. Keep it 1 px. I could not test the effect at device pixel ratio 2.                                                                                                                                                                                                                                                   |
| B7  | Menu opening is invisible on the hero         | `m-menu-1.0.png`, frames 1.92 s and 3.42–3.50 s: the circle shows only as a wedge cutting the photo, because the menu and the hero ground are the same chocolate. Between the 1.92 s and 2.00 s frames the circle goes from small to nearly full, i.e. the ease-in-out puts most of the growth into well under 200 ms.                                                                                                                                                | Give the menu a ground one step darker than the hero (about 82% of the chocolate mixed with black) so the circle edge reads on the hero. Lengthen the opening to 560 ms and start link rises at +220 ms. This is a small colour change, not a layout change; say so and I will not do it without approval.                                                                                                                                                                   |
| B8  | Menu layout wastes the screen                 | `m-menu-1.0.png`, 2.25 s onward: four links in the top third, about 45% of the screen empty above the contact block.                                                                                                                                                                                                                                                                                                                                                  | Optional, and a design change: larger links (about +25%) and 14 px more spacing. Not recommended without approval.                                                                                                                                                                                                                                                                                                                                                           |
| B9  | One motion for everything                     | Experience, Reviews, About, Bellissime, Services all reveal with the same short rise. Only the photo unwrap differs.                                                                                                                                                                                                                                                                                                                                                  | Not an error in P1 as scoped. This is exactly what P2 and P3 were to address (hero arch, quote stroke, overlaps).                                                                                                                                                                                                                                                                                                                                                            |

### (c) Not implemented or not working

I found nothing in P1 that was missing or broken. Specifically:

- Every P1 verb plays: photo unwrap, heading mask, card set-down, rule draw, viewer, menu.
- The menu closes with an animated exit.
- No frame showed content stuck hidden or a layout jump.

I did not check keyboard or screen-reader behaviour in this review. The earlier QA covered it, and the results are not repeated here.

Two things were not verified visually and are not claimed:

- **Desktop viewer:** not inspected.
- **Menu close on a light section:** not inspected, only from the hero.

## Honest verdict

P1 passed its tests, and the infrastructure is sound. It did not deliver the impression that was agreed.

- **Where it succeeded:** the photo unwrap and the gallery viewer look as intended. They are the parts where the motion is large and easy to read.
- **Where it did not:** the hero entrance, heading rise, card set-down and line drawing. Those are the four things most expected to produce the "counter" feeling. All four run, but each is too short, too faint or fires too low in the viewport to be seen as a gesture.
- **Why the tests missed it:** the QA and Lighthouse numbers measure that the code works and loads quickly. They cannot say whether the motion is noticeable. My earlier report leaned on those numbers and did not include this visual check, which it should have.
- **Partly a scope matter:** the audit assigned the full hero arch entrance and the quote stroke to P2. The P1 hero change was deliberately small. The user did not agree that the hero would stay small, so this is a gap against the expectation either way.

## Suggested order, if corrections are approved

1. **B4 and B3:** trigger zone above the action bar, and per-line heading mask. Small and low-risk, and it improves how everything else reads.
2. **B5 and B6:** per-item observation for cards, and draw-then-text for rules.
3. **B7:** menu ground colour, after approval.
4. **B1 and B2:** the hero entrance. This is the larger piece; it needs an LCP check on a throttled mobile profile before it is kept.

After each, record the same slow-scroll videos and look at the frames again before calling it done.

---

# P1.1: three targeted corrections (8 Dec 2026)

Approved scope: B3/B4 (trigger zone and heading rise) and B5 (cards) only. Not touched: hero entrance, photo unwrap, rules, viewer, menu (links and circle), layout, photos, text, colours, type. Nothing from P2 or P3.

## What changed

| Where                                 | Before (P1)                                                                                                                                            | After (P1.1)                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/scripts/reveal.ts`, trigger zone | One observer, `rootMargin` bottom `-10%` (about the top edge of the action bar), the same on every screen.                                             | The zone ends where the action bar starts, measured from the bar (0 high on a desktop, so the safe-area inset of a real iPhone counts too). Items start once ~48 px (`max(48px, 6vh)`) of them are above the bar. Without a bar (desktop) the zone is the old `10%`. Observers are rebuilt, watching only what is still pending, if the zone changes (rotation, resize).           |
| `reveal.ts` + `global.css`, headings  | The whole heading was one block rising 125% over 800 ms; it started as the heading peeked in and was finished before it was fully on screen.           | Every word sits in its own clip and rises from below it, line by line: 120% → 0, **900 ms**, `cubic-bezier(0.22, 1, 0.36, 1)`, **110 ms** between lines (lines are worked out from where the words sit at that moment, so any width works). It starts when the **whole heading** is inside the zone. The original nodes are put back after it settles; real text stays in the DOM. |
| `reveal.ts`, cards                    | The list was observed as one host; every card's stagger (`i × step`) started when the first card crossed the line, so lower cards finished off-screen. | Each child of a vertical list is its own target on **one shared observer**. Items that arrive together are staggered (`i × step`, capped at 4 steps); an item that arrives alone has no delay. Lists: Bellissime pets, review quotes, certificates, booking steps. The featured review stays a single item.                                                                        |
| `src/components/Gallery.astro`        | Shelves were a `set` list like the others.                                                                                                             | One markup attribute, `data-reveal-group`, on the three shelves. They scroll sideways, so per-child targets left the tiles outside the screen hidden (found by QA while building this). A shelf still arrives as one group, as before.                                                                                                                                             |
| `tests/qa.mjs`                        | 80 checks.                                                                                                                                             | 89 checks: card and heading triggers against the bar at 360, 390 and 414 px, word-split headings keep their box and the page height (390 and 1440 px, with and without script), nothing left hidden or wrapped after a resize and an anchor jump. One existing check now looks at the word clip instead of the heading's first child.                                              |

Unchanged on purpose: `draw` (rules) and `unwrap` (photos) keep their motion and their host-level triggering; they only gain the new zone. The card opacity leg stays at 600 ms (see below).

## What the new frames show

Method: the same constant-speed reader scroll (260 px/s at 390 px, 380 px/s at 1440 px) through the section, recorded on the live P1 build ("before") and on the local P1.1 build ("after"), as video at 25 fps, sheets at 4–10 fps. Same headless Chromium, same limits as above.

| Check                                       | Before                                                                                                                               | After                                                                                                                                                                                                                                             |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Heading "Upoznajte moje Bellissime", 390 px | Arrives complete at the bottom edge, the first line already half behind the bar (t=5.10 s). The rise is spent before it can be seen. | At 4.50 s the top of line 1 appears above the bar; at 4.60 s line 1 is half out and line 2 is still hidden; at 4.70 s line 2 is cut by its own clip while line 1 is nearly in place. The two lines rise one after the other from their own lines. |
| Same heading, 1440 px                       | Complete at the first frame in which it is seen (4.30 s).                                                                            | 4.30 s: only the tops of line 1 show; 4.40 s: line 1 up, line 2 showing its top; 4.50 s: line 2 half out. Visible as a deliberate two-line rise.                                                                                                  |
| Bellissime, second card (Loki), 390 px      | Already fully opaque when it enters the screen (8.9 s): its animation ran while it was behind the action bar.                        | 7.5 s: the card's photo enters pale just above the bar; 7.7–8.0 s: solid, still rising. It is set down in view.                                                                                                                                   |
| Reviews, second quote, 390 px               | Already solid when it enters (8.0–8.25 s).                                                                                           | Pale at the bottom at 8.0 s, then solid: it arrives on screen.                                                                                                                                                                                    |
| Bellissime, three pets in a row, 1440 px    | Grom, Loki and Mica all solid together at 5.28 s.                                                                                    | At 5.28 s Mica is still pale while Grom and Loki are in: a real stagger between the cards that arrive together.                                                                                                                                   |
| Desktop layout, cards, headings in place    | -                                                                                                                                    | Identical to before once settled (compared side by side, Bellissime).                                                                                                                                                                             |

Files (session scratchpad, not in the repo): `rev2/zoom-heading-m.png`, `rev2/zoom-d-heading-before.png` / `-after.png`, `rev2/zoom-card2.png`, `rev2/cmp-m-read-bellissime-*.png`, `rev2/cmp-m-read-reviews-*.png`, `rev2/cmp-d-read-bellissime-*.png`; videos in `rev2/before/` and `rev2/after/`.

## Checks

- `npm run check`: 0 errors, 0 warnings, Prettier clean.
- `npm run build` and `npm run qa`: 89/89 on the standard base path and 89/89 with `BASE_PATH=/`.
- Includes: reduced motion (everything armed shows at rest; live switch), no-JS (nothing hidden), layout shift 0, no markers or word wrappers left after a read-through, resize and jump.
- Built script: 14.4 KB raw / 5.2 KB gzip (P1: 12.2 / 4.4). Lighthouse was **not** re-run for P1.1.

## Remaining problems and limits

- **Cards still arrive with a short fade.** The new frames show the arrival in view, but the pale-to-solid step is still there (opacity 0 → 1 over 600 ms next to a 20–28 px rise). I left the opacity leg alone because the brief limited this pass to timing and triggers. Shortening it to ~400 ms is the next small tuning, if wanted.
- **Items start about 48 px above the bar.** On a real iPhone the bar is taller (safe area), so they start higher; not tested.
- **Not inspected frame by frame** even though recorded: Experience, About and Booking under the reader scroll (390 and 1440 px), desktop Reviews, and the certificate and booking-step lists. They use the same code paths as the sections that were inspected, and the QA checks cover their triggers, but I have not looked at their frames.
- Everything from the earlier limits still applies: headless Chromium, not Safari or an iPhone; a fast network; 25 fps video; 390 px at device pixel ratio 1.
- Open from the first review and deliberately not touched: the hero entrance (B1, B2, P2), the faint rules (B6, wait for a real iPhone), the menu circle on the hero (B7, needs approval), the empty space in the menu (B8).

---

# P1.1 final pass (8 Dec 2026)

Scope: one change to the card entrance, then a visual check of every section at 390 and 1440 px. Hero, gallery (including the shelves' own motion), menu circle, rules, text, colours and layout were not touched. Nothing from P2 or P3.

## What was changed

Only the `set` verb in `src/styles/global.css`, plus one constant in `reveal.ts` (`LONGEST.set` 800 → 700, used for the clean-up timer).

| Card entrance   | P1.1 (`15775c5`)                                   | Now                                                             |
| --------------- | -------------------------------------------------- | --------------------------------------------------------------- |
| Opacity         | 600 ms, `ease`                                     | **400 ms**, `cubic-bezier(0.3, 0, 0.3, 1)`                      |
| Move            | 800 ms, `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) | **640 ms**, `cubic-bezier(0.25, 0.85, 0.3, 1)`, no overshoot    |
| Rise            | 20 px (Bellissime 28 px)                           | **36 px** (Bellissime **44 px**)                                |
| Scale           | none                                               | none (tried 0.985 and 0.98; see below)                          |
| Gallery shelves | 600 ms / 800 ms, 28 px                             | unchanged (`.shelf` keeps its own values; a QA check pins them) |

Per-item triggers and the stagger logic are as in P1.1. No library.

**Scale: tried, not kept.** I recorded a variant with a 0.985 and then a 0.98 start scale. In the frames (mobile Bellissime, 10 fps) it made no visible difference to how the card arrives, and on the large photo cards it only narrows the picture slightly while pale. Since it does not visibly improve the result, it is out.

**Measured curve (one card, 390 px, Chromium, sampled every frame after an instant scroll):** opacity 0.3 at 300 ms, 0.76 at 400 ms, 0.95 at 500 ms, 1 at 600 ms of the sample; offset 17.6 px at 300 ms, 7.1 px at 400 ms, 2.7 px at 500 ms, 0.9 px at 600 ms. So the card is essentially solid while still ~3 px from its place. (The sample includes a delay of roughly 250 ms between the scroll jump and the start of the transition; I did not investigate it, and did not measure the previous build the same way.)

## Before and after (the card itself)

`rev2/band-base-bell.png` (P1.1) against `rev2/band-final-bell.png` (now): the second Bellissime card (Loki), mobile, constant reader scroll, 10 fps.

- P1.1: the photo is pale in one frame (7.5 s) and nearly solid in the next (7.6 s).
- Now: pale at 7.6 s, mostly solid at 7.7 s, solid at 7.8 s, and it travels further. The photo is visibly moving for about one extra frame.

**This is a modest change, and I would not call it dramatic.** It reads as a slightly longer, slightly deeper lowering, not a new gesture.

## What was inspected (final build, real frames)

Method: constant-speed reader scroll (260 px/s at 390 px, 380 px/s at 1440 px), video at 25 fps, contact sheets at 3 fps. Videos and sheets are review material in the session scratchpad (`rev2/`), not in the repository. Desktop sheets at 3 fps show states and continuity but not the detail of a 600 ms motion; fine-grained desktop motion was checked for Bellissime only.

| Section                                | 390 px (sheet and video viewed)                                                         | 1440 px (sheet viewed at 3 fps)                                                                             |
| -------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Experience (heading, featured, quotes) | Heading rises by line, featured card and quotes arrive in view. Content always present. | Same at state level. Fine motion not examined.                                                              |
| About                                  | Heading, portrait and certificates arrive in view. Content always present.              | Same at state level.                                                                                        |
| Bellissime                             | Pets arrive one at a time (checked at 10 fps), heading rises by line.                   | Staggered row, checked at finer frame rate in the earlier pass.                                             |
| Reviews                                | Featured card, then each quote on entry. Content always present.                        | Same at state level.                                                                                        |
| Services                               | Content always present.                                                                 | Same at state level.                                                                                        |
| Certificates                           | Arrive in view.                                                                         | Same at state level.                                                                                        |
| Booking                                | Steps arrive in view.                                                                   | Same at state level.                                                                                        |
| Gallery shelves                        | Each shelf arrives as one group, no tile left hidden.                                   | Same at state level.                                                                                        |
| Contact                                | Heading and footer present.                                                             | Heading, phone, buttons, links, logo mark and footer present as the section enters; no empty areas (3 fps). |

Special checks:

- **Whole page, slow scroll (390 px):** sampled at 1 fps, continuous; no blank band or missing block.
- **Just above the action bar:** stop-and-go videos at 360 px and 390 px (final build) viewed: no gaps, no card sitting half started behind the bar, each new quote already in place as it enters the zone above the bar. At sheet scale (4 fps, small) I cannot tell pale from solid for a card right at the edge, so the exact moment a card starts there was judged from the measured curve and the earlier 10 fps strips, not from these sheets.
- **Headings:** one-line (Contact) and multi-line headings rise. Wrapping at other widths is covered only by the resize sequence below.
- **Resize and rotation while armed (390 → 844×390 → 414×896 → 360×740):** screenshots after every step show content, no holes, and the number of still-armed items decreased step by step. 414 px was seen only in this sequence.
- **Hidden-content check by pixels:** after a full slow scroll, full-page screenshots with scripts on, scripts off and reduced motion have the same height (12665 px at 390, 9874 px at 1440) and **0.0%** of pixels differ in all comparisons at both widths. So no layout shift, no leftover hidden content, and reduced motion and no-JS show the page at rest.

An earlier run of that comparison showed hidden blocks only because my script did not scroll to the bottom; once it did, the difference was zero.

## Checks

- `npm run check`: 0 errors, 0 warnings, Prettier clean.
- `npm run build` and `npm run qa`: **91/91** on the standard base path and **91/91** with `BASE_PATH=/`. Two new checks pin the card timing (opacity 0.4 s, move 0.64 s) and the shelves' own timing (0.6 s, 0.8 s).
- Built script: 14.4 KB raw / 5.2 KB gzip. Lighthouse not re-run.

## Remaining flaws and limits

- The card motion is restrained. Better than P1.1, still not a signature moment; anything bolder belongs to P2.
- The ~250 ms delay between an instant scroll jump and the start of a card's transition (see above) is unexplained. In the stop-and-go video cards appear promptly, so I do not think it is felt, but I have not proved that.
- Desktop frames were reviewed at 3 fps (state level); fine desktop motion was examined for Bellissime only.
- Headless Chromium, not Safari or an iPhone; a fast network; 25 fps video; 390 px at device pixel ratio 1. A real iPhone's taller action bar means items start higher; untested.
- Open and untouched on purpose: hero entrance, the faint rules, the menu circle on the hero, the menu's empty space.

## Verdict

In the sections and frames I inspected, P1.1 shows **no defect**: nothing hidden, no empty gaps, no layout shift, headings rise line by line, cards arrive in view, and the pixel comparison against the no-JS and reduced-motion renders is exact. As a **correction** of the defects found, it is visually acceptable. It is not verified on a real iPhone or in Safari, and the desktop motion is judged at state level except for Bellissime. As a **motion design** result it is still understated: the headings are the most noticeable gain; the card change is a subtle improvement, not a standout moment.
