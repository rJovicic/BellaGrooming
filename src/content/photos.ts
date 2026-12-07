/**
 * Salon photographs, approved by the owner for the website.
 * The 16 named dogs are cropped from the owner's own camera originals
 * (iCloud export, Dec 2026) by `scripts/prepare-photos.py --originals`:
 * crop + re-encode only, no retouching. Each name is the one on the salon's
 * own post of that exact photo (matched image-to-image, see
 * docs/PHOTO-INVENTORY.md). Melinda, Grom, Loki, Mica and the certificates
 * are not in that export and keep their earlier, owner-supplied files.
 * Alt text describes what is visible; breeds are not named because they are
 * not confirmed.
 */
import type { ImageMetadata } from "astro";

import hugo from "../assets/photos/hugo.jpg";
import kiki from "../assets/photos/kiki.jpg";
import tedy from "../assets/photos/tedy.jpg";
import benito from "../assets/photos/benito.jpg";
import budy from "../assets/photos/budy.jpg";
import kony from "../assets/photos/kony.jpg";
import lily from "../assets/photos/lily.jpg";
import mila from "../assets/photos/mila.jpg";
import oli from "../assets/photos/oli.jpg";
import pipo from "../assets/photos/pipo.jpg";
import pom from "../assets/photos/pom.jpg";
import snow from "../assets/photos/snow.jpg";
import toby from "../assets/photos/toby.jpg";
import santos from "../assets/photos/santos.jpg";
import foxy from "../assets/photos/foxy-blue.jpg";
import melinda from "../assets/photos/melinda.jpg";
import grom from "../assets/photos/grom.jpg";
import loki from "../assets/photos/loki.jpg";
import mica from "../assets/photos/mica.jpg";
import certVet from "../assets/photos/certifikat-veterina.jpg";
import certHit from "../assets/photos/certifikat-hit-dog.jpg";
import cherry from "../assets/photos/cherry.jpg";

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

/** The hero window: Cherry, in her own photo, uncut. */
export const hero = dog(cherry, "Cherry", "riđi kovrčavi pas mekane, raščešljane dlake");

/** Services: one tall portrait beside the menu. */
export const services = {
  tall: dog(kiki, "Kiki", "bijeli kovrčavi pas s oblikovanim ušima i šapama"),
};
/** Mila is the dog in the featured review, so her portrait sits beside it. */
export const reviewPhoto = dog(mila, "Mila", "bijelo-crni pas koji leži na stolu");
/** "Njega kod Melinde": Benito gives Melinda his paw. */
export const contactPhoto: Photo = {
  src: benito,
  name: "Benito",
  alt: "Benito, crni kovrčavi pas, pruža šapu Melindi na stolu za šišanje",
};

/** The display counter (Vitrina), two shelves in reading order. Hugo leads as the large portrait. */
export const gallery: Photo[] = [
  dog(hugo, "Hugo", "smeđi kovrčavi pas s okruglo oblikovanom frizurom"),
  dog(kony, "Kony", "mali bijeli pas nasmiješene njuške"),
  dog(santos, "Santos", "svijetlosmeđi kovrčavi pas s leptir-mašnom"),
  dog(lily, "Lily", "crno-bijeli pas s dugim ušima"),
  dog(pom, "Pom", "riđe-bijeli pas guste dlake i šiljastih ušiju"),
  dog(tedy, "Tedy", "bijeli kovrčavi pas okrugle glave"),
  dog(budy, "Budy", "svijetli pas šiljastih ušiju"),
  dog(snow, "Snow", "bijeli pas koji leži na stolu"),
  dog(oli, "Oli", "mali pas s ružičastom ogrlicom"),
  dog(toby, "Toby", "bijeli pas okrugle frizure"),
  dog(pipo, "Pipo", "bijelo-sivi pas s dugim ušima"),
  dog(foxy, "Foxy Blue", "crno-bijeli pas s mrljama na prsima"),
];

export const about = {
  melinda: {
    src: melinda,
    alt: "Melinda Ademi u salonu drži bijelog psa i svoj certifikat, iza nje zid s diplomama",
  } as const,
  certificates: [
    { src: certVet, alt: "Certifikat Veterina za groomere, Kelly Grooming Academy" },
    { src: certHit, alt: "Potvrda o sudjelovanju na seminaru HIT DOG" },
  ] as const,
};

export const pets = { grom, loki, mica };
