/**
 * Salon photographs ([ZIP], prepared by scripts/prepare-photos.py).
 * Dog names are the ones written on the salon's own posts. Alt text describes
 * what is visible; breeds are not named because they are not confirmed.
 *
 * TEMPORARY PREVIEW REDACTION — see docs/PREVIEW-NOTES.md.
 * No owner approval has been received yet for any customer photo/name, for
 * Melinda's portrait, or for Grom/Loki/Mica, so every one of those real
 * photos below is swapped for a generated on-brand placeholder graphic
 * (src/assets/placeholder/ph-*.jpg, the salon's own logo on a stripe field —
 * not a photo of any real person or animal), and every real name is replaced
 * with a generic label. The real imports are commented out, not deleted, so
 * this is a one-line-per-item revert (see docs/PREVIEW-NOTES.md for the exact
 * `git revert` command, which restores this whole file in one step anyway).
 */
import type { ImageMetadata } from "astro";

// import hugo from "../assets/photos/hugo.jpg";
// import kiki from "../assets/photos/kiki.jpg";
// import tedy from "../assets/photos/tedy.jpg";
// import benito from "../assets/photos/benito.jpg";
// import budy from "../assets/photos/budy.jpg";
// import kony from "../assets/photos/kony.jpg";
// import lily from "../assets/photos/lily.jpg";
import mila from "../assets/photos/mila.jpg"; // unused while reviewsEnabled=false (see reviews.ts)
// import oli from "../assets/photos/oli.jpg";
// import pipo from "../assets/photos/pipo.jpg";
// import pom from "../assets/photos/pom.jpg";
// import snow from "../assets/photos/snow.jpg";
// import toby from "../assets/photos/toby.jpg";
// import santos from "../assets/photos/santos.jpg";
// import foxy from "../assets/photos/foxy-blue.jpg";
// import melinda from "../assets/photos/melinda.jpg";
// import grom from "../assets/photos/grom.jpg";
// import loki from "../assets/photos/loki.jpg";
// import mica from "../assets/photos/mica.jpg";
import certVet from "../assets/photos/certifikat-veterina.jpg"; // unused: certificate list removed from About.astro for the preview
import certHit from "../assets/photos/certifikat-hit-dog.jpg"; // unused: certificate list removed from About.astro for the preview
// import cherry from "../assets/photos/cherry.jpg";

import ph1 from "../assets/placeholder/ph-1.jpg";
import ph2 from "../assets/placeholder/ph-2.jpg";
import ph3 from "../assets/placeholder/ph-3.jpg";
import ph4 from "../assets/placeholder/ph-4.jpg";
import ph5 from "../assets/placeholder/ph-5.jpg";
import ph6 from "../assets/placeholder/ph-6.jpg";
const ph = [ph1, ph2, ph3, ph4, ph5, ph6];

export interface Photo {
  src: ImageMetadata;
  name: string;
  alt: string;
}

const dog = (src: ImageMetadata, name: string, look: string): Photo => ({
  src,
  name,
  alt: `${name}, ${look}, nakon njege u salonu Bella`,
});

/** The hero window: a placeholder — Cherry's real photo awaits her owners' and Melinda's OK. */
export const hero = dog(ph[0]!, "Naš gost", "ljubimac");

/** Services: one tall portrait beside the menu (placeholder — Kiki's photo/name pending approval). */
export const services = {
  tall: dog(ph[1]!, "Gost", "ljubimac"),
};
/** Mila is the dog in the featured review; her portrait is never rendered while reviewsEnabled=false. */
export const reviewPhoto = dog(mila, "Mila", "bijelo-crni pas koji leži na stolu");
/** "Njega kod Melinde": placeholder — Benito's photo/name pending approval. */
export const contactPhoto: Photo = {
  src: ph[2]!,
  name: "Gost",
  alt: "Ljubimac na stolu za njegu (fotografija dolazi nakon odobrenja)",
};

/** The display counter (Vitrina): placeholders — all 12 dogs' photos/names pending owner approval. */
export const gallery: Photo[] = [
  dog(ph[0]!, "Gost 1", "ljubimac"),
  dog(ph[1]!, "Gost 2", "ljubimac"),
  dog(ph[2]!, "Gost 3", "ljubimac"),
  dog(ph[3]!, "Gost 4", "ljubimac"),
  dog(ph[4]!, "Gost 5", "ljubimac"),
  dog(ph[5]!, "Gost 6", "ljubimac"),
  dog(ph[0]!, "Gost 7", "ljubimac"),
  dog(ph[1]!, "Gost 8", "ljubimac"),
  dog(ph[2]!, "Gost 9", "ljubimac"),
  dog(ph[3]!, "Gost 10", "ljubimac"),
  dog(ph[4]!, "Gost 11", "ljubimac"),
  dog(ph[5]!, "Gost 12", "ljubimac"),
];

export const about = {
  /** Placeholder — Melinda's portrait, full name and certificates are pending her approval. */
  melinda: {
    src: ph[4]!,
    alt: "Fotografija osnivačice salona (dolazi nakon odobrenja)",
  } as const,
  certificates: [
    { src: certVet, alt: "Certifikat Veterina za groomere, Kelly Grooming Academy" },
    { src: certHit, alt: "Potvrda o sudjelovanju na seminaru HIT DOG" },
  ] as const,
};

/** Placeholder — Grom, Loki and Mica's photos/names/stories are pending Melinda's approval. */
export const pets = { grom: ph[3]!, loki: ph[4]!, mica: ph[5]! };
