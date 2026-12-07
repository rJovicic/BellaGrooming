# Bella — što još trebamo od vlasnice salona

> **Approval stage:** the message to send Melinda and the answer-tracking tables are in [`OWNER-APPROVAL.md`](OWNER-APPROVAL.md). The Croatian letter below is kept for reference (optional business details); send the new message instead.

This list is for Melinda. The letter below is written in Croatian so it can be sent to her as it is.

Everything on the site comes from material she supplied: the ZIP with photos, certificates, reviews, the logo and `Kontakt.png`, plus the text `Text_bella.docx`. Nothing has been made up. The short connecting texts listed below were written for the site from those facts. They still need her approval.

## Status for reviewers (English)

As of the pre-launch preparation (7 Dec 2026), **no item below has been confirmed by the owner.** Every row is marked _Unconfirmed_; change a row only when Melinda's written confirmation exists, and note where it is kept (message, e-mail, date). The numbers refer to the Croatian letter.

### Deploy blockers: must not go live without her written OK

\* Approved on 7 Dec 2026, as relayed by the project owner ("Vlasnica je odobrila korištenje fotografija i pripadajućeg sadržaja"). See `docs/OWNER-APPROVAL.md`.

| What                                                | Where on the site                                                                                                                                            | If she says no                                          | Status    |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- | --------- |
| Dog photos with names (16 dogs, item 9)             | Hero: Cherry. Gallery: Hugo, Kony, Santos, Lily, Pom, Tedy, Budy, Snow, Oli, Toby, Pipo, Foxy Blue. Services: Kiki. Reviews: Mila. "Njega bez žurbe": Benito | Remove the photo or the name in `src/content/photos.ts` | Approved* |
| Her portrait, name and certificate images (item 10) | "Bok, ja sam Melinda"                                                                                                                                        | Remove from `src/components/About.astro`                | Approved* |
| Grom, Loki and Mica (item 10)                       | "Upoznajte moje Bellissime"                                                                                                                                  | Remove from `src/content/copy.ts`                       | Approved* |
| 5 reviews: source and the authors' consent (item 8) | "Što kažu vlasnici" (inside "Njega bez žurbe")                                                                                                               | `reviewsEnabled = false` in `src/content/reviews.ts`    | Approved* |
| "Izrada weba: AURI DIGITAL" (item 17)               | Footer                                                                                                                                                       | Remove the line in `src/components/Footer.astro`        | Approved* |

### Missing information: the site works without it today

| What                                        | Item | Current behaviour                                                                                                                                                      | Status      |
| ------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Street address of the salon                 | 1    | Shows "Poreč, Istra" only. The register address (Pietra Kandlera 9) is **not** published, because it may be the registered seat of the business rather than the salon. | Unconfirmed |
| Full Google Maps profile link               | 2    | Uses the short `share.google/…` link she supplied                                                                                                                      | Unconfirmed |
| Opening hours                               | 3    | Not shown; "termin se dogovara pozivom ili porukom"                                                                                                                    | Unconfirmed |
| Price list or price policy                  | 4    | No prices; "Cijenu i termin dogovaramo pozivom ili porukom"                                                                                                            | Unconfirmed |
| Is the services list complete?              | 5    | Four services, taken from the reviews and posts                                                                                                                        | Unconfirmed |
| Is cat grooming a regular service?          | 6    | Listed as "Njega mačaka" (cats appear in the reviews)                                                                                                                  | Unconfirmed |
| Limits: size, breed, behaviour, vaccination | 7    | Nothing stated                                                                                                                                                         | Unconfirmed |

### Texts needing her approval

| Text                                                                                                                                                                    | Item | Status      |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------- |
| Her own text from `Text_bella.docx`, lightly edited (present tense, emojis removed)                                                                                     | 14   | Unconfirmed |
| Hero: "Malo njege. Puno ljubavi." and the lead sentence                                                                                                                 | 16   | Unconfirmed |
| "Njega bez žurbe, s puno strpljenja": lead and three points                                                                                                             | 16   | Unconfirmed |
| Gallery, services and contact headings and leads; the four service descriptions; booking steps                                                                          | 16   | Unconfirmed |
| Bellissime cards (who / role, all taken from her text)                                                                                                                  | 16   | Unconfirmed |
| Footer line "Salon za njegu ljubimaca u Poreču. Termini se dogovaraju pozivom ili porukom."                                                                             | 16   | Unconfirmed |
| Buttons and the prefilled WhatsApp message "Pozdrav Melinda! Molim termin za njegu ljubimca."                                                                           | 16   | Unconfirmed |
| Small captions and hints: "Cherry, nakon njege", "Kiki, nakon šišanja", "Melinda Ademi, osnivačica salona Bella", "Povucite policu za još gostiju", "Što kažu vlasnici" | 16   | Unconfirmed |

### Nice to have: not blocking (all unconfirmed)

- Original photos without the logo overlay (item 11).
- Before/after photos (item 12).
- A vector logo (item 13).
- Her own domain (item 18). It must be registered in **her** name; see `docs/CUSTOM-DOMAIN.md`.

---

Pozdrav Melinda! Web je gotov i spreman. Prije objave trebamo samo nekoliko potvrda:

## Podaci o salonu

1. **Adresa salona** (ulica). Javni registar obrta navodi _Pietra Kandlera 9, Poreč_. Je li to i adresa salona ili samo sjedište obrta?
   _Do potvrde:_ web prikazuje samo „Poreč, Istra“ i poveznicu na Google karte.
2. **Poveznica na Google karte / Google profil.** Dobili smo kratku poveznicu `share.google/…`. Ako imate punu poveznicu na profil salona na Google kartama, pošaljite je.
3. **Radno vrijeme.** Želite li ga prikazati? Ako da, koje je?
   _Do potvrde:_ nije prikazano; termin se dogovara pozivom ili porukom.
4. **Cijene.** Namjerno nisu prikazane („Cijenu i termin dogovaramo pozivom ili porukom“). Želite li cjenik na webu?

## Usluge

5. **Popis usluga.** Na webu su četiri: _Šišanje i oblikovanje · Kupanje i njega dlake · Nokti i uši · Njega mačaka_. Je li popis točan? Nedostaje li nešto (npr. trimanje, raspetljavanje, štenci, njega zubi)?
6. **Mačke.** Spominju se u recenzijama. Je li njega mačaka redovna usluga?
7. Postoje li **ograničenja** (veličina ili pasmina psa, agresivni psi, cijepljenje)?

## Recenzije

8. Na webu je **5 recenzija**, prepisanih doslovno iz vaših grafika „Recenzija“: o Mili, dvije dugodlake mace, Tesi, kraljevskom pudlu i maltezeru.
   - Odakle su (Google, Facebook, poruke)?
   - Imamo li dopuštenje autora da ih objavimo?

   _Do potvrde:_ sekciju možemo jednim prekidačem sakriti.

## Fotografije i imena

9. **Dopuštenje vlasnika** da se na webu prikazuju fotografije njihovih ljubimaca s imenima: Hugo, Kiki, Mila, Benito, Cherry, Kony, Pom, Lily, Budy, Snow, Oli, Toby, Foxy Blue, Pipo, Tedy i Santos.
10. **Vaša fotografija i ime** u sekciji „Ja sam Melinda“ (s fotografijama vaših certifikata), te Grom, Loki i Mica u sekciji „Upoznajte moje Bellissime“. Je li to u redu?
11. **Originalne fotografije bez logotipa i ružičaste trake s imenom.** Sve fotografije u ZIP-u imaju ugrađen logotip i natpis. Logotip smo računalno uklonili i odrezali traku. Originali bi dali još ljepši rezultat. Posebno:
    - **Maya i Foxy Blue:** logotip prekriva Mayino uho pa je Maya izostavljena.
    - **Santos:** rub stalka je malo neravan nakon uklanjanja logotipa.
12. **Fotografije „prije i poslije“.** Ako ih imate, lijepo bi pokazale vaš rad. Web je spreman za takvu sekciju.
13. **Logotip u vektorskom obliku** (AI, EPS, SVG ili PDF), ako postoji. Sada koristimo logotip koji smo sami pretvorili iz JPG-a.

## Tekst

14. Vaš tekst iz „Text_bella.docx“ je na webu, blago uređen:
    - Prebačen je u **sadašnje vrijeme**, jer salon sada radi (u originalu „budućeg salona“, „uskoro dijeliti“).
    - Uklonjeni su emotikoni.

    Molimo da ga pročitate i potvrdite.

15. **Naslovnica:** Cherry je na naslovnici u svojoj originalnoj fotografiji, u lučnom „izlogu“. Je li to u redu vama i Cherryinim vlasnicima?
16. **Kratki tekstovi napisani za web.** Molimo potvrdite:
    - **Naslovnica:** „Malo njege. Puno ljubavi.“ i „Bella je mali salon za njegu pasa i mačaka u Poreču. Melinda se brine o svakom ljubimcu, mirno i bez žurbe, i vraća vam ga urednog i mirisnog.“
    - **„Njega bez žurbe, s puno strpljenja“:** „Ljubimac kod Melinde ima vremena da se opusti. Tek kad se osjeća sigurno, počinje njega.“ i tri točke: _Polako i nježno_, _Po mjeri dlake i naravi_, _Natrag uredan i mirisan_.
    - **Galerija:** „Naši mali gosti. Svaki od njih bio je kod nas na njezi. Imena su njihova, fotografije su iz salona.“
    - **Usluge:** naslov „Mali izbor, napravljen s pažnjom“ i kratki opisi četiriju usluga.
    - **„Kako do termina“:** Javite se (poziv ili WhatsApp) → Dogovorimo termin → Ljubimac dolazi na svoj termin, „bez žurbe i gužve“.
    - **Kontakt:** „Javite se Melindi. Termin dogovaramo pozivom ili porukom. Recite nam ime i pasminu ljubimca, a mi ćemo predložiti termin.“
    - **Kartice Bellissima:** Grom – sibirski haski, glavni zaštitar i najveća maza; Loki – spašeni mačak, Head of Chaos & Charm; Mica – spašena maca, šefica nježnosti (sve iz vašeg teksta).
    - **Podnožje:** „Salon za njegu ljubimaca u Poreču. Termini se dogovaraju pozivom ili porukom.“
    - **Gumbi:** „Dogovorite termin na WhatsAppu“, „Nazovite“ i unaprijed upisana WhatsApp poruka „Pozdrav Melinda! Molim termin za njegu ljubimca.“
    - **Kratki natpisi:** „Cherry, nakon njege“, „Kiki, nakon šišanja“, „Melinda Ademi, osnivačica salona Bella“, „Što kažu vlasnici“ i na mobitelu „Povucite policu za još gostiju“.

## Ostalo

17. U podnožju piše diskretno **„Izrada weba: AURI DIGITAL“**. Je li to u redu?
18. **Vlastita domena** (npr. bellagrooming.hr). Kad je budete htjeli, registrira se **na vaše ime**. Godišnji trošak je nekoliko desetaka eura; sve ostalo ostaje besplatno. Upute su u `docs/CUSTOM-DOMAIN.md`.

Hvala! 🐾
