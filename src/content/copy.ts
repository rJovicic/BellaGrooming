/**
 * Page copy (Croatian). The "O meni" and "Bellissime" texts are the owner's own
 * words from Text_bella.docx, lightly edited: emojis removed, the salon now in
 * present tense ("budućeg salona" → "salona"). [OWNER] to approve the edits.
 */

/** [OWNER] to approve: the hero line is the brief's message; the lead is written from the site's facts. */
export const heroCopy = {
  title: ["Malo njege.", "Puno ljubavi."],
  lead: "Bella je mali salon za njegu pasa i mačaka u Poreču. Melinda se brine o svakom ljubimcu, mirno i bez žurbe, i vraća vam ga urednog i mirisnog.",
  primary: "Dogovorite termin na WhatsAppu",
};

/** "Njega kod Melinde": written for the site from Melinda's text and the reviews. [OWNER] to approve. */
export const experienceCopy = {
  title: "Njega bez žurbe, s puno strpljenja",
  lead: "Ljubimac kod Melinde ima vremena da se opusti. Tek kad se osjeća sigurno, počinje njega.",
  points: [
    {
      title: "Polako i nježno",
      text: "Bez žurbe i gužve. Vlasnici u recenzijama najčešće pišu da je bila nježna, strpljiva i pažljiva.",
    },
    {
      title: "Po mjeri dlake i naravi",
      text: "Frizura i njega kakvu traže dlaka, pasmina i narav vašeg ljubimca, uz vaše želje.",
    },
    {
      title: "Natrag uredan i mirisan",
      text: "Ošišan, okupan i raščešljan, s urednim noktima i čistim ušima.",
    },
  ],
  reviewsTitle: "Što kažu vlasnici",
};

/** The display counter. [OWNER] to approve. */
export const galleryCopy = {
  title: "Naši mali gosti",
  lead: "Svaki od njih bio je kod nas na njezi. Imena su njihova, fotografije su iz salona.",
};

/** How booking works, from the facts on the site (phone, WhatsApp, one pet per appointment). [OWNER] to confirm. */
export const bookingSteps = [
  { title: "Javite se", text: "Nazovite ili pošaljite poruku na WhatsApp." },
  {
    title: "Dogovorimo termin",
    text: "Zajedno nađemo termin koji odgovara vama i vašem ljubimcu.",
  },
  {
    title: "Ljubimac dolazi na svoj termin",
    text: "Bez žurbe i gužve: njega kakvu traže njegova dlaka i narav.",
  },
];

/** Only the work the salon's reviews and posts show. [OWNER] to confirm the list. */
export const serviceList = [
  {
    name: "Šišanje i oblikovanje",
    text: "Frizura po mjeri ljubimca: prema dlaci, pasmini i vašim željama.",
  },
  {
    name: "Kupanje i njega dlake",
    text: "Kupanje, sušenje i raščešljavanje, uz proizvode koji ugodno mirišu.",
  },
  {
    name: "Nokti i uši",
    text: "Skraćivanje noktiju i čišćenje ušiju, mirno i bez žurbe.",
  },
  {
    name: "Njega mačaka",
    text: "Dobrodošle su i mace, i one dugodlake.",
  },
];

/**
 * TEMPORARY PREVIEW REDACTION — see docs/PREVIEW-NOTES.md.
 * Her real introduction (title, 4 paragraphs, closing quote) is personal story
 * content pending her approval (docs/OWNER-APPROVAL.md item 2), so it is
 * replaced with one short, honest, non-biographical placeholder note here —
 * nothing below is invented as a substitute biography.
 */
export const aboutCopy = {
  title: "Upoznajte osnivačicu salona",
  paragraphs: [
    "Ovaj dio stranice (osobna priča osnivačice) još čeka njezinu potvrdu teksta i fotografije prije objave. Uskoro stiže.",
  ],
  closing: "",
};

/**
 * TEMPORARY PREVIEW REDACTION — see docs/PREVIEW-NOTES.md.
 * The three pets' real names/roles/bios and the "Zašto Bella" name-story are
 * personal content pending Melinda's approval (docs/OWNER-APPROVAL.md item 2),
 * so each card carries only a generic placeholder label, and the name-story
 * quote is replaced by one shared, honest placeholder note — nothing here is
 * an invented substitute story.
 */
export const bellissime = {
  title: "Upoznajte moje Bellissime",
  pets: [
    {
      key: "grom",
      name: "Ljubimac 1",
      who: "",
      role: "",
      text: "",
      alt: "Ljubimac (fotografija dolazi nakon odobrenja)",
    },
    {
      key: "loki",
      name: "Ljubimac 2",
      who: "",
      role: "",
      text: "",
      alt: "Ljubimac (fotografija dolazi nakon odobrenja)",
    },
    {
      key: "mica",
      name: "Ljubimac 3",
      who: "",
      role: "",
      text: "",
      alt: "Ljubimac (fotografija dolazi nakon odobrenja)",
    },
  ],
  nameStory: {
    quote: "",
    text: "Ovaj dio stranice (Melindini ljubimci i priča o imenu salona) priprema se dok čekamo njezinu potvrdu teksta i fotografija.",
  },
};
