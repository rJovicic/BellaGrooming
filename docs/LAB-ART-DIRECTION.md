# Lab: art direction, "Portraits, printed."

Prototype: `/lab/redesign/` (isolated; not part of the live build). Photographs: `docs/LAB-ASSET-REPORT.md`.
Status: **direction approved by the owner; this is the refined prototype, awaiting approval before any production work.**

## 1. Diagnosis (why the previous page felt scattered)

- **One recipe, eight times.** Every section was a two-column grid with a 16 px-radius photo and a masked heading on one of five flat grounds. Nothing carried the eye from one section to the next.
- **No overlap, nothing crossing a section edge.** Each section was a closed box; the seams were straight cuts.
- **The hero was small** (a 76% arch in a 330 px box on a phone), and **the gallery was a shelf** of small rounded tiles with no focal point.
- **Little component variety**, and motion that was one kind of reveal everywhere.

## 2. Thesis (approved)

**Each animal is a portrait, presented like a printed photograph.** Straight-edged prints, paper borders, plain-text name tags, very large display type that may overlap a photograph but never sits on a face. Image-led and type-led scenes alternate, and every join between scenes is a designed overlap, not a cut.

Kept from the live brand: the chocolate / paper / blush tokens, Young Serif, Rethink Sans, the raspberry pill button, the ribbon, the script mark.

## 3. Decisions of this round (from the owner's brief)

| #   | Decision                                        | What was done                                                                                                            |
| --- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 7   | **Restrained genuine italic serif**             | **Fraunces Italic** (400), self-hosted. See section 4.                                                                   |
| 8   | **Arch retired as the dominant motif**          | No arch shape anywhere. It survives as the **real stone arch** of the salon in a photograph (the salon strip in About).  |
| 9   | **New navigation**                              | Section 5.                                                                                                               |
| 10  | **Services, bespoke editorial, no cards**       | Section 6.                                                                                                               |
| 11  | **No prices**                                   | None invented or shown. The live line "Cijenu i termin dogovaramo pozivom ili porukom." stays, with the WhatsApp action. |
| —   | **Complete journey**                            | Section 7.                                                                                                               |
| —   | **219 archive photos and 5 interiors reviewed** | `docs/LAB-ASSET-REPORT.md`: 9 added (4 Services, 2 Melinda, 3 salon), the rest kept in reserve or excluded with reasons. |

## 4. Typography: the italic accent

- **Test:** `/lab/type/` sets the same hero line, pull quote, tag and numerals in Young Serif alone and beside three genuine italics (Fraunces, Instrument Serif, Cormorant Garamond), with Croatian diacritics (č ć đ š ž). All three cover latin + latin-ext.
- **Chosen: Fraunces Italic.** It carries Young Serif's weight and softness at display size and still reads at 16 px captions. Instrument Serif is too narrow and thin next to Young Serif's heavy letters; Cormorant is too delicate and light, it looks like a different brand.
- **Never synthetic:** Young Serif has no italic, so `font-synthesis: none` is set on the lab; nothing is slanted artificially.
- **Where it is used** (one or two words, numerals, captions and one pull quote; never body text): the hero's second line "Puno ljubavi."; "napravljen" in the Services heading and the numerals 01–04; "Melinda." and the closing line (the longest italic run, about 110 characters) in About; "Bellissime" and the role captions in Family; "vlasnici" and the attributions in Reviews; "termina" and the step numerals in Booking; "Melindi" in Contact; the numerals in the menu.
- **Switch:** `?italic=off` renders the same page without the accent for comparison (screenshots in `docs/lab-redesign/v2/`).
- **Weight:** two files, latin about 23 KB and latin-ext about 21 KB; only the latin file is preloaded (it is used above the fold).
- **Open:** the italic is used in ten places. If it feels too present, the cheapest cut is the numerals (Booking, Services, menu) and the role captions.

## 5. Navigation

- **Desktop (≥ 900 px):** the five links in the bar (Naši gosti, Usluge, Melinda, Recenzije, Kontakt) plus the Termin pill. A thin line is drawn under the link of the section you are in and moves with the scroll. Over the hero the small logo is hidden (the hero's own big mark is the logo) and the links sit on the headline's left edge; they slide over when the logo takes its place.
- **Phone and tablet:** an "Izbornik" pill (paper pill, ink text, readable over any photograph) and the Termin pill. The menu is **purely typographic**: a native `<dialog>` that opens with the hero's own straight-edged shutter, then five large section names (Naši gosti, Usluge, Melinda, Recenzije, Kontakt) are set down one by one, each with a discreet italic numeral and a hairline, and no photographs, thumbnails or ornaments; the WhatsApp button and the phone number at the foot.
- **Accessibility:** native `<dialog>` (focus trap, inert background, Escape), `aria-expanded` and `aria-controls` on the button, focus returns to the button, 44 px targets, visible focus rings, reduced motion = no shutter and no stagger. A line closes the menu and then scrolls (smoothly, or instantly with reduced motion) to the section.
- **Tablet rotation:** if the viewport grows to desktop width the menu closes itself.

## 6. Services (bespoke, no cards, no prices)

The four real services, unchanged, as an editorial list:

- **Desktop:** four tall typographic rows (italic numeral, name in display type, the real description, a hairline between rows). A **sticky print** on the right changes with the row you are reading: by scroll, hover or keyboard focus. The swap is the hero's shutter again (a straight `clip-path` uncover with a small scale settle). Rows you are not reading step back to a softer ink (still above WCAG AA).
- **Phone:** the same four rows, each with its own print at its own size, side and ratio (72% / 86%, 3:4 / 4:5), alternating, so the list reads like a magazine spread. No hover, no tap needed.
- **Photographs:** cut (a sculpted poodle), bath (a white samoyed), paws (a bichon's paws over the table edge), cat (a tabby on the table). An editorial pairing, not a claim about a specific dog; no names, no captions.
- Ends with the real price line and the WhatsApp button.
- No JS: the first print is shown and every row is readable. Reduced motion: swaps are instant.

## 7. The complete journey and why this order

Hero → Statement → Wall → Experience → **Services** → **About** → **Family** → Reviews → **Booking** → **Contact** → footer.

- **Show, then explain.** Hero (the promise) and Statement (the pace of the work) are followed at once by the Wall (proof: real guests).
- **Method, then offer.** Experience says how Melinda works; Services then says what exactly you can book. The offer comes straight after the method, not after a long story.
- **Who, then why trust.** About and Family are the emotional middle: Melinda, the salon, the Bellissime.
- **Proof right before the action.** Reviews sit directly before Booking and Contact, so the last thing read before the call-to-action is what other owners say.
- **Grounds alternate:** choc → paper → paper-2 → (paper-2/choc straddle) → paper → blush → paper-2 → choc → paper → choc → footer.
- **Seams:** slide-over (hero → statement), straddle (Experience), ribbon rules between the others; each print overlaps its edge where it can.

| Scene      | Ground         | Led by       | Notes                                                                                                                                                                                          |
| ---------- | -------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero       | choc           | image        | Cherry full-height, Kiki overlap, the Bella mark as a graphic. First screen verified at 390×844, 360×740 and 360×640: headline and booking button always above the fold, one line.             |
| Statement  | paper          | type         | The real heading, Loki and Mica inline as word-sized photographs.                                                                                                                              |
| Wall       | paper-2        | image        | Hugo dominant; Budy second; ten supporting prints; desktop drift; phone swipe mosaic with counter; the shared-element viewer.                                                                  |
| Experience | paper-2 / choc | image + type | Benito straddles the ground change; the three real points.                                                                                                                                     |
| Services   | paper          | type         | Section 6.                                                                                                                                                                                     |
| About      | blush          | image        | Melinda hugging a dog, the certificate portrait overlapping; the real four paragraphs; the closing line as an italic pull quote between two prints of the salon.                               |
| Family     | paper-2        | image        | Grom, Loki, Mica as framed snapshots of three sizes and heights, their real words, the real name story.                                                                                        |
| Reviews    | choc           | type         | Large-type carousel (scroll-snap, keys, count, progress); italic attributions.                                                                                                                 |
| Booking    | paper          | type         | The three real steps with large numerals; one tall print of Melinda; two ways to book.                                                                                                         |
| Contact    | choc           | image        | The real neon Bella sign as a full-height print; the number as headline-size link; WhatsApp; mail, Instagram, Facebook, the map link. No street or hours (not published, as on the live page). |

## 8. The system (all in `src/lab/lab.css` and the scenes)

| Family             | Pieces                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- |
| **Buttons**        | Raspberry pill, outlined pill, underline-draw link, paper menu pill.                                                |
| **Image frames**   | `print` (straight edge), `framed` (paper border + soft shadow), `tag` (name or "Salon" as plain text on the print). |
| **Type**           | `display` (very large, tight), the italic accent (`.l-it`), tracked `label`, tabular numerals.                      |
| **Seams**          | slide-over, straddle, ribbon.                                                                                       |
| **Gallery**        | dominant print, satellites, drift, counter + progress, viewer.                                                      |
| **Editorial list** | numeral + name + text + hairline, with a sticky print (Services).                                                   |
| **Spreads**        | print + print + pull quote (About); three snapshots at three heights (Family).                                      |
| **Navigation**     | inline links with a marker; the typographic numbered menu.                                                          |
| **Testimonial**    | quote stage with progress rule.                                                                                     |
| **Brand mark**     | the script logo used large and cropped.                                                                             |

## 9. Interactions (each has a purpose, nothing else moves)

| Interaction                      | Purpose                                     | Tech                                                         |
| -------------------------------- | ------------------------------------------- | ------------------------------------------------------------ |
| Hero shutter + masked headline   | The photograph is uncovered once; identity  | CSS `clip-path`, once, no JS (the LCP image is never hidden) |
| Slide-over seam                  | Continuity between scenes                   | CSS scroll-driven animation under `@supports`                |
| Wall drift, hover dim            | Depth, orientation                          | CSS scroll-driven; pointer devices only                      |
| Phone swipe mosaic + counter     | Navigate 12 photos                          | native `scroll-snap` + ~40 lines                             |
| Shared-element viewer            | Spatial continuity                          | existing `lightbox.ts`, reused unchanged                     |
| Menu shutter + staggered lines   | The menu is part of the page, not a drawer  | CSS `clip-path` + native `<dialog>`                          |
| Marker under the current link    | Where am I                                  | scroll position, one rAF handler                             |
| Services sticky print            | The list and the photograph are one reading | CSS shutter, driven by scroll / hover / focus                |
| Testimonial carousel             | Reading pace                                | native `scroll-snap` + ~60 lines                             |
| Masked line reveals, unwrap, set | Typographic rhythm                          | existing `reveal.ts`, reused unchanged                       |

No React, no library, no Motion: browser features only.

## 10. References (A–D boards): what was taken, what was not

| Board                  | Taken                                                            | Not taken                                   |
| ---------------------- | ---------------------------------------------------------------- | ------------------------------------------- |
| A: editorial hero      | Scale of type and photograph on the first screen                 | Text across the animal's face               |
| B: editorial gallery   | Dominant + supporting prints, mixed proportions, overlap         | Side text column                            |
| C: Framer interactions | Masked type, shared element, snap carousels, scroll-linked seams | Cursor effects, tilt, parallax-everything   |
| D: boutique identity   | Oversized serif, warm paper                                      | The AI/stock dogs and salons: **none used** |

## 11. Alternatives rejected

- **A landscape, full-bleed hero** (needs landscape photographs; cropping would cut animals).
- **One pinned horizontal-scroll story** (fragile on iOS, breaks back/keyboard expectations, hides content).
- **Services as cards or a table** (the owner's own "no"), and **Services as an accordion** (hides the descriptions behind a tap for no gain).
- **A hamburger on desktop** (five links fit; hiding them costs bookings).

## 12. Accessibility, performance, fallbacks

- `prefers-reduced-motion` is read live; with it on nothing is hidden and nothing animates. No-JS shows every scene (tiles are real buttons, the carousel scrolls, the first service print is shown, the menu pill simply does nothing but the desktop links and the Termin pill work).
- One `h1`, labelled sections, native `<dialog>` for the menu and the viewer, carousel with `aria-roledescription` and keys (arrows, Home, End).
- Photographs through `astro:assets` (AVIF/WebP), hero eager with high fetch priority, the rest lazy, every frame has an aspect ratio (CLS 0 in `npm run lab:qa`).
- Scroll-driven effects need Chrome 115+ / Safari 26; elsewhere the composition is static and complete.
- **Limits:** checked in headless Chromium only. **Not seen on a real iPhone or in Safari.** The menu `<dialog>` and the scroll effects are the parts most worth a device test.

## 13. Remaining decisions for the owner

1. Approve the refined prototype (or say what to change). No production work starts before that.
2. Italic: keep at ten places, or cut to the headline words and the pull quote.
3. Services photographs: accept the four pairings, or swap (reserve photos are listed in the asset report).
4. Names for more dogs, so the Wall can grow (asset report).
5. Grom in the Family scene: keep, or leave him out (his beach photograph is the odd one in colour).
6. Contact: confirm whether a street address and opening hours may be published (the page shows neither).
7. Proposed production order: tokens + italic font + navigation → hero → Wall + viewer (retire the shelf here) → seams + Statement → Services → About + Family → Reviews → Booking + Contact. Each step is shippable on its own; the live gallery stays until the Wall step.
