# Product

<!-- impeccable:product-schema 1 -->

<!--
Written from the "Creative reset & complete redesign" brief and the repository's content files.
The brief asked for no unnecessary questions, so Impeccable's interview round was not run.
Lines marked (inferred) come from the brief and repository rather than a confirmed answer.
-->

## Platform

web

## Users

- **Primary:** dog owners (and some cat owners) in and around Poreč, Istria, looking for someone they can trust with their pet. They usually find the salon on a phone, from Instagram, Facebook, Google Maps or a friend's recommendation, and want to know three things fast: who will handle my pet, is the work good, how do I book. (inferred)
- **Secondary:** returning clients looking for the phone number or WhatsApp link. (inferred)

## Product Purpose

Bella is a one-person grooming salon run by Melinda Ademi in Poreč. The website introduces Melinda and her work, shows real pets she has groomed, lists the services, and makes it effortless to book by phone or WhatsApp. Success: a first-time owner leaves thinking "my dog would be in good hands here" and sends a message.

## Positioning

A small, personal salon where one person who has loved animals all her life looks after every pet herself, calmly and without rush. Her own story (Grom the husky, the rescued cats Loki and Mica, twenty years working with people before this calling) is the thing a neighbouring salon cannot copy.

## Operating Context

- Booking happens by phone call or WhatsApp; there is no online booking system.
- The salon's photos are taken on the same grooming table, with a pink grooming loop, after each groom.
- The owner posts on Instagram and Facebook.

## Capabilities and Constraints

- Static Astro site on GitHub Pages (`/BellaGrooming/` base path, plus a root build for a future custom domain). No server, no paid services, no Cloudflare, no DNS or domain changes.
- Language: Croatian. Diacritics (č ć đ š ž) must render in every face.
- Services shown: Šišanje i oblikovanje, Kupanje i njega dlake, Nokti i uši, Njega mačaka. No prices on the site.
- Undecided (owner): street address, opening hours, price policy, whether the service list is complete, service limits.

## Brand Commitments

- Name: **Bella**, "Salon za njegu ljubimaca". The supplied logo (script "Bella" with a paw) is the brand mark.
- Core message from the brief: "Malo njege. Puno ljubavi."
- Character from the brief: a warm boutique studio, a charming European neighbourhood salon, dogs treated as family. Not a fashion magazine, not a luxury hotel, not a generic pet template.

## Evidence on Hand

- `src/assets/photos/`: 16 client dogs photographed after grooming, with names; Melinda's portrait with a Maltese and her certificate; Benito with Melinda's hand; Grom, Loki and Mica (small images).
- Two certificates: "Veterina za groomere" (Kelly Grooming Academy, Pula, 2025) and "Seminar HIT DOG" (Zagreb, 2026).
- Five client reviews, transcribed from the owner's review graphics (`src/content/reviews.ts`); source and consent pending.
- Melinda's own text (`Text_bella.docx`), in `src/content/copy.ts`.
- Absent, never to be invented: before/after photos, photos of the salon interior or of Melinda working, prices, hours, street address, awards, other testimonials.

## Product Principles

1. The person is the product: Melinda and her care lead, the salon follows.
2. Show, don't claim: real pets with their names are the proof.
3. Booking is one tap away on every screen, by phone or WhatsApp.
4. Honest about what exists: no stock dogs, no invented facts.

## Accessibility & Inclusion

WCAG 2.2 AA. Many visitors are on phones outdoors; text must hold contrast in daylight, and touch targets must be comfortable. Reduced motion respected.
