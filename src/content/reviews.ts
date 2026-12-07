/**
 * Client reviews, transcribed word for word from the salon's own review
 * graphics (Recenzija 1–10). Authors are not named on the originals, so each
 * quote is attributed to the pet it mentions.
 *
 * [OWNER] Confirm where these were first written (Google, Facebook, messages)
 * and that they may be published. Set `enabled` to false to hide the section.
 *
 * TEMPORARY PREVIEW REDACTION — see docs/PREVIEW-NOTES.md. Set back to `true`
 * once Melinda confirms source + permission (docs/OWNER-APPROVAL.md item 3).
 */
export const reviewsEnabled = false;

export interface Review {
  text: string;
  about: string;
}

export const featured: Review = {
  text: "Melinda je zaista izuzetna groomerica i osoba kojoj bez razmišljanja povjeravamo našu Milu. Od prvog dolaska vidi se koliko radi s ljubavlju, strpljenjem i istinskom pažnjom prema psima. Mila joj se svaki put iskreno razveseli, što nam je najbolji pokazatelj koliko se kod nje osjeća sigurno i opušteno.",
  about: "o Mili",
};

export const reviews: Review[] = [
  {
    text: "Jako lijepo iskustvo u salonu. Došli smo s dvije dugodlake mace, a teta Melinda je bila jako nježna, strpljiva i pažljiva s njima. Sve je prošlo mirno, a mace su na kraju bile uredne i sređene.",
    about: "o dvije dugodlake mace",
  },
  {
    text: "Posebno me je oduševilo što je naša Tesa bila jako mirna kad sam se vratila po nju. Sjedila je Melindi u krilu, sunčala se i promatrala… Preporuka svima.",
    about: "o Tesi",
  },
  {
    text: "Imam velikog kraljevskog pudla i prvi put sam bila u salonu za pse Bella u Poreču. I iskreno vam kažem – moj pas nikada nije imao bolju frizuru. Uši, nokti – sve je bilo odrađeno. I najvažnije: moj pas je rado dolazio!",
    about: "o kraljevskom pudlu",
  },
  {
    text: "Bila sam sa svojim maltezerom, a ranije sam imala loše iskustvo kod drugog groomera, pa sam bila malo zabrinuta. Srećom, potpuno bez razloga. Dobila sam ga natrag lijepo uređenog i njegovanog.",
    about: "o maltezeru",
  },
];
