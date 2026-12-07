# Bella: owner approval stage

**The site is frozen.** It is the build at commit `d6f5cea` on `claude/tender-ride-8vjyts`. No design, copy or code changes are made until Melinda answers. Then only the changes her answers require are made.

**Status (7 Dec 2026):** the photos and their content are marked **Approved\***. Everything else stays **Unconfirmed**.

\* Approved means the project owner wrote on 7 Dec 2026 that "Vlasnica je odobrila korištenje fotografija i pripadajućeg sadržaja za web stranicu". The approval came through the project owner, not as Melinda's own written answer. If her written OK turns up, file it here. Items not explicitly covered (3b, 5b, 5c) stay Unconfirmed.

**Attachments to send with the message:**

- 7 phone screenshots of the current build.
- They are in `qa-output/owner/bella-web-1.jpg` … `bella-web-7.jpg`. That folder is gitignored; regenerate the screenshots from the build if needed.

This message replaces the older formal letter in `docs/OWNER-CHECKLIST.md`. That letter stays there as a reference for the optional business details.

---

## 1. Message to Melinda (Croatian, ready to send)

Bok Melinda! 😊

Web za Bellu je gotov! Prije nego što ga objavimo, trebamo tvoj OK za nekoliko stvari. Uz poruku šaljem i 7 slika stranice s mobitela, da vidiš kako sve izgleda.

Najlakše ti je odgovoriti kratko, po brojevima, npr. „1 da, 2 da, 3a da…“. Ako nešto ne želiš ili bi htjela drugačije, slobodno reci. Sve se može maknuti ili promijeniti, bez ikakvog problema.

**1. Fotografije pasa s imenima**
Na webu su fotografije tvojih malih klijenata s njihovim imenima:

- naslovnica: Cherry
- galerija: Hugo, Kony, Santos, Lily, Pom, Tedy, Budy, Snow, Oli, Toby, Pipo i Foxy Blue
- ostatak stranice: Kiki, Mila i Benito

Jesu li vlasnici suglasni da se objave fotografije i imena njihovih ljubimaca? Ako za nekoga nisi sigurna, samo napiši ime. Maknut ćemo fotografiju ili samo ime, kako ti kažeš.

**2. Tvoja fotografija i tvoji ljubimci**
U dijelu „Bok, ja sam Melinda.“ su tvoja fotografija s maltezerom, tvoje ime i prezime te slike tvoja dva certifikata. U dijelu „Upoznajte moje Bellissime“ su Grom, Loki i Mica. Je li ti to u redu?

**3. Recenzije**
Na webu je 5 recenzija, prepisanih doslovno s tvojih slika „Recenzija“: o Mili, o dvije dugodlake mace, o Tesi, o kraljevskom pudlu i o maltezeru.
a) Jesu li sve od stvarnih klijenata?
b) Odakle su? Google, Facebook, Instagram ili poruke?
c) Smijemo li ih objaviti? Ako za neku nisi sigurna, reci koju pa ćemo je izostaviti.

**4. Potpis izrade**
Na samom dnu stranice sitno piše „Izrada weba: AURI DIGITAL“. Je li ti to u redu?

**5. Tekstovi**
a) Tvoj tekst o sebi i o Gromu, Lokiju i Mici je na webu skoro isti kao u tvom dokumentu. Samo je prebačen u sadašnje vrijeme, jer salon sada radi, i maknuti su emotikoni. Pročitaj ga, molim te, na slikama.
b) Kratki tekstovi su napisani za web, prema tvom tekstu, recenzijama i objavama. Najvažniji su:

- naslov: „Malo njege. Puno ljubavi.“
- uvod: „Bella je mali salon za njegu pasa i mačaka u Poreču. Melinda se brine o svakom ljubimcu, mirno i bez žurbe, i vraća vam ga urednog i mirisnog.“
- „Njega bez žurbe, s puno strpljenja“ i tri točke ispod: Polako i nježno, Po mjeri dlake i naravi, Natrag uredan i mirisan
- usluge: „Mali izbor, napravljen s pažnjom“, a ispod Šišanje i oblikovanje, Kupanje i njega dlake, Nokti i uši te Njega mačaka. Je li popis točan?
- „Cijenu i termin dogovaramo pozivom ili porukom.“
- „Kako do termina“ u tri koraka: Javite se, Dogovorimo termin, Ljubimac dolazi na svoj termin
- Grom „glavni zaštitar i najveća maza“, Loki „Head of Chaos & Charm“, Mica „šefica nježnosti“

c) Gumbi i poruka: na gumbima piše „Dogovorite termin na WhatsAppu“ i „Nazovite“. Kad netko klikne na WhatsApp, poruka mu je već upisana: „Pozdrav Melinda! Molim termin za njegu ljubimca.“

Sve ostale naslove i natpise vidiš na slikama. Ako bi nešto htjela reći drugačije, samo napiši kako i promijenit ćemo.

**I dva pitanja na koja samo ti znaš odgovor:**

6. Kako izgleda prvi dolazak u salon? Na primjer, koliko otprilike traje, treba li nešto ponijeti i kako se ljubimac upozna s tobom.
7. Mogu li vlasnici ostati s ljubimcem dok traje njega?

Vlasnici to često pitaju pa bismo to rado dodali, ali web može ići van i bez toga.

Kad stigneš, dobro bi došli i adresa salona, radno vrijeme, eventualna ograničenja (veličina psa, cijepljenje i sl.) te originalne fotografije bez logotipa. Ništa od toga nije potrebno za objavu.

Za odgovor možeš samo kopirati ovo i dopisati:

1 –
2 –
3a – 3b – 3c –
4 –
5a – 5b – 5c –
6 –
7 –

Hvala ti puno! 🐾

---

## 2. Internal response tracking

Fill in her answer exactly as given, with the date and where it is kept: the WhatsApp chat, an e-mail or a call note. **Only her explicit answer changes a status.** A missing answer stays _Unconfirmed_.

**Allowed statuses:**

- _Unconfirmed_;
- _Approved_;
- _Declined: change needed_;
- _Approved with changes_.

### Launch-blocking items (1–5)

| #   | Item                                                         | Her answer (verbatim) | Date / source | Status      | If yes      | If no: what to change                                                                                                                          |
| --- | ------------------------------------------------------------ | --------------------- | ------------- | ----------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Dog photos with names (16 dogs; per dog below)               |                       |               | Approved*   | Nothing     | See the per-dog table                                                                                                                          |
| 2   | Her portrait, full name, 2 certificates; Grom, Loki and Mica |                       |               | Approved*   | Nothing     | Portrait and certificates: `src/components/About.astro`. Name: `src/content/business.ts` (`owner`). Pets: `src/content/copy.ts` (`bellissime`) |
| 3a  | Reviews are from real clients                                |                       |               | Approved*   | Nothing     | `reviewsEnabled = false` in `src/content/reviews.ts`                                                                                           |
| 3b  | Source of the reviews                                        |                       |               | Unconfirmed | Record only | Informational: what the site may claim about them                                                                                              |
| 3c  | Permission to publish                                        |                       |               | Approved*   | Nothing     | Remove one review in `src/content/reviews.ts`, or turn them all off with `reviewsEnabled = false`                                              |
| 4   | "Izrada weba: AURI DIGITAL" credit                           |                       |               | Approved*   | Nothing     | Remove the line in `src/components/Footer.astro`                                                                                               |
| 5a  | Her own text, lightly edited                                 |                       |               | Approved*   | Nothing     | Her wording goes into `src/content/copy.ts` (`aboutCopy`, `bellissime`)                                                                        |
| 5b  | Short texts, headings, service list                          |                       |               | Unconfirmed | Nothing     | `src/content/copy.ts`                                                                                                                          |
| 5c  | Buttons and WhatsApp prefill                                 |                       |               | Unconfirmed | Nothing     | Button wording: `heroCopy.primary` in `copy.ts`, `Header.astro`, `ActionBar.astro`. Prefill: `links.whatsapp` in `src/content/business.ts`     |

### Per-dog consent (item 1)

| Dog       | Where on the site       | Answer | Status    |
| --------- | ----------------------- | ------ | --------- |
| Cherry    | Hero (the main photo)   |        | Approved* |
| Hugo      | Gallery, shelf 1        |        | Approved* |
| Kony      | Gallery, shelf 1        |        | Approved* |
| Santos    | Gallery, shelf 1        |        | Approved* |
| Lily      | Gallery, shelf 1        |        | Approved* |
| Pom       | Gallery, shelf 2        |        | Approved* |
| Tedy      | Gallery, shelf 2        |        | Approved* |
| Budy      | Gallery, shelf 2        |        | Approved* |
| Snow      | Gallery, shelf 2        |        | Approved* |
| Oli       | Gallery, shelf 3        |        | Approved* |
| Toby      | Gallery, shelf 3        |        | Approved* |
| Pipo      | Gallery, shelf 3        |        | Approved* |
| Foxy Blue | Gallery, shelf 3        |        | Approved* |
| Kiki      | Services photo          |        | Approved* |
| Mila      | Featured review photo   |        | Approved* |
| Benito    | "Njega bez žurbe" photo |        | Approved* |

**How to handle a declined dog:**

- **"Photo yes, name no":** replace the name in `src/content/photos.ts`. The name tag and the alt text follow it.
- **"Photo no":** remove the entry in `src/content/photos.ts`.
  - **Gallery:** the layout is three shelves of four (`frames` and `shelves` in `src/components/Gallery.astro`). After a removal, rebalance the shelves, for example 4-4-3. Re-check 390 and 1440.
  - **Hero (Cherry), Kiki, Mila or Benito:** each needs a replacement photo from the approved set.

### Questions only she can answer (not launch-blocking)

| #   | Question                         | Her answer | Status     | Use                                                                                                                        |
| --- | -------------------------------- | ---------- | ---------- | -------------------------------------------------------------------------------------------------------------------------- |
| 6   | What is a first visit like?      |            | Unanswered | A short "Prvi dolazak" note in Booking or Experience, in her words, added after launch or before it if she answers in time |
| 7   | Can owners stay during grooming? |            | Unanswered | One line in the same place                                                                                                 |

### Optional business details (never launch-blocking)

The site works today without them:

- the address (it shows "Poreč, Istra");
- opening hours (not shown);
- limits (none stated);
- original photos without the logo;
- a vector logo.

Record any answers in `docs/OWNER-CHECKLIST.md`, items 1–7 and 11–13.

### Launch gate

1. Items 1–5 are each _Approved_, or the change for _Declined_ / _Approved with changes_ has been applied.
2. After any change, run `npm run check && npm run build && npm run qa`, then `BASE_PATH=/ npm run build && BASE_PATH=/ npm run qa`. CI must be green on the new commit.
3. Mirror the statuses into the tables in `docs/OWNER-CHECKLIST.md`.
4. You approve the deploy explicitly. Then follow `docs/HANDOFF-REDESIGN.md` section 12.4.
