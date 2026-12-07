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

export const aboutCopy = {
  title: "Bok, ja sam Melinda.",
  paragraphs: [
    "Moj svijet oduvijek su činile životinje. Uz njih sam odrasla, one su bile moj mir, moja radost i moje sigurno mjesto.",
    "Još kao dijete obećala sam si da ću jednoga dana imati psa. To obećanje ostvarilo se kad je u moj život stigao Grom, sibirski haski koji mi je promijenio srce i dom. Deset godina kasnije pridružile su nam se spašene mace, Loki i Mica.",
    "Životinje su me naučile nježnosti, strpljenju i bezuvjetnoj ljubavi. Nakon 20 godina rada s ljudima, život me napokon odveo tamo gdje sam oduvijek pripadala: u svijet njege kućnih ljubimaca, u kojem posao nije samo posao, nego poziv.",
    "Možda nisam postala veterinarka, kako je moja mama govorila, ali sam pronašla svoj način da svakodnevno budem uz životinje i pružim im sigurnost, brigu i ljubav.",
  ],
  closing:
    "Dobrodošli u Bella salon, moj mali svijet povjerenja i njege. Ovdje će vaši ljubimci uvijek biti na prvom mjestu.",
};

export const bellissime = {
  title: "Upoznajte moje Bellissime",
  pets: [
    {
      key: "grom",
      name: "Grom",
      who: "sibirski haski",
      role: "glavni zaštitar i najveća maza",
      text: "Ja sam Grom i dokaz da su godine samo broj. Razigran, dobroćudan i pun energije kao prvog dana. U Bellinom svijetu sve držim na oku, pogotovo svoje mačke. Velik sam, ali sam još veća maza.",
      alt: "Grom, sibirski haski plavih očiju, na kamenoj obali uz more",
    },
    {
      key: "loki",
      name: "Loki",
      who: "spašeni mačak",
      role: "Head of Chaos & Charm",
      text: "Ja sam Loki i službeno sam Head of Chaos & Charm. Znatiželjan, nestašan i uvijek spreman na igru. Kažu da sam uvijek u centru pažnje, a ja samo radim ono što najbolje znam: budem Loki.",
      alt: "Loki, sivo-bijeli prugasti mačak, leži na mekanom pokrivaču",
    },
    {
      key: "mica",
      name: "Mica",
      who: "spašena maca",
      role: "šefica nježnosti",
      text: "Zovem se Mica i predstavljam nježniju stranu Bella tima. Plaha sam i fina, i najradije sam s onima koji znaju cijeniti tišinu, mekane šapice i duga maženja. Ako Loki donosi zabavu, ja donosim mir.",
      alt: "Mica, prugasta mačka sa žutim ovratnikom u obliku cvijeta",
    },
  ],
  nameStory: {
    quote: "Gdje su moje ljepote!?",
    text: "Kad god se vratim kući, njih troje me dočekaju kao da sam im cijeli svijet. I svaki put im kažem isto. Upravo zato Bella: u tom imenu žive sva tri srca koja me prate u svaki novi korak. Bella je više od naziva salona, to je osjećaj doma koji dijelim s vašim ljubimcima.",
  },
};
