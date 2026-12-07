# 12. Advanced UI/UX, interaction & motion design audit

_Bella Grooming, 7 Dec 2026, audit of the live build `19d51ac`. **The audit itself changed no code.**_

> **Status (7 Dec 2026):** phase **P1** of section 12 is implemented, see `HANDOFF-REDESIGN.md` section 14 for what was built, the measurements and the deviations from this document (CSS plus the Web Animations API instead of `motion/mini`; `clip-path` for photo reveals). **P2 and P3 are not implemented** and wait for approval.

## 0. Summary

**Diagnosis.** The site has a good quiet structure, a real art direction ("Slastičarnica": chocolate, paper, blush, pistachio, Young Serif, an arched shop window) and real photographs. Its motion is thin and repetitive, and it stops halfway down the page:

- The whole vocabulary is **one verb, a fade-up**. The hero uses it, the gallery shelves use it, the menu uses it.
- **After the gallery nothing moves.** About, Bellissime, Services, Booking and Contact (more than half the page) are static.
- **Nothing ever leaves.** The menu and the lightbox vanish instantly when they close.
- A few **real defects**:
  - the hover zoom sticks after a tap on phones;
  - the hero photo starts at opacity 0, which hurts LCP;
  - the lightbox swipe doesn't follow the finger and its neighbouring images aren't preloaded;
  - reduced motion is read only once;
  - the bundle uses the heavy `animate` where the light one would do.

**Direction.** The site is a patisserie counter, so motion should behave like one. There are **three verbs** and each type of content gets exactly one:

| Verb               | Meaning                                     | Used for                                                          |
| ------------------ | ------------------------------------------- | ----------------------------------------------------------------- |
| **Unwrap**         | a box opening, a curtain lifting            | photographs                                                       |
| **Set down**       | something placed on the counter and staying | list items, cards, gallery guests, polaroids                      |
| **Tie the ribbon** | a single line drawn by hand                 | rules, the booking connector, the nav indicator, the quote stroke |

Headings get a **masked line rise**: text lifting out of its own baseline, never a fade-up. Three **signature moments** carry the personality:

1. the hero window opens;
2. the gallery counter fills up and the lightbox becomes a shared element;
3. "Gdje su moje ljepote!?" gets a hand-drawn stroke and the three pets are set down like polaroids.

Everything else stays supporting or micro.

**Cost and benefit.**

- No new libraries and no React. Keep Motion, switch to its small WAAPI `animate`, and add one about 80-line `reveal` helper plus CSS.
- Expected result: a noticeably more alive and more crafted page, **less JavaScript than today**, and better LCP.
- Effort: roughly **40 hours in three phases**, each shippable on its own (§12).

---

## 1. Current motion audit

| #   | Element                                                            | What it does today                                                                                                                             | Verdict            | Why                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero text                                                          | The two headline lines, lead and actions fade up 16px, stagger 0.08s, start 0.45s, 0.9s each. A CSS fallback reveals them at 1.2s if JS fails. | **Refine**         | It is correct and quick, but it is the generic fade-up. The headline is the brand's voice, so it deserves a masked line rise. The CTA is fully opaque only at about 1.5s.                                                    |
| 2   | Hero photo                                                         | Arch window fades from opacity 0 and rises 6% over 1.2s, delay 0.25s.                                                                          | **Refine (bug)**   | The LCP element starts invisible: mobile LCP measured 2.0–2.4s. Opacity 0 → 1 on the LCP image delays the paint metric and the visible first impression.                                                                     |
| 3   | Seal (logo sticker), ribbon                                        | Static (seal at −8°).                                                                                                                          | **Missing**        | These two are the most "Bella" details on screen. A small settle would make them feel placed by hand.                                                                                                                        |
| 4   | Gallery shelves                                                    | First time a shelf is seen below the fold, its guests rise 28px with a 0.07s stagger. Inline styles are cleared afterwards.                    | **Keep, refine**   | This is the right idea and the site's one real "moment". It shares the same fade-up as the hero, and the plank and name tags don't take part.                                                                                |
| 5   | Gallery tile hover                                                 | Image zooms 1.03 over 700ms (`button:hover .photo img`).                                                                                       | **Refine (bug)**   | Not gated by `(hover: hover)`: on touch, `:hover` sticks after a tap, so the photo stays zoomed behind the lightbox and after it closes. Nothing else answers the hover (tag, plank).                                        |
| 6   | Lightbox open                                                      | `showModal()`, image scales 0.97 → 1 with a fade over 0.45s. The backdrop appears instantly.                                                   | **Refine**         | There is no spatial link between the tile you tapped and the large image. Framer-quality galleries fly the tile into place (shared element).                                                                                 |
| 7   | Lightbox prev/next                                                 | New `src`, then a 16px slide and fade. Neighbours are not preloaded.                                                                           | **Refine (bug)**   | On a slow phone the old image disappears or flashes before the new one decodes. Moving only 16px gives no sense of direction.                                                                                                |
| 8   | Lightbox swipe                                                     | Measures the finger on `touchend` and changes the image if the swipe passed 50px.                                                              | **Refine**         | The image doesn't follow the finger, so it feels dead under the thumb. There is no drag-down-to-close, which phone users expect.                                                                                             |
| 9   | Lightbox close                                                     | Instant `dialog.close()`, focus returns to the tile (good).                                                                                    | **Missing**        | No exit. Everything in the site arrives softly and leaves abruptly.                                                                                                                                                          |
| 10  | Mobile menu open                                                   | Dialog fades in over 0.25s, items rise 12px with a 0.04s stagger.                                                                              | **Refine**         | Pleasant but anonymous. The panel doesn't come from the button that opened it.                                                                                                                                               |
| 11  | Mobile menu close                                                  | Instant (`close()`; Esc closes instantly too).                                                                                                 | **Missing**        | Same as 9.                                                                                                                                                                                                                   |
| 12  | Header                                                             | Hides on scroll down after 240px and returns on scroll up (350ms). The active link gets an underline via `scaleX`.                             | **Keep, refine**   | The behaviour is good for usability. Each link draws its own underline, so when the section changes one line vanishes and another appears, instead of one indicator travelling.                                              |
| 13  | Buttons                                                            | Lift −2px with a raspberry shadow; press `translateY(1px) scale(.985)`; arrow nudges 4px.                                                      | **Keep, refine**   | Tactile and restrained. The WhatsApp and phone icons themselves never react, and the secondary (phone) button's hover is only a faint tint.                                                                                  |
| 14  | Text links                                                         | The underline retracts on hover (320ms).                                                                                                       | **Keep**           | It is a good, distinctive detail.                                                                                                                                                                                            |
| 15  | Action bar (phone)                                                 | Slides up when the hero CTA leaves and away near Contact.                                                                                      | **Keep**           | It is correct and useful.                                                                                                                                                                                                    |
| 16  | Experience, reviews, About, Bellissime, Services, Booking, Contact | Nothing.                                                                                                                                       | **Missing**        | Half the page reads as a static document. These sections are exactly where the story is (Melinda, her pets, the reviews).                                                                                                    |
| 17  | Reduced motion                                                     | CSS sets every animation and transition to 0.01ms. JS reads `matchMedia` once at load.                                                         | **Refine (minor)** | Someone who switches the setting while the page is open gets half-applied motion. It should listen for `change`.                                                                                                             |
| 18  | Bundle                                                             | `import { animate, inView, stagger } from "motion"`, 76.8 KB raw / **27.1 KB gzip**.                                                           | **Refine**         | Every animation is transform or opacity, which the WAAPI-based `animate` from `motion/mini` handles. The hybrid engine is dead weight here. The likely saving is well over half of that 27 KB, to be measured, not promised. |

**Verdict:** keep the restraint, the header logic, the shelf idea, the button feel and the link underline. Fix items 2, 5, 7, 8 and 17 regardless of anything else. Fill item 16 with a deliberate, varied vocabulary instead of more fade-ups.

---

## 2. Proposed motion direction: "the counter"

Bella's visual idea is a boutique patisserie: an arched shop window, a sticker seal on the box, a striped ribbon, guests on shelves like pastries on a counter. The motion should feel like the **hands of the person behind that counter**: unhurried and precise, things placed rather than thrown, nothing bouncing.

**Rules**

1. **One verb per content type** (Unwrap, Set down, Tie the ribbon, plus the masked rise for headings). No element invents its own movement.
2. **Once.** Scroll-triggered motion plays the first time content enters and never replays or reverses. There is no scroll-linked motion, no parallax and no scrubbing.
3. **Content first.** Nothing is hidden above the fold. Nothing delays interaction: the hero CTA must be clickable and visible within 0.9s. Hidden start states are set by JS, and only on elements that are below the fold at that moment (the pattern `shelvesFill()` already uses).
4. **Short travel.** Rises are 12–28px. Masks travel 100% of a line's own height, which is visually large and physically small. Scale changes are 1.06 → 1 at most.
5. **Calm easing.** One curve for arrivals (`--ease-out-soft`, the existing expo-out), one for curtains and exits (`--ease-in-out`). No springs with overshoot, no bounce.
6. **Exits are 60% of entries.** Everything that arrives also leaves: menu, lightbox, nav indicator.
7. **Playfulness lives in at most three details**: the seal settling, the hand-drawn stroke and the swipe nudge. Never in the core content.

**How each verb is built (all GPU-friendly)**

- **Masked rise (headings).** Each line is wrapped once at build time (`<span class="line"><span>…</span></span>`). The outer span has `overflow: clip`; the inner span animates `translateY(105%) → 0`. Only transform is animated. The real text stays in the DOM, unsplit, so screen readers read it normally.
- **Unwrap (photos).** A curtain: the `.photo` frame animates `translateY(100%) → 0` while the image inside counter-animates `translateY(-100%) → 0` and `scale(1.06) → 1`. Visually the photo is uncovered from the bottom edge up. Every property is a transform, so it is composited. `clip-path` is used **only once**, for the hero arch, where the shape matters.
- **Set down (items).** `opacity 0 → 1`, `translateY(16–28px) → 0`, staggered 60–80ms; polaroids also rotate from about ±4° to their resting angle.
- **Ribbon (lines).** Rules and connectors: `scaleX(0) → 1` from the left (transform). Hand-drawn SVG strokes: `stroke-dashoffset` with `pathLength="1"` on a tiny path (cheap paint).

---

## 3. Signature animations (three moments)

### S1 — Hero: the window opens (on load)

A sequence of about 1.1s that starts with the image already painted:

1. **0ms:** the arch window is visible at once, as a slightly smaller opening:
   - `clip-path: inset(7% 6% 0 6% round 999px 999px 16px 16px)` → `inset(0 round …)` over 900ms with `--ease-out-soft`;
   - inside it, the photo settles from `scale(1.06)` to `1` over 1100ms.

   Because the image is never at opacity 0, **LCP paints on the first frame**, which fixes item 2.

2. **80ms:** headline line 1 ("Malo njege.") does the masked rise (700ms); line 2 follows at 160ms.
3. **320ms:** the lead fades and rises 12px (500ms).
4. **400ms:** the actions do the same (500ms). **Everything is interactive by about 0.9s.**
5. **650ms:** the **seal** is set down: from `translate(-6px,-14px) rotate(-20deg) scale(.9)` with `opacity 0` to `rotate(-8deg)`, over 600ms. It is the one small "hand" gesture.
6. **700ms:** the **ribbon** under the hero draws from left to right (`scaleX`, 700ms).

On hover over the window (desktop only), the seal turns from −8° to −12° and the photo zooms 1.02, like nudging the box.

### S2 — Gallery: the counter fills up, and the guest comes to you

- **Shelf** (first view, below the fold only):
  - the plank draws (`scaleX 0 → 1`, 500ms);
  - then the guests are set down (rise 24px plus fade, 650ms, stagger 70ms, starting at 150ms);
  - then each name tag pops (`scale .85 → 1` with fade, 300ms, 200ms after its photo).
- **Swipe nudge** (phones only, once per visit): when the first shelf finishes, it slides `translateX(-28px)` and back (2 × 350ms). This teaches the swipe without a tutorial. It is skipped if the user already scrolled the shelf, and skipped under reduced motion.
- **Shared-element lightbox (FLIP)**:
  - **Open:** on tap, measure the tile's image rect, open the dialog, and fly the lightbox image from the tile's rect to its own (`translate + scale`, 450ms, `--ease-out-soft`). The backdrop fades in over 300ms; the controls fade in at 200ms.
  - **Close:** the reverse, to the current tile, which may differ from the one first tapped (it scrolls into view first), 300ms. Then `close()`, and focus returns to the tile.
  - **Prev/next:** the outgoing image slides 40% of the width out and fades; the incoming one slides in from the other side (380ms). Neighbours are preloaded with `new Image()` as soon as the lightbox opens.
  - **Touch:** the image follows the finger horizontally, with resistance at the ends. Release past 20% of the width or a quick flick (>0.5px/ms) changes the image; otherwise it springs back (250ms). Dragging down follows the finger with the backdrop fading proportionally; release past 120px closes with the FLIP-back.

### S3 — "Gdje su moje ljepote!?": the family is set on the table

- The three pet cards (Grom, Loki, Mica) are **set down like polaroids**: each from `rotate(±5deg) translateY(28px)` with `opacity 0` to its resting tilt (−1.5°, +1°, −0.5°), 700ms, stagger 120ms. The resting tilt stays, which gives the section the layered, hand-arranged feel the rest of the page doesn't have.
- The quote "Gdje su moje ljepote!?" gets a **hand-drawn raspberry stroke**, an oval drawn once around or under the words with an SVG path and `pathLength="1"`, `stroke-dashoffset 1 → 0`, 900ms, `--ease-in-out`. It starts 200ms after the quote's masked rise.
- Optionally, one small paw from the logo fades in at the end of the stroke (200ms). This is the only "cute" detail on the page; it is deliberately single.

---

## 4. Supporting animations

These are all triggered by `inView` once, with a margin of about −15% of the viewport bottom so they play just as content enters. All of them are skipped for content above the fold at load and under reduced motion.

| Content                                                          | Treatment                                                                                                                                                                  |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Section headings (`.t-h2`, 7 sections)                           | Masked line rise, per line, 700ms, line stagger 90ms.                                                                                                                      |
| Section leads                                                    | Fade plus rise 12px, 500ms, 120ms after the heading.                                                                                                                       |
| Experience photo (Benito), About portrait, Services photo (Kiki) | **Unwrap** curtain, 900ms, `--ease-in-out` for the frame and `--ease-out-soft` for the inner scale.                                                                        |
| Experience points, Services list                                 | The rule above each item draws (`scaleX`, 500ms), then its text sets down (rise 12px, 450ms). Items stagger 90ms.                                                          |
| Featured review                                                  | The card sets down (rise 20px, 600ms); the round photo unwraps as a circle (`scale .9 → 1` plus fade); the quote text fades in 150ms later.                                |
| Other four reviews                                               | Set down with a stagger of 80ms. On phones they become a swipe row (§7); each card sets down as it scrolls in.                                                             |
| Certificates                                                     | Set down with a 2° tilt that settles to 0 (500ms, stagger 100ms).                                                                                                          |
| Booking steps                                                    | Step numbers scale `.8 → 1` with a fade (400ms, stagger 150ms) while the **ribbon connector** between them draws left to right (desktop) or top to bottom (phones), 900ms. |
| Contact heading and phone number                                 | Masked rise. The large phone number rises as one line, 800ms.                                                                                                              |
| Footer                                                           | No motion.                                                                                                                                                                 |

---

## 5. Microinteractions

| Element                              | Interaction                                                                                                                                                                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary button (WhatsApp)            | Keep the lift and shadow. **Add:** the WhatsApp icon gives one small wiggle on hover (rotate −10° → 8° → 0 over 400ms; it doesn't loop). Press: `scale(.97)` over 120ms.                                                                                                        |
| Phone links and the secondary button | On hover the phone icon **rings once** (rotate ±12° twice over 450ms). The secondary pill fills with a soft raspberry tint that grows from the left as a radial or `scaleX` layer behind the label (250ms), inspired by 21st "Arrow Fill Button", done in CSS.                  |
| Text links                           | Keep the retracting underline. The arrow nudge stays at 4px.                                                                                                                                                                                                                    |
| Focus                                | Focus rings stay instant and always visible: `outline-offset` grows from 2px to 4px over 120ms on `:focus-visible`, never an opacity fade. They are unchanged under reduced motion.                                                                                             |
| Desktop nav                          | **One sliding indicator**, a single 2px raspberry bar under the nav that moves to the current section's link (transform `translateX` plus `scaleX`, 350ms). It replaces the per-link underlines; `aria-current` stays as it is. Hover shows a faint dot under the hovered link. |
| Header                               | Keep hide/show. Add a hairline bottom shadow that fades in once `data-scrolled` is set.                                                                                                                                                                                         |
| Mobile menu: burger                  | The three bars morph into an X (two rotate, one scales out, 250ms). The open state is mirrored by `aria-expanded`.                                                                                                                                                              |
| Mobile menu: open                    | The panel opens as a **circle growing from the burger** (`clip-path: circle(0 at <burger>) → circle(150% …)`, 450ms). Items do the masked rise with a 40ms stagger, starting at 120ms. The panel itself is a single paint layer.                                                |
| Mobile menu: close                   | The reverse at 280ms, then `close()`. `cancel` (Esc) and link clicks run the same exit, and focus returns to the burger.                                                                                                                                                        |
| Gallery tile                         | Desktop (`hover: hover` only): photo zoom 1.03 (as now), and the name tag lifts 2px and turns raspberry. Touch: `:active` scale 0.98 over 100ms, so a tap gets immediate feedback.                                                                                              |
| Lightbox controls                    | Prev/next press `scale(.92)`. The counter "3 / 12" crossfades (150ms). The close button rotates 90° on hover.                                                                                                                                                                   |
| Action bar                           | Keep it. Buttons get the same press feedback as above.                                                                                                                                                                                                                          |

---

## 6. Motion specification

**Tokens:**

- `--ease-out-soft: cubic-bezier(.16,1,.3,1)`, already in `global.css`, for arrivals.
- `--ease-in-out: cubic-bezier(.76,0,.24,1)`, new, for curtains and exits.
- `ease` for colour changes.
- `--dur-micro: 200ms`, `--dur-reveal: 700ms`, `--dur-exit: 0.6 × entry`.

**Common rules:**

- Every scroll-triggered animation plays once, is armed only for elements below the fold at load, and resolves to the element's natural CSS state; inline styles are cleared at the end.
- **Reduced motion** shows every element in its final state instantly (no transforms, no clip, strokes fully drawn) and keeps colour and focus feedback.
- The **phone** column covers widths up to 760px.

### 6.1 Signature

| Element                    | Trigger                     | Initial state                                                    | Final state                                        | Duration    | Delay                     | Easing        | Mobile                                                                                   | Reduced motion               | Performance                                                                                          |
| -------------------------- | --------------------------- | ---------------------------------------------------------------- | -------------------------------------------------- | ----------- | ------------------------- | ------------- | ---------------------------------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| Hero arch window           | Load                        | `clip-path: inset(7% 6% 0 6% round arch)`                        | `inset(0 round arch)`                              | 900ms       | 0                         | ease-out-soft | Same                                                                                     | Final state                  | clip-path is paint-bound: one element, one time, during load. The image is visible at frame 1 (LCP). |
| Hero photo inside          | Load                        | `scale(1.06)`                                                    | `scale(1)`                                         | 1100ms      | 0                         | ease-out-soft | Same                                                                                     | Final                        | Transform only.                                                                                      |
| Headline lines             | Load                        | inner `translateY(105%)`                                         | `0`                                                | 700ms       | 80ms, then +80ms per line | ease-out-soft | Same                                                                                     | Final                        | Transform; the wrapper has `overflow: clip`. Text is not split per character.                        |
| Lead, then actions         | Load                        | `opacity 0, translateY(12px)`                                    | `1, 0`                                             | 500ms       | 320 / 400ms               | ease-out-soft | Same                                                                                     | Final                        | The CTA is usable by 0.9s.                                                                           |
| Seal                       | Load                        | `opacity 0, translate(-6px,-14px) rotate(-20deg) scale(.9)`      | `1, rotate(-8deg)`                                 | 600ms       | 650ms                     | ease-out-soft | Same                                                                                     | Final (−8°)                  | Transform and opacity.                                                                               |
| Hero ribbon                | Load                        | `scaleX(0)`, origin left                                         | `scaleX(1)`                                        | 700ms       | 700ms                     | ease-in-out   | Same                                                                                     | Final                        | Transform.                                                                                           |
| Shelf plank                | inView (first)              | `scaleX(0)`                                                      | `1`                                                | 500ms       | 0                         | ease-in-out   | Same                                                                                     | Final                        | Transform.                                                                                           |
| Shelf guests               | inView (first)              | `opacity 0, translateY(24px)`                                    | `1, 0`                                             | 650ms       | 150ms + 70ms × i          | ease-out-soft | Only the visible guests animate; the off-screen ones on the same shelf are shown at rest | Final                        | Clears inline styles at the end (as now).                                                            |
| Name tags                  | After the guest             | `opacity 0, scale(.85)`                                          | `1, 1`                                             | 300ms       | guest + 200ms             | ease-out-soft | Same                                                                                     | Final                        | Transform.                                                                                           |
| Swipe nudge                | First shelf finished        | `translateX(0)`                                                  | −28px → 0                                          | 2 × 350ms   | 300ms                     | ease-in-out   | **Phones only**, once per session (`sessionStorage`)                                     | None                         | Scroller transform. Skipped if the shelf was already scrolled.                                       |
| Lightbox open (FLIP)       | Tile click / Enter          | image at the tile rect (`translate + scale` from measured rects) | Own rect                                           | 450ms       | 0                         | ease-out-soft | Same                                                                                     | Plain show, no movement      | One read of `getBoundingClientRect` before the animation and none during it. Transform only.         |
| Lightbox backdrop          | Open / close                | `opacity 0`                                                      | `1`                                                | 300 / 200ms | 0                         | ease          | Same                                                                                     | Instant                      | Opacity on `::backdrop` via a dialog class.                                                          |
| Lightbox close (FLIP back) | ×, Esc, backdrop, drag-down | Own rect                                                         | Tile rect                                          | 300ms       | 0                         | ease-in-out   | Same                                                                                     | Instant close                | The tile is scrolled into view first if it is off-screen.                                            |
| Lightbox prev/next         | Buttons, arrows, swipe      | in: `translateX(±40%)`, `opacity 0`                              | `0, 1`                                             | 380ms       | 0                         | ease-out-soft | Follows the finger, then completes from the release point                                | Instant swap                 | Neighbours are preloaded; `decode()` runs before the swap.                                           |
| Lightbox drag              | Pointer move                | —                                                                | Follows the finger (resistance 0.35 past the ends) | live        | —                         | —             | **Phones**: horizontal changes the image, vertical closes                                | Swipe still works, no follow | `pointermove` with rAF; `touch-action: pan-y` / `none` on the image.                                 |
| Pet polaroids              | inView (first)              | `opacity 0, translateY(28px) rotate(±5deg)`                      | Resting tilt (−1.5°, +1°, −0.5°)                   | 700ms       | 120ms × i                 | ease-out-soft | Same, in the swipe row                                                                   | Resting tilt, no motion      | Transform.                                                                                           |
| Name-story stroke          | inView, after the quote     | `stroke-dashoffset: 1` (`pathLength=1`)                          | `0`                                                | 900ms       | 200ms after the quote     | ease-in-out   | Same                                                                                     | Fully drawn                  | One small SVG path; paint only.                                                                      |
| Paw at the stroke end      | After the stroke            | `opacity 0, scale(.6)`                                           | `1, 1`                                             | 200ms       | stroke end                | ease-out-soft | Same                                                                                     | Visible                      | Optional.                                                                                            |

### 6.2 Supporting

| Element                        | Trigger          | Initial                                                       | Final     | Duration | Delay          | Easing                      | Mobile                               | Reduced motion | Performance                                                 |
| ------------------------------ | ---------------- | ------------------------------------------------------------- | --------- | -------- | -------------- | --------------------------- | ------------------------------------ | -------------- | ----------------------------------------------------------- |
| Section headings               | inView once      | inner `translateY(105%)`                                      | `0`       | 700ms    | +90ms per line | ease-out-soft               | Same                                 | Final          | Transform; lines wrapped at build time in Astro, not by JS. |
| Section leads                  | With the heading | `opacity 0, translateY(12px)`                                 | `1, 0`    | 500ms    | 120ms          | ease-out-soft               | Same                                 | Final          | —                                                           |
| Photos (Benito, Melinda, Kiki) | inView once      | frame `translateY(100%)`, img `translateY(-100%) scale(1.06)` | `0, 0, 1` | 900ms    | 0              | ease-in-out / ease-out-soft | Same                                 | Final          | Transforms only; `will-change` only during the animation.   |
| List rules (points, services)  | inView once      | `scaleX(0)`                                                   | `1`       | 500ms    | 90ms × i       | ease-in-out                 | Same                                 | Final          | Rules become a pseudo-element or border layer.              |
| List text                      | After its rule   | `opacity 0, translateY(12px)`                                 | `1, 0`    | 450ms    | rule + 150ms   | ease-out-soft               | Same                                 | Final          | —                                                           |
| Featured review card           | inView once      | `opacity 0, translateY(20px)`                                 | `1, 0`    | 600ms    | 0              | ease-out-soft               | Same                                 | Final          | —                                                           |
| Featured review photo          | With the card    | `opacity 0, scale(.9)`                                        | `1, 1`    | 600ms    | 100ms          | ease-out-soft               | Same                                 | Final          | —                                                           |
| Other reviews                  | inView once      | `opacity 0, translateY(16px)`                                 | `1, 0`    | 500ms    | 80ms × i       | ease-out-soft               | Each card as it scrolls into the row | Final          | —                                                           |
| Certificates                   | inView once      | `opacity 0, translateY(12px) rotate(2deg)`                    | `1, 0, 0` | 500ms    | 100ms × i      | ease-out-soft               | Same                                 | Final          | —                                                           |
| Booking numbers                | inView once      | `opacity 0, scale(.8)`                                        | `1, 1`    | 400ms    | 150ms × i      | ease-out-soft               | Same                                 | Final          | —                                                           |
| Booking ribbon connector       | inView once      | `scaleX(0)`, or `scaleY` on phones                            | `1`       | 900ms    | 100ms          | ease-in-out                 | Vertical                             | Final          | Transform.                                                  |
| Contact phone number           | inView once      | inner `translateY(105%)`                                      | `0`       | 800ms    | 150ms          | ease-out-soft               | Same                                 | Final          | —                                                           |

### 6.3 Microinteractions

| Element              | Trigger                          | Initial                          | Final                                                  | Duration    | Easing        | Mobile                            | Reduced motion                | Performance                                                |
| -------------------- | -------------------------------- | -------------------------------- | ------------------------------------------------------ | ----------- | ------------- | --------------------------------- | ----------------------------- | ---------------------------------------------------------- |
| `.btn` hover         | `:hover` (`hover: hover`)        | —                                | `translateY(-2px)` with shadow                         | 200ms       | ease-out-soft | No hover; `:active` only          | Colour only                   | Transform; the shadow change is acceptable on one element. |
| `.btn` press         | `:active`                        | —                                | `scale(.97)`                                           | 120ms       | ease          | Yes                               | Colour only                   | Transform.                                                 |
| WhatsApp icon wiggle | Hover over its button            | `rotate(0)`                      | −10° → 8° → 0 (keyframes)                              | 400ms       | ease-in-out   | No                                | None                          | Transform; CSS `@keyframes`.                               |
| Phone icon ring      | Hover over a phone link/button   | `rotate(0)`                      | ±12° × 2                                               | 450ms       | ease-in-out   | No                                | None                          | CSS.                                                       |
| Secondary pill fill  | Hover                            | fill layer `scaleX(0)`           | `scaleX(1)`                                            | 250ms       | ease-out-soft | `:active` tint only               | Colour only                   | Transform on `::before`.                                   |
| Focus ring           | `:focus-visible`                 | `outline-offset: 2px`            | `4px`                                                  | 120ms       | ease          | Same                              | Instant (ring always visible) | —                                                          |
| Nav indicator        | Section change (`inView`), click | Previous link position           | New link: `translateX` plus `scaleX` to its width      | 350ms       | ease-out-soft | Desktop only                      | Jumps                         | One element; measure link rects once and again on resize.  |
| Header hide/show     | Scroll direction (as now)        | —                                | `translateY(-100%)` / `0`                              | 350ms       | ease-out-soft | Same                              | Instant                       | As now (rAF-throttled, passive).                           |
| Burger → X           | Menu open/close                  | Three bars                       | X                                                      | 250ms       | ease-out-soft | Phones                            | Instant                       | Transforms.                                                |
| Menu panel open      | Burger click                     | `clip-path: circle(0 at burger)` | `circle(150% at burger)`                               | 450ms       | ease-in-out   | Phones                            | Instant show                  | One clip animation per open; acceptable.                   |
| Menu items           | Panel open                       | inner `translateY(105%)`         | `0`                                                    | 500ms       | ease-out-soft | Phones                            | Final                         | Stagger 40ms from 120ms.                                   |
| Menu close           | ×, Esc (`cancel`), link          | Open                             | `circle(0 at burger)`                                  | 280ms       | ease-in-out   | Phones                            | Instant                       | `preventDefault` on `cancel`, animate, then `close()`.     |
| Gallery tile hover   | `:hover` (`hover: hover`)        | —                                | img `scale(1.03)`, tag `translateY(-2px)` in raspberry | 700 / 200ms | ease-out-soft | `:active` `scale(.98)` over 100ms | No zoom; tag colour only      | Transform.                                                 |
| Lightbox buttons     | `:active`, hover                 | —                                | `scale(.92)`; close rotates 90°                        | 120 / 200ms | ease          | Same                              | Colour only                   | —                                                          |
| Lightbox counter     | Image change                     | `opacity 1`                      | `0 → 1` with new text                                  | 150ms       | ease          | Same                              | Instant                       | —                                                          |

---

## 7. Framer-quality UI/UX opportunities (composition)

Benchmark qualities to borrow from the best Framer sites, **not their look**: confident scale contrast, layered images that overlap section edges, intentional asymmetry, generous but rhythmic whitespace, editorial type moments, and one continuous material running through the page. Bella's own materials are the **arch**, the **ribbon**, the **seal** and the **counter**.

1. **Layering across edges.**
   - The hero arch window can overlap the ribbon and sit about 48px into the Experience section on desktop. The page then reads as one surface rather than stacked bands.
   - The Experience photo (Benito) becomes taller and starts higher than its text column (offset up by about 64px), so the two sections interlock.
2. **About, a second real photo.**
   - Melinda with the cream pomeranian, **P110** from the owner's approved iCloud archive, is set as a small tilted polaroid overlapping the corner of her main portrait.
   - It adds warmth and depth with no invented content.
   - The two certificates become small framed cards that tilt slightly, like on her real wall.
3. **Bellissime, asymmetric family.**
   - Instead of three equal cards: Grom (the senior husky) large on the left, Loki and Mica stacked on the right, all at their polaroid tilts.
   - The name-story block "Gdje su moje ljepote!?" overlaps the bottom of the pets row instead of sitting below it as a separate box.
4. **Services, echo the arch.**
   - The Kiki photo takes the arch shape of the hero window (the only other arch on the page). This gives visual rhyme between the opening and the menu.
   - The service list reads like a patisserie menu board: name in Young Serif, a dotted leader, a short line. No prices, as agreed.
5. **Booking, the ribbon connects the steps.** The three steps sit on one drawn ribbon line instead of floating as three separate blocks.
6. **Section transitions.**
   - Replace hard colour cuts with one consistent, static **awning edge**: a scalloped CSS mask on the top of blush and pistachio grounds, in the spirit of the striped ribbon.
   - It is used on two or three transitions only, not every one. No motion and no performance cost.
7. **Typographic moments.**
   - The featured review is set larger, as an editorial pull quote (it already is; tighten the measure).
   - "Gdje su moje ljepote!?" becomes the largest serif moment after the hero.
   - The contact phone number is set as display type.
8. **Whitespace and rhythm.** Alternate dense and airy sections, so the gallery and Bellissime (rich) are separated by the calm About section. Standardise the section top and bottom padding to two steps (large and extra large) and keep them consistent; today some sections feel taller than their content.
9. **Phone layouts.**
   - The phone page at 360px is about 12.8k px tall.
   - The four secondary reviews and the three Bellissime cards become **scroll-snap swipe rows**, the same pattern as the gallery shelves, so it is learned once. This removes about 2–2.5k px of scrolling while keeping all content one swipe away.

**What we will not do:** glassmorphism, gradient washes, floating blobs, constant or scroll-linked parallax, scroll hijacking or pinned scrubbing, custom cursors or magnetic buttons, fake 3D tilt, char-by-char text effects, looping decoration, or anything that delays reading.

---

## 8. 21st.dev component research and shortlist

### 8.1 How the research was done, and its limits

- **Catalog search API:** returns 401 in this environment. The search endpoint reads `x-api-key`, while the environment injects `Authorization` (documented in `HANDOFF-REDESIGN.md` §12.3).
  - Instead, I read the public catalog pages: about 580 components across the hero, gallery, navigation, button, testimonial and text listings.
  - I filtered them by relevance and by bookmarks, then opened 18 candidate pages. Each page shows the dependency list, the demo or usage code and the description.
- **Full implementation code:** the public registry gives 2 retrievals a day without membership. I used them on `sona-ui/sona-split-text` and `tommyjepsen/animated-hero`.
- **Live previews:** these are served from `cdn.21st.dev`, which this environment's network policy blocks, so **I could not watch the previews**.
  - Judgements on feel come from the descriptions and demo code.
  - For the motion-primitives (`ibelick`) and Kokonut UI components, they also draw on familiarity with their open-source implementations.
  - Treat the "design quality" column as **provisional until someone views the previews**.

### 8.2 Shortlist (patterns to adopt, not packages to install)

| #   | Component                                                                                 | Dependencies (from 21st)                           | What it is                                                                                                             | Fit for Bella                                                                                                               | Astro compatibility and cost                                                                                                   | Adaptation                                                                                                                                                                                                                                 |
| --- | ----------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | [Text Effect](https://21st.dev/@ibelick/components/text-effect) (motion-primitives)       | framer-motion, React                               | Animates text per char, word or line with presets; per-line mode wraps each line in `overflow-hidden` and rises it     | **High**, for the per-line masked rise only. Skip its char, blur and random presets.                                        | React plus framer-motion would mean adding `@astrojs/react` (about 45 KB gzip runtime) for one effect, which is not justified. | Re-implement the per-line mask in about 25 lines: Astro wraps lines at build time, and Motion `animate` plus `inView` does the rest. Bella tokens: `--ease-out-soft`, 700ms, 90ms stagger.                                                 |
| 2   | [Shared Element Gallery](https://21st.dev/@jahed/components/shared-element-gallery)       | framer-motion, lucide-react                        | A grid whose image flies into a fullscreen view (shared-element transition via `layoutId`), drag vertically to dismiss | **High**: it is exactly the lightbox upgrade Bella needs (S2).                                                              | Same React cost; and `layoutId` needs React.                                                                                   | Recreate it with **FLIP over WAAPI** in the existing vanilla `lightbox()`: measure, invert, play. Keep Bella's `<dialog>` (focus trap, Esc, focus return), its shelves and its name/counter UI. Add drag-to-dismiss and drag-follow swipe. |
| 3   | [Hand Writing Text](https://21st.dev/@kokonutd/components/hand-writing-text) (Kokonut UI) | framer-motion                                      | A hand-drawn SVG loop drawn around a title with `pathLength`                                                           | **High** for S3: warm and personal, it echoes the script logo, and it is used once.                                         | React plus framer-motion only to draw a path, which CSS and WAAPI already do.                                                  | One inline SVG path drawn for Bella's quote (raspberry `#b8325f`, 2.5px, round caps), `stroke-dashoffset` animated once on `inView`.                                                                                                       |
| 4   | [Arrow Fill Button](https://21st.dev/@hyperiux/components/arrow-fill-button)              | lucide-react                                       | A pill whose fill expands to cover it on hover while the arrow slides in                                               | **Medium**, for the secondary phone pill only. The primary WhatsApp button keeps its solid fill.                            | React only for markup; the effect is plain CSS.                                                                                | A `::before` layer with `scaleX` from the left in a translucent raspberry, label colour unchanged (contrast stays AA). No orange, no new icon set: use the existing `Icon.astro`.                                                          |
| 5   | [Stagger Testimonials](https://21st.dev/@vaib215/components/stagger-testimonials)         | lucide-react (described as "no frame motion used") | Stacked quote cards that cycle into focus with prev/next                                                               | **Considered and rejected for now.** Cycling hides four of the five reviews behind controls, and Croatian reviews are long. | React-only, but light.                                                                                                         | Use the native scroll-snap row from §7.9 instead. Revisit only if the reviews grow past about eight.                                                                                                                                       |

### 8.3 Reviewed and rejected

| Component                                                                                                                                                                               | Dependencies                           | Reason                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [Split Text](https://21st.dev/@sona-ui/components/sona-split-text) (full code reviewed)                                                                                                 | gsap, @gsap/react (ScrollTrigger)      | A second animation library next to Motion. The split-and-stagger pattern is covered by #1.                                        |
| [Animated hero](https://21st.dev/@tommyjepsen/components/animated-hero) (full code reviewed)                                                                                            | framer-motion, Radix Slot, CVA, lucide | The rotating-word headline is a SaaS gimmick and would undercut "Malo njege. Puno ljubavi."; it also brings three extra packages. |
| [Draw Line Text](https://21st.dev/@paceui/components/draw-line-text), [Text Block Animation](https://21st.dev/@daiwiikharihar/components/text-block-animation)                          | gsap                                   | GSAP again. The block wipe reads as an agency portfolio, not a boutique.                                                          |
| [Blur Reveal](https://21st.dev/@tom_ui/components/blur-reveal)                                                                                                                          | motion                                 | Animating `filter: blur` per character is expensive on mid-range phones and reads as tech.                                        |
| [Vertical Cut Reveal](https://21st.dev/@cnippet-dev/components/m-vertical-cut-reveal-2)                                                                                                 | —                                      | A char-level logotype effect. Too showy for body headings, and it harms screen-reader output when split.                          |
| [Reveal images](https://21st.dev/@hari/components/reveal-images)                                                                                                                        | —                                      | Hover-only; doesn't work on touch, where most of Bella's visitors are.                                                            |
| [Interactive Image Accordion](https://21st.dev/@minhxthanh/components/interactive-image-accordion), [Inline Testimonials](https://21st.dev/@educalvolpz/components/inline-testimonials) | — / motion, lucide                     | Both hide content (images, quotes) behind interaction.                                                                            |
| [Gallery Grid with Lightbox](https://21st.dev/@moumensoliman/components/gallery-grid-block-shadcnui)                                                                                    | framer-motion, lucide                  | A generic filterable grid; Bella's shelf gallery is already more distinctive.                                                     |
| [Menu Vertical](https://21st.dev/@berlix/components/menu-vertical), [Motion Navigation Menu](https://21st.dev/@unlumen/components/motion-navigation-menu)                               | motion, next / framer-motion, CVA      | Next.js-specific or a dropdown mega menu. Bella has four links.                                                                   |
| Liquid Glass Button, Shiny/Rainbow/Neon buttons, Spline, shader heroes, Zoom Parallax, Container Scroll                                                                                 | various                                | Glass, gradients, 3D and scroll-scrubbing: explicitly excluded by the brief.                                                      |

**Recommendation:** install **nothing** from 21st.dev and add **no React integration**. The three patterns worth having (the per-line mask, the shared-element lightbox and the hand-drawn stroke) cost about 150 lines in the existing vanilla architecture. As React components they would add over 45 KB gzip of runtime plus framer-motion.

---

## 9. Motion technology

| Option                                  | Decision                                                                                                                                                                                                                                                                                           |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Motion (JS), already a dependency**   | **Keep.** Switch `animate` to `import { animate } from "motion/mini"` (WAAPI-based, hardware-accelerated) and keep `inView` and `stagger` from `"motion"`. Every planned animation is transform, opacity, clip-path or `stroke-dashoffset`, all WAAPI-native. Measure the bundle before and after. |
| Motion for React                        | **No.** There are no React components, and §8 shows no component that justifies adding React.                                                                                                                                                                                                      |
| CSS transitions and keyframes           | **Yes, for every hover, press, focus and icon microinteraction** and for the static awning edges. No JS for them.                                                                                                                                                                                  |
| IntersectionObserver or Motion `inView` | **`inView`**: it is already used, one-shot by returning nothing, auto-cleaned, and shares a single observer per options set. The `actionBar()` observers stay as they are.                                                                                                                         |
| View Transitions API                    | **Not needed.** FLIP over WAAPI works in every browser the site supports. Same-document view transitions could replace it later as a progressive enhancement.                                                                                                                                      |
| GSAP, Lenis or smooth-scroll libraries  | **No.** That would be a second animation library and scroll hijacking.                                                                                                                                                                                                                             |

**Architecture**

- **`src/scripts/reveal.ts` (new, about 80 lines).** One function scans `[data-reveal]` elements with these values:
  - `mask` for headings, lines and the phone number;
  - `unwrap` for photos;
  - `set` for items, using `data-reveal-stagger`;
  - `draw` for rules, connectors and SVG strokes.

  It skips anything above the fold at load, sets the start state inline, plays once on `inView`, then clears inline styles.

- **Markup support.** Astro components add the `data-reveal` attributes and wrap heading lines at build time. A small `Lines.astro` helper is enough, so there is no runtime text splitting.
- **Reduced motion.** `site.ts` gets a `matchMedia(...).addEventListener("change")` that, when reduced motion turns on, finishes every running animation (`.finish()`) and stops arming new ones.
- **Lightbox and menu** get `open`/`close` functions that run the FLIP or clip-path animation and then call the native `dialog` method. `cancel` is intercepted for the Esc exit.

---

## 10. Motion performance and accessibility requirements

**Performance**

- Animate only `transform` and `opacity`, with two exceptions: the hero arch `clip-path` and the menu panel `clip-path` (one element each, under 450ms), and SVG `stroke-dashoffset` on small paths.
- Never animate width, height, top, left, margin, box-shadow on many elements, or `filter: blur`.
- Set `will-change: transform` only for the duration of an animation and remove it at the end. No permanent layer promotion.
- Read layout once before an animation (FLIP, nav indicator) and never inside rAF loops. The nav indicator re-measures on `resize` only (debounced).
- No scroll listeners except the existing rAF-throttled header one. Everything else uses `inView`.
- Every `inView` is one-shot and cleaned up. `pointermove` listeners in the lightbox exist only while the lightbox is open.
- **CLS stays 0**: reveals start from transforms of elements that already occupy their space. Nothing is inserted or resized.
- **Budgets:**
  - JS at most 20 KB gzip total (today 27.1 KB);
  - Lighthouse mobile performance at least 95;
  - LCP at most 2.0s on the Lighthouse mobile profile (today 2.0–2.4s);
  - TBT 0 ms;
  - no long tasks over 50ms during the hero sequence.
- **Battery:** no infinite loops or ambient animation. After the hero sequence the page is fully idle until the user scrolls or interacts.

**Accessibility**

- `prefers-reduced-motion: reduce` shows final states instantly, keeps colour and focus feedback, keeps lightbox swipe without finger-follow, and reacts to live changes.
- **No content depends on JS.** Start states are applied only by JS and only below the fold. Without JS, or if the script fails, everything is visible, and the hero keeps its existing CSS fallback.
- Headings are never split into per-character spans. Line wrappers are presentational spans, so the accessible name is the plain heading text.
- Focus:
  - `:focus-visible` rings are always visible and never animated from invisible;
  - the menu and the lightbox keep the native `<dialog>` focus trap;
  - focus returns to the opener after the exit animation;
  - Esc always works, even mid-animation (it finishes the exit immediately).
- **Keyboard parity.** Every touch gesture has a keyboard or button equivalent: arrows and prev/next for swipe, Esc and × for drag-to-close.
- **Touch.** Hover effects are gated by `@media (hover: hover)`; `:active` gives tap feedback; targets are at least 44px; the lightbox image uses `touch-action` so vertical page scroll and pinch-zoom of the page aren't broken outside the image.
- **Screen readers.** Decorative SVGs (stroke, paw, ribbon, seal) are `aria-hidden`. The lightbox counter keeps `aria-live="polite"` if present; add it if not.

---

## 11. Mobile-specific interaction improvements

1. Fix the **stuck hover zoom** after a tap: gate it with `(hover: hover)` and add `:active` feedback instead.
2. **Lightbox finger-follow swipe** with resistance at the ends, and velocity or distance thresholds.
3. **Drag down to close** the lightbox, with the backdrop fading proportionally.
4. **Preload the neighbouring images** in the lightbox, so swiping never shows an empty frame on mobile data.
5. A **one-time shelf nudge** that teaches the horizontal swipe, replacing reliance on the "Povucite policu…" hint, which stays for clarity.
6. **Reviews and Bellissime as scroll-snap rows**, the same gesture as the gallery. The page gets about 2–2.5k px shorter at 360px.
7. A **burger-origin menu** with an animated exit and a burger-to-X morph. Menu links close the menu before scrolling (as now).
8. **Action bar:** respect `env(safe-area-inset-bottom)` on iPhones with a home indicator (check the current padding), and give its buttons `:active` press feedback.
9. **Vertical booking ribbon** on phones, so the steps read as a sequence.
10. The hero on phones keeps the same window-opens sequence and must reach an interactive CTA within 0.9s; verify on a throttled mid-range profile (Lighthouse "Moto G Power").

---

## 12. Implementation priority and estimated effort

Each phase is a separate commit series on `claude/tender-ride-8vjyts` with its own QA gate: `npm run check`, both builds plus `npm run qa`, Lighthouse mobile and desktop, and manual checks at 360, 390, 414, 768, 1024 and 1440.

| Phase                        | Scope                                                                                                                                                                                                                                                                                                 | Estimate  | Risk                                                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| **P1: foundation and fixes** | Switch to `motion/mini` and measure; gate hover by `(hover: hover)` plus `:active`; reduced-motion live listener; lightbox preload, exit, finger-follow swipe, drag-to-close and FLIP open/close; menu origin, exit and burger morph; the `reveal.ts` helper with headings (mask) and photos (unwrap) | ~14 h     | Medium: the lightbox gesture work needs real-device testing.                                                       |
| **P2: signature moments**    | S1 hero sequence, with an LCP before/after check; S2 shelf plank, tags and nudge; S3 polaroids, hand-drawn stroke and paw; button and icon microinteractions; sliding nav indicator; supporting reveals for lists, reviews, certificates, booking and contact                                         | ~12 h     | Low to medium. The tuning is subjective, so review on video.                                                       |
| **P3: composition**          | Mobile swipe rows (reviews, Bellissime); Bellissime asymmetric layout; About second photo (P110) as a polaroid plus framed certificates; Services arch echo; booking ribbon layout; awning edges; hero and Experience overlap                                                                         | ~12 h     | Medium: layout changes need careful responsive QA. P110 needs a 3:4 crop from the archive via `prepare-photos.py`. |
| **QA extension**             | Extend `tests/qa.mjs`: reduced motion leaves everything visible and static; no-JS shows all content; lightbox opens, drags, closes and returns focus; menu exit and focus return; nav indicator `aria-current`; no CLS from the reveals                                                               | ~3 h      | Low.                                                                                                               |
| **Total**                    |                                                                                                                                                                                                                                                                                                       | **~41 h** |                                                                                                                    |

**Recommended order:** P1 first. It fixes real defects and lays the groundwork, and it already makes the page feel more crafted. Then P2, and stop for review on a real phone. P3 changes layout, so it is the one to approve visually before building; a quick static mock of Bellissime and About first is advisable.

**Explicitly out of scope:** new libraries, a React integration, scroll-linked effects, a redesign of the palette, type or section order, and any new or edited photographs beyond cropping the already-approved P110.
