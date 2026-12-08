# Lab: asset selection report

Prototype route: `/lab/redesign/` (isolated, see `docs/HANDOFF-REDESIGN.md`, section 15).
**No photograph was generated, retouched, or taken from stock.** Every picture is either one of the 22 approved files already in the repo (`src/assets/photos`) or one of 9 additional photographs from the owner's iCloud archive (prepared by `scripts/lab-photos.py` into `src/lab/photos/`: resized only, EXIF/GPS stripped, uncut).

## What every photo has in common (this decides the layouts)

- Almost all are **portrait**: the 16 named dogs are 3:4 masters (about 1126×1501), Melinda is 4:5, the archive originals are mostly 9:16 (1126×2000, 900×1600). Only Grom, Loki and Mica are square.
- The recipe is the same everywhere: pale grey wall above, black rubber table below, one dog centred, whole animal visible. Many archive photos show a third-party "blovi" sticker on the table edge.
- So a landscape hero or a landscape crop would cut animals. **Nothing is cropped to landscape.** Prints are tall (3:4, 4:5, 3:5, 9:16) and every crop is done in CSS with a focus point that keeps the whole animal in.

## Round 2: the archive review

**Method.** All 235 archive files were put on labelled contact sheets (P001–P235, in the same alphabetical order as `docs/PHOTO-INVENTORY.md`; P093 = Cherry, P103/P187/P090 match the inventory hashes) and **every sheet was looked at**. Twelve photographs were then inspected larger (sticker, crop safety, light, whether the warm grade fits).

### Chosen (9)

| P### | File          | Used for                        | Why                                                                                                                                              |
| ---- | ------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| P165 | `svc-cut`     | Services: Šišanje i oblikovanje | Tall, sculpted poodle, whole animal, no sticker: the clearest picture of "shaping".                                                              |
| P217 | `svc-bath`    | Services: Kupanje i njega dlake | White samoyed, fresh and fluffy under the salon's lights; head tilt.                                                                             |
| P128 | `svc-paws`    | Services: Nokti i uši           | Bichon with its paws forward over the table edge: the paws are the picture.                                                                      |
| P177 | `svc-cat`     | Services: Njega mačaka          | Tabby cat looking into the camera, no sticker (the other cat, P189, has a sticker at the corner).                                                |
| P036 | `about-hug`   | About / Melinda                 | Melinda holding a ginger curly dog, smiling: says "ljubav prema životinjama" before a word is read.                                              |
| P110 | `booking-pom` | Booking                         | Melinda with a pomeranian in a pink bow: warm, direct, invites the call.                                                                         |
| P103 | `salon-neon`  | Contact                         | The real neon "Bella" sign and a dog on the round table: the salon's own identity, and its pink glow sits naturally beside the raspberry button. |
| P134 | `salon-arch`  | About (salon strip)             | Round table, the **real stone arch**, the steel bath: shows the place.                                                                           |
| P187 | `salon-sofa`  | About (salon strip)             | Dog in a bed on the green sofa, the Bella door behind: "dobrodošli".                                                                             |

### Existing approved photos, kept and where

Cherry (hero), Kiki (hero second print and nothing else), the 12 named dogs (the Wall, each once), Benito (Experience seam), Mila (review 1), Loki and Mica (Statement, Family), Grom (Family), Melinda with certificate (`melinda.jpg`, About, beside the new hug photo).

### Considered and not used (kept in reserve)

| P###             | Why not (yet)                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| P012, P218       | Samoyed alternatives to P217.                                                                                     |
| P009, P104, P197 | Strong retriever portraits; reserve for a longer wall once names are known.                                       |
| P179 (= P180)    | Bernese with the stone arch and shelves behind: a very good salon glimpse. Reserve, it duplicates the arch story. |
| P090             | Old English sheepdog on the wooden floor, the Bella door behind (pastel, soft). Reserve for Contact.              |
| P010, P032       | Dogs on the green sofa; second tier next to P187.                                                                 |
| P148             | Grey cat on the table, Melinda's apron beside it; busier than P177.                                               |
| P189 (= P190)    | Maine-coon-type cat; "blovi" sticker at the corner.                                                               |
| P129             | Melinda hugging a grey dog; the dog's face is turned away.                                                        |
| P144             | A dog in sunglasses: charming, but reads as a joke and the page's tone is calm.                                   |
| P223             | Two dogs: Foxy Blue (named) and Maya (named in the salon's post, not on the site yet).                            |

### Not to use, and why

| Photo                                                                                              | Reason                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **P216**                                                                                           | An Instagram story screenshot with the caption "Štenci, ljubav, povjerenje" burned into the image: text overlay, lower quality.                                                       |
| **The blovi table sticker** (visible on very many archive photos, and on Mila, Tedy, Toby, Santos) | Another brand's logo. It is kept out by choosing photos without it (all 9 above) and, for the existing ones, by the focus point (Tedy `50% 6%`) or by keeping the print small (Mila). |
| **Grom** in the hero or the Wall                                                                   | A beach photo with a different colour grade. Shown honestly, in the Family scene only, in the same paper frame as Loki and Mica.                                                      |
| **Certificates** (`certifikat-*`)                                                                  | Documents, not portraits. Not in this prototype.                                                                                                                                      |
| **Stock or AI photography**                                                                        | Excluded. Bella's authenticity is the asset.                                                                                                                                          |

### Policy for unnamed animals

The Wall keeps its rule ("Imena su njihova"): only the 12 confirmed names. Unnamed animals appear **only where no name is needed** (Services, About, Booking, Contact), with **no name tag and no name in the caption or alt text**: alt text describes what is seen. The Services pairings are editorial, not a claim that a given dog had a given service; they carry no caption.

### Duplicates

Identical pairs seen on the sheets include P014/P015, P021/P022, P080/P081 (Benito), P083/P084 (Pom), P140/P141, P179/P180, P189/P190, P200/P201 (Lily), P217/P218. The inventory counts 11; the other two were not needed.

## Hero, gallery, Melinda, family: what was decided

- **Hero:** Cherry stays (warm coat, direct gaze, whole animal, matches the palette and the OG image). The 9:16 original (P093) was compared: it adds table, not dog, and the headline would land on her body, so the 3:4 master stays.
- **Gallery:** the 12 named dogs, Hugo dominant (see `docs/LAB-ART-DIRECTION.md`).
- **Melinda:** certificate portrait + P036 in About; P110 in Booking.
- **Family:** Grom, Loki, Mica from the approved set.
- **The arch:** no longer a shape; it survives as the **real stone arch** in the salon photograph (P134).

## Repetition (each reuse has a reason)

Cherry: hero only. Kiki: hero only. Each wall dog: once (the viewer shows the same photo larger). Benito: Experience seam. Mila: review 1. Loki and Mica: the Statement (inline, word-sized) and the Family (with their own words). Melinda's certificate portrait: About. Every archive photo: once.

## Open decisions for the owner

1. **Names for more dogs.** The archive has ~200 more good portraits. A longer or second wall needs names from Melinda (by P###); until then they stay out of the Wall.
2. **Reserve photos** above (P179 Bernese with the arch, P090 sheepdog at the Bella door): swap in any time.
3. **Grom:** keep in the Family scene as is, or leave him out of the page (his beach grade is the odd one out).
4. **Certificates:** where they belong in production (a small credentials moment in About is the proposal).
5. **Services photographs:** are the four pairings acceptable (cut, bath, paws, cat)?
