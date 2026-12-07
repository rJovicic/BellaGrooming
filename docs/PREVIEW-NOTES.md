# Temporary public preview: superseded

> **Status (7 Dec 2026): superseded.** The owner approved the photos and content. Redaction commit `769b811` was reverted in `d33da81`, and the real build, with new photos from the owner's originals, now lives on `claude/tender-ride-8vjyts` (see `docs/HANDOFF-REDESIGN.md` §13).
>
> **To bring the redacted preview back** (for example, if an approval is withdrawn), run `git revert d33da81 --no-edit` and then `node scripts/make-social.mjs --preview`. Note that `--preview` itself comes back with that revert. To restore one file only: `git checkout 7ac459c -- <file>`.
>
> The rest of this file describes the preview as it was.

**This is not the launch.** This build exists only so you can look at the finished layout, typography, animations and page structure on a real phone, on a real public URL, before Melinda has approved anything. Every piece of content that needs her written OK (`docs/OWNER-APPROVAL.md`) has been swapped for an honest, on-brand placeholder or hidden outright. Nothing has been invented in its place.

The full, real build — with every real photo, name, review and the AURI credit, exactly as it was ready for final approval — is untouched in git history at commit `d6f5cea` (docs on top at `8b8d830`). This preview is one extra commit on `claude/tender-ride-8vjyts`, not a new design, and not a replacement for that work.

## What this build hides, and how

| Real content                                                                                                                    | What the preview shows instead                                                                                                                                          | Mechanism                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 16 dog photos + names (Cherry, Hugo, Kony, Santos, Lily, Pom, Tedy, Budy, Snow, Oli, Toby, Pipo, Foxy Blue, Kiki, Benito, Mila) | A generated placeholder graphic (the salon's own logo on a striped field — not a photo of any real animal) and a generic label ("Gost 1"…"Gost 12", "Naš gost", "Gost") | `src/content/photos.ts`: real imports commented out, `src`/`name`/`alt` swapped to placeholders                               |
| Melinda's portrait, full name, certificates                                                                                     | A placeholder graphic, caption "Osnivačica salona Bella" (no name), no certificate list                                                                                 | `src/content/photos.ts`, `src/components/About.astro`                                                                         |
| Her personal bio (4 paragraphs + closing quote)                                                                                 | One short, honest note: "Ovaj dio stranice (osobna priča osnivačice) još čeka njezinu potvrdu teksta i fotografije prije objave. Uskoro stiže."                         | `src/content/copy.ts` (`aboutCopy`)                                                                                           |
| Grom, Loki, Mica: photos, names, roles, bios                                                                                    | Placeholder graphics, generic labels ("Ljubimac 1/2/3"), no role/bio text                                                                                               | `src/content/photos.ts`, `src/content/copy.ts` (`bellissime`)                                                                 |
| "Zašto Bella" name-story quote                                                                                                  | One shared honest note in the same spot                                                                                                                                 | `src/content/copy.ts` (`bellissime.nameStory`)                                                                                |
| All 5 reviews (text, source, Mila's photo)                                                                                      | Nothing — the whole block is hidden                                                                                                                                     | `src/content/reviews.ts`: `reviewsEnabled = false` (the mechanism already built for this; `Experience.astro` was not touched) |
| "Izrada weba: AURI DIGITAL" footer credit                                                                                       | Nothing                                                                                                                                                                 | `src/components/Footer.astro`                                                                                                 |
| OG/share image (showed Cherry's real photo)                                                                                     | A logo-only share image                                                                                                                                                 | `scripts/make-social.mjs --preview` (new flag; default no-flag behavior unchanged)                                            |
| JSON-LD `founder` (her full name)                                                                                               | Omitted                                                                                                                                                                 | `src/layouts/Base.astro`                                                                                                      |
| og:image:alt (named Cherry)                                                                                                     | Generic business description                                                                                                                                            | `src/layouts/Base.astro`                                                                                                      |

**Also added, specific to this preview, not a redaction of anything:**

- `<meta name="robots" content="noindex, nofollow">` and `robots.txt: Disallow: /`, so search engines don't index placeholder content.
- A small banner at the top of the page: "Pregled prije odobrenja vlasnice — fotografije i tekst još nisu konačni." (`src/components/PreviewBanner.astro`, one new file + one import line in `src/pages/index.astro`).

**Nothing else changed.** Design, layout, typography, colour tokens, animations, page/section order and count, the booking/contact flow, and all generic marketing copy (hero tagline, "Njega bez žurbe" points, service descriptions, booking steps, buttons, the WhatsApp prefill) are exactly as they were in the full build — none of that is in the owner-approval blocker list.

## Why some QA checks "fail" here — on purpose

`npm run qa` is written to validate the **real, final content**. On this preview it reports **46/49**, failing exactly 3 checks, and only these 3:

- "five owners' reviews shown" — 0 (reviews are hidden, as intended)
- "Melinda's full story (four paragraphs)" — 1 (replaced by the one honest placeholder paragraph, as intended)
- "name story quote present" — (the quote is empty, as intended)

Every other check passes, including axe (0 violations at both widths, after adding `role="region"` to the banner), links, menu, lightbox, action bar, reduced motion, no-JS, skip link, focus rings, and the gallery name-tag/shelf checks (now against the generic labels).

Lighthouse: **mobile 99/100/100/66, desktop 100/100/100/66** (median of 3). The only point lost anywhere is SEO's `is-crawlable` check, because of the intentional `noindex` tag — everything else matches the approved build's scores.

Verified: the built `dist/` output contains **zero** occurrences of any real name (Cherry, Hugo, Kony, Santos, Lily, Pom, Tedy, Budy, Snow, Oli, Toby, Pipo, Foxy Blue, Kiki, Benito, Mila, Melinda Ademi, Grom, Loki, Mica), no review text, and no "AURI DIGITAL" — checked with a grep over every HTML/XML/TXT/JSON/CSS/JS file in the build.

## How to restore the real, full build

This redaction is **one commit**. Reverting it is one command:

```bash
git revert 769b811 --no-edit
git push
```

That restores every file to exactly its state at `8b8d830` (the full, approved-but-unconfirmed build). It does not touch `main`, does not rewrite history, and keeps this preview's commit in the log for the record.

After reverting, also regenerate the real OG image (the revert restores the script's default behavior, but the image file itself should be rebuilt from the real photo):

```bash
node scripts/make-social.mjs
git add src/assets/social/og.jpg
git commit -m "Restore the real OG image after the preview revert"
git push
```

Then re-run the full checks before anything is redeployed:

```bash
npm run check
npm run build && npm run qa
BASE_PATH=/ npm run build && BASE_PATH=/ npm run qa
```

If the site was redeployed while this preview was live, redeploy again after reverting (Actions → Deploy to GitHub Pages → Run workflow, from `claude/tender-ride-8vjyts`) so the public URL shows the real build again — or the real build, once approved for launch.

## What this preview is not

- Not a launch. It is not indexed, and it says so on the page itself.
- Not a new design or a redesign — the Slastičarnica direction, layout and system are unchanged.
- Not a substitute for Melinda's approval — nothing here is marked approved, and `docs/OWNER-APPROVAL.md` is unaffected by this commit.
