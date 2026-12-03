/**
 * Every business fact on the site comes from this file.
 *
 * Source key used in comments:
 *   [ZIP]   assets supplied by the salon (Kontakt.png, certificates, logo)
 *   [DOCX]  Text_bella.docx, written by the owner
 *   [REG]   public business register entry (search result, not the salon address)
 *   [OWNER] still to be confirmed by the owner — see docs/OWNER-CHECKLIST.md
 *
 * Fields set to `null` are unknown and are simply not rendered.
 */

export const business = {
  name: "Bella",
  tagline: "Salon za njegu ljubimaca", // [ZIP] logo
  legalName: "Bella, obrt za šišanje i njegu kućnih ljubimaca", // [REG]
  owner: "Melinda Ademi", // [ZIP] certificates, reviews
  town: "Poreč",
  region: "Istra",

  phone: {
    display: "097 673 0118", // [ZIP] Kontakt.png
    e164: "+385976730118",
  },
  whatsapp: "385976730118", // [ZIP] Kontakt.png — same number
  email: "groomingsalonbella@gmail.com", // [ZIP] Kontakt.png

  social: {
    instagram: "https://www.instagram.com/bella_groomingsalonporec",
    facebook: "https://www.facebook.com/bellagroomingsalon",
  },

  /** Google Maps / Business Profile link supplied with the brief. */
  mapsUrl: "https://share.google/UPfU0piBLx2JTOoeW",

  /** [OWNER] street address of the salon — shown only once confirmed. */
  street: null as string | null,
  /** [OWNER] opening hours — shown only once confirmed. */
  hours: null as string | null,

  credentials: [
    // [ZIP] Certifikat 2.jpg
    { title: "Veterina za groomere", by: "Kelly Grooming Academy", where: "Pula", year: 2025 },
    // [ZIP] Certifikat.jpg
    { title: "Seminar HIT DOG", by: null, where: "Zagreb", year: 2026 },
  ],

  /** Discreet credit in the footer — [OWNER] approval pending. */
  credit: { label: "AURI DIGITAL", url: null as string | null },
} as const;

export const links = {
  tel: `tel:${business.phone.e164}`,
  whatsapp: `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    "Pozdrav! Želio/željela bih dogovoriti termin za svog ljubimca.",
  )}`,
  mail: `mailto:${business.email}`,
};
