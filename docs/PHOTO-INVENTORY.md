# Inventar fotografija: iCloud arhiva (prosinac 2026.)

Izvor je `iCloud Photos.7z` (31 MB), koji je vlasnica odobrila za web. Arhiva ima **235 JPG datoteka**. Pregledana je svaka fotografija, kroz kontaktne listove s oznakama P001–P235. Redoslijed je abecedni po imenu datoteke, jer datoteke nemaju EXIF datum.

- Formati: sve su JPG. Većina je okomita 9:16 (1126×2000, 900×1600, 1153×2048).
- Kvaliteta: nijedna fotografija nije mutna, preeksponirana ni pretamna po izmjerenim vrijednostima (Laplace varijanca, histogram). Sve su snimljene u salonu, uz ujednačeno svjetlo.
- Identične kopije: 11 parova (isti SHA-1). Od svakog para zadržana je jedna fotografija.
- Vrlo slične, a nisu identične: P004/P073, P086/P169, P165/P231. Na njima je možda isti pas u dva posjeta; to treba ručno provjeriti.
- Arhiva **ne sadrži** fotografije Groma, Lokija i Mice, Melindine certifikate ni njezin portret s certifikatom. Za te stavke ostaju dosadašnje datoteke koje je dostavila vlasnica.

## Kako su utvrđena imena

Imena se nisu nagađala. Za svakog od 16 pasa koji su već imenovani na webu, s imenima iz salonovih objava, prethodna fotografija iz objave uspoređena je sa svih 235 originala. Usporedba je rađena ORB značajkama s RANSAC homografijom. Svaki pas imao je jedno jasno podudaranje: 122–747 inliera, dok je sljedeći najbolji kandidat imao najviše 28. To znači da je riječ o **istoj snimci**, pa je ime pouzdano.

| Pas       | Original        | Inlieri (2. najbolji) |
| --------- | --------------- | --------------------- |
| Cherry    | P093            | 418 (8)               |
| Kiki      | P069            | 438 (12)              |
| Mila      | P195            | 526 (17)              |
| Benito    | P081 (= P080)   | 456 (16)              |
| Hugo      | P209            | 318 (10)              |
| Kony      | P068            | 476 (22)              |
| Santos    | P158            | 524 (12)              |
| Lily      | P201 (= P200)   | 747 (12)              |
| Pom       | P084 (= P083)   | 271 (11)              |
| Tedy      | P056            | 349 (12)              |
| Budy      | P054            | 419 (15)              |
| Snow      | P017            | 343 (10)              |
| Oli       | P006            | 317 (8)               |
| Toby      | P136            | 148 (17)              |
| Pipo      | P030            | 462 (13)              |
| Foxy Blue | P223, desni pas | 122 (11)              |

Lijevi pas na P223 je **Maya**, prema istoj salonovoj objavi („Maya & Foxy Blue”). Na webu se zasad ne koristi.

Svi ostali psi i mačke nemaju potvrđeno ime i označeni su za **ručnu provjeru**. Galerija prikazuje ime na svakoj fotografiji, a tekst kaže „Imena su njihova”. Zato se pas bez potvrđenog imena ne stavlja u galeriju. Kad Melinda javi imena po oznakama P###, fotografija se može dodati ili zamijeniti postojeću: treba dodati jedan redak u `ORIGINALS` u `scripts/prepare-photos.py` i jedan u `src/content/photos.ts`.

## Obrada

Koristi se `python3 scripts/prepare-photos.py --originals <mapa>`.

- Fotografija se samo izrezuje na master omjera 3:4, s ručno postavljenim okvirom oko cijelog psa. Zatim se ponovno kodira u JPEG q90 i automatski orijentira.
- **Nema retuša, AI generiranja ni zamjene dijelova slike.** Boje se ne mijenjaju.
- Ranije fotografije bile su izvoz s Instagrama: vodeni žig uklanjao se inpaintingom, a donji dio s imenom bio je odrezan. Novi originali nemaju ni jedno ni drugo, pa inpainting više nije potreban, a psi su vidljivi cijeli.
- EXIF i GPS podaci uklonjeni su (provjereno: nijedna slika u `src/assets/photos` nema EXIF).
- Svaki prostor na stranici ima svoj CSS `aspect-ratio` i `object-position`. Galerija ima tablicu `frames` u `Gallery.astro`, a fokus je prilagođen novim izrescima (Hugo, Lily, Snow, Oli, Toby).
- `astro:assets` pri izgradnji stvara AVIF i WebP u responzivnim širinama (240–900 px). Stranica je na mobitelu oko 254 KB, a na desktopu oko 372 KB.
- OG slika (1200×630) generira se iz novog Cherryjeva mastera naredbom `node scripts/make-social.mjs`.

## Brojke

- kategorija · Melinda: **4**
- kategorija · mačke klijenata: **4**
- kategorija · njega i šišanje: **3**
- kategorija · psi klijenata: **219**
- kategorija · salon i prostor: **5**
- duplikat: **11**
- odabrano: **16**
- odbačeno: **1**
- rezerva: **3**
- ručna provjera: **204**

## Sve fotografije

| ID   | Datoteka    | Veličina  | Kategorija      | Što je na slici                                     | Status                                                                       |
| ---- | ----------- | --------- | --------------- | --------------------------------------------------- | ---------------------------------------------------------------------------- |
| P001 | `00329871…` | 1126×2000 | psi klijenata   | bijeli maltezer, siva mašna, nasmijan               | RUČNA PROVJERA · ime nepoznato                                               |
| P002 | `017c8e59…` | 900×1600  | psi klijenata   | crni kovrčavi pas, siva mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P003 | `01c3d394…` | 1126×2000 | psi klijenata   | krem kovrčavi pas, ružičasta mašna                  | RUČNA PROVJERA · ime nepoznato                                               |
| P004 | `032ae1bd…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato · vrlo slično P073 (možda isti pas)           |
| P005 | `0402c59e…` | 900×1600  | psi klijenata   | smeđa pudlica, ružičasta mašna                      | RUČNA PROVJERA · ime nepoznato                                               |
| P006 | `04579144…` | 1126×2000 | psi klijenata   | jorkširski terijer, ružičasta ogrlica               | **ODABRANO** · Oli → galerija 9                                              |
| P007 | `0464e8a3…` | 900×1600  | psi klijenata   | tamni kovrčavi pas, plava mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P008 | `05514943…` | 900×1600  | psi klijenata   | bijeli pas šiljastih ušiju, crvena mašna            | RUČNA PROVJERA · ime nepoznato                                               |
| P009 | `078c63fa…` | 900×1600  | psi klijenata   | zlatni retriver leži na stolu                       | RUČNA PROVJERA · ime nepoznato                                               |
| P010 | `0906abc3…` | 1126×2000 | salon i prostor | bijeli pas na zelenoj sofi u salonu                 | RUČNA PROVJERA · ime nepoznato                                               |
| P011 | `0b4c71fd…` | 1153×2048 | psi klijenata   | crni šnaucer                                        | RUČNA PROVJERA · ime nepoznato                                               |
| P012 | `0c5a6ea7…` | 1126×2000 | psi klijenata   | samojed                                             | RUČNA PROVJERA · ime nepoznato                                               |
| P013 | `0d3dd65d…` | 900×1600  | psi klijenata   | smeđa pudlica, crvena mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P014 | `0ed30c81…` | 1126×2000 | psi klijenata   | krem pomeranac                                      | RUČNA PROVJERA · ime nepoznato                                               |
| P015 | `0ed30c81…` | 1126×2000 | psi klijenata   | krem pomeranac                                      | ODBAČENO · identična kopija P014                                             |
| P016 | `0f79b355…` | 900×1600  | psi klijenata   | bijeli maltezer, crna mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P017 | `10fc70dc…` | 1153×2048 | psi klijenata   | bijeli pas leži, ružičasta ogrlica                  | **ODABRANO** · Snow → galerija 8                                             |
| P018 | `123c0530…` | 1126×2000 | psi klijenata   | smeđi kovrčavi pas                                  | RUČNA PROVJERA · ime nepoznato                                               |
| P019 | `129d2fd1…` | 1126×2000 | psi klijenata   | smeđi kratkonosi pas, siva mašna                    | RUČNA PROVJERA · ime nepoznato                                               |
| P020 | `12dc877b…` | 1126×2000 | psi klijenata   | bijeli maltezer, tamnoplava mašna                   | RUČNA PROVJERA · ime nepoznato                                               |
| P021 | `12fc2b54…` | 1126×2000 | psi klijenata   | smeđa pudlica                                       | RUČNA PROVJERA · ime nepoznato                                               |
| P022 | `12fc2b54…` | 1126×2000 | psi klijenata   | smeđa pudlica                                       | ODBAČENO · identična kopija P021                                             |
| P023 | `13881b8c…` | 1126×2000 | psi klijenata   | bijeli pas crnih ušiju, tamnoplava mašna            | RUČNA PROVJERA · ime nepoznato                                               |
| P024 | `14bc012c…` | 900×1600  | psi klijenata   | crno-smeđi veći pas                                 | RUČNA PROVJERA · ime nepoznato                                               |
| P025 | `153aea03…` | 900×1600  | psi klijenata   | crna pudla, siva mašna                              | RUČNA PROVJERA · ime nepoznato                                               |
| P026 | `167f4329…` | 1126×2000 | psi klijenata   | bijeli maltezer                                     | RUČNA PROVJERA · ime nepoznato                                               |
| P027 | `17c1bad6…` | 900×1600  | psi klijenata   | smeđe-bijeli kovrčavi pas, crvena mašna             | RUČNA PROVJERA · ime nepoznato                                               |
| P028 | `1ce38b7a…` | 900×1600  | psi klijenata   | španijel smeđe-bijeli, crvena mašna                 | RUČNA PROVJERA · ime nepoznato                                               |
| P029 | `1e9df7e9…` | 900×1600  | psi klijenata   | jorkširski terijer s repićem                        | RUČNA PROVJERA · ime nepoznato                                               |
| P030 | `1efcbcbf…` | 1126×2000 | psi klijenata   | bijelo-sivi pas dugih ušiju                         | **ODABRANO** · Pipo → galerija 11                                            |
| P031 | `1f34db16…` | 1126×2000 | psi klijenata   | crna pudla, isplažen jezik                          | RUČNA PROVJERA · ime nepoznato                                               |
| P032 | `1f891384…` | 1126×2000 | salon i prostor | riđe štene na sofi u salonu                         | RUČNA PROVJERA · ime nepoznato                                               |
| P033 | `2052cbbf…` | 900×1600  | psi klijenata   | bijelo-sivi pas, plava mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P034 | `2094388e…` | 900×1600  | psi klijenata   | jorkširski terijer, plava mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P035 | `2127e523…` | 1126×2000 | psi klijenata   | kavalir španijel                                    | RUČNA PROVJERA · ime nepoznato                                               |
| P036 | `22ab0887…` | 1080×1920 | Melinda         | Melinda (selfie) sa smeđim kovrčavim psom           | REZERVA · Melinda s psom (portret u O meni ostaje postojeći, s certifikatom) |
| P037 | `257378f4…` | 1126×2000 | psi klijenata   | smeđe-šareni kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P038 | `2642958b…` | 1126×2000 | psi klijenata   | bijeli maltezer, crna mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P039 | `2710b44d…` | 900×1600  | psi klijenata   | riđi kovrčavi pas, ružičasta mašna                  | RUČNA PROVJERA · ime nepoznato                                               |
| P040 | `271c0df0…` | 1126×2000 | psi klijenata   | bijeli maltezer, karirana mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P041 | `2819f170…` | 900×1600  | psi klijenata   | bijeli pas, ljubičasta mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P042 | `2929c52f…` | 1126×2000 | psi klijenata   | sivi kovrčavi pas leži                              | RUČNA PROVJERA · ime nepoznato                                               |
| P043 | `296189aa…` | 900×1600  | psi klijenata   | mali svijetli pas šiljastih ušiju                   | RUČNA PROVJERA · ime nepoznato                                               |
| P044 | `2b7301e5…` | 900×1600  | psi klijenata   | crna pudla, ružičasta mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P045 | `2d587cfc…` | 1126×2000 | psi klijenata   | labrador                                            | RUČNA PROVJERA · ime nepoznato                                               |
| P046 | `2d92f172…` | 900×1600  | psi klijenata   | riđi pomeranac, plava mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P047 | `2dac98e4…` | 1126×1560 | psi klijenata   | mali terijer mješanac                               | RUČNA PROVJERA · ime nepoznato                                               |
| P048 | `2e269784…` | 1126×2000 | psi klijenata   | krem kovrčavi pas, crna mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P049 | `2e9d890b…` | 1126×2000 | psi klijenata   | bijeli pas šiljastih ušiju, crna mašna              | RUČNA PROVJERA · ime nepoznato                                               |
| P050 | `2f15d45f…` | 900×1600  | psi klijenata   | crno-bijeli pas, crveni cvijet                      | RUČNA PROVJERA · ime nepoznato                                               |
| P051 | `2f2dbd1e…` | 1126×2000 | psi klijenata   | smeđi terijer, ružičasta ogrlica                    | RUČNA PROVJERA · ime nepoznato                                               |
| P052 | `2f7ce06e…` | 1126×2000 | psi klijenata   | bijeli terijer, plava mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P053 | `2ff2fbec…` | 900×1600  | psi klijenata   | krem špic, mašna                                    | RUČNA PROVJERA · ime nepoznato                                               |
| P054 | `30001f2c…` | 1126×2000 | psi klijenata   | svijetli pas šiljastih ušiju                        | **ODABRANO** · Budy → galerija 7                                             |
| P055 | `3099f56d…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas, crvena mašna             | RUČNA PROVJERA · ime nepoznato                                               |
| P056 | `344f3793…` | 1153×2048 | psi klijenata   | mali bijeli kovrčavi pas                            | **ODABRANO** · Tedy → galerija 6                                             |
| P057 | `353f0253…` | 900×1600  | psi klijenata   | smeđi kovrčavi pas, siva mašna                      | RUČNA PROVJERA · ime nepoznato                                               |
| P058 | `370735aa…` | 900×1600  | psi klijenata   | riđi pomeranac, tamna mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P059 | `371608ac…` | 1126×2000 | psi klijenata   | svijetli čupavi pas, plava mašna                    | RUČNA PROVJERA · ime nepoznato                                               |
| P060 | `3abb867f…` | 1126×2000 | psi klijenata   | bijeli maltezer                                     | RUČNA PROVJERA · ime nepoznato                                               |
| P061 | `3adeb7d2…` | 900×1600  | psi klijenata   | tamni kovrčavi pas, plava mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P062 | `3d40a5cd…` | 1126×2000 | psi klijenata   | sivi pas, siva mašna                                | RUČNA PROVJERA · ime nepoznato                                               |
| P063 | `3fe303e8…` | 900×1600  | psi klijenata   | bijeli pas, ljubičasta mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P064 | `429a07e4…` | 1126×2000 | psi klijenata   | smeđa pudlica, crvena mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P065 | `42b89080…` | 900×1600  | psi klijenata   | riđi pomeranac, plava mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P066 | `42e7c9f5…` | 1126×2000 | psi klijenata   | siva pudla                                          | RUČNA PROVJERA · ime nepoznato                                               |
| P067 | `454a8b06…` | 900×1600  | psi klijenata   | jorkširski terijer, šarena mašna                    | RUČNA PROVJERA · ime nepoznato                                               |
| P068 | `460fc64d…` | 1126×2000 | psi klijenata   | mali bijeli pas nasmiješene njuške                  | **ODABRANO** · Kony → galerija 2                                             |
| P069 | `47bba648…` | 1126×2000 | psi klijenata   | bijela pudla                                        | **ODABRANO** · Kiki → Usluge                                                 |
| P070 | `47f2caf3…` | 900×1600  | psi klijenata   | smeđi labrador, ružičasta mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P071 | `4809f9f5…` | 900×1600  | psi klijenata   | crni kovrčavi pas, šarena mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P072 | `48650f7f…` | 1126×2000 | psi klijenata   | smeđi kratkonosi pas, plava mašna                   | RUČNA PROVJERA · ime nepoznato                                               |
| P073 | `4920c9a8…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato · vrlo slično P004 (možda isti pas)           |
| P074 | `4ae19b63…` | 900×1600  | psi klijenata   | crni pas šiljastih ušiju, šarena mašna              | RUČNA PROVJERA · ime nepoznato                                               |
| P075 | `4cc8ef29…` | 1126×2000 | psi klijenata   | bijeli maltezer leži, plava mašna                   | RUČNA PROVJERA · ime nepoznato                                               |
| P076 | `4f638664…` | 946×1865  | psi klijenata   | bijeli maltezer leži                                | RUČNA PROVJERA · ime nepoznato                                               |
| P077 | `5199456e…` | 900×1600  | psi klijenata   | krem špic, crvena mašna                             | RUČNA PROVJERA · ime nepoznato                                               |
| P078 | `532bb6db…` | 900×1600  | psi klijenata   | svijetli čupavi pas, plava mašna                    | RUČNA PROVJERA · ime nepoznato                                               |
| P079 | `534b52a4…` | 900×1600  | psi klijenata   | bijelo-riđi mali pas velikih ušiju                  | RUČNA PROVJERA · ime nepoznato                                               |
| P080 | `53633535…` | 1126×2000 | njega i šišanje | crni kovrčavi pas pruža šapu (ruka groomerice)      | ODBAČENO · identična kopija P081                                             |
| P081 | `53633535…` | 1126×2000 | njega i šišanje | crni kovrčavi pas pruža šapu (ruka groomerice)      | **ODABRANO** · Benito → Njega bez žurbe                                      |
| P082 | `560a9b6b…` | 900×1600  | psi klijenata   | bijeli pas, plava mašna                             | RUČNA PROVJERA · ime nepoznato                                               |
| P083 | `5b844363…` | 1126×2000 | psi klijenata   | riđe-bijeli pas šiljastih ušiju                     | ODBAČENO · identična kopija P084                                             |
| P084 | `5b844363…` | 1126×2000 | psi klijenata   | riđe-bijeli pas šiljastih ušiju                     | **ODABRANO** · Pom → galerija 5                                              |
| P085 | `5bc8d5b5…` | 1126×2000 | psi klijenata   | bijeli maltezer, crna mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P086 | `5bee1f7c…` | 1126×2000 | psi klijenata   | smeđa pudla, šarena mašna                           | RUČNA PROVJERA · ime nepoznato · vrlo slično P169 (možda isti pas)           |
| P087 | `60792da2…` | 1126×2000 | psi klijenata   | sivi pas, ružičasta mašna                           | RUČNA PROVJERA · ime nepoznato                                               |
| P088 | `62b11076…` | 900×1600  | psi klijenata   | crno-bijeli pas, ljubičasta mašna                   | RUČNA PROVJERA · ime nepoznato                                               |
| P089 | `62c6e181…` | 900×1600  | psi klijenata   | jorkširski terijer s repićem                        | RUČNA PROVJERA · ime nepoznato                                               |
| P090 | `63e42344…` | 900×1600  | salon i prostor | interijer salona, pas na podu                       | RUČNA PROVJERA · ime nepoznato                                               |
| P091 | `64580385…` | 900×1600  | psi klijenata   | bijeli pas leži, šarena mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P092 | `64e142fe…` | 900×1600  | psi klijenata   | bijeli pas, ružičasta mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P093 | `6629bc20…` | 1126×2000 | psi klijenata   | riđi kovrčavi pas                                   | **ODABRANO** · Cherry → hero + OG slika                                      |
| P094 | `673cc5b7…` | 1126×2000 | psi klijenata   | svijetli terijer, ružičasta ogrlica                 | RUČNA PROVJERA · ime nepoznato                                               |
| P095 | `6841c255…` | 1126×2000 | psi klijenata   | jorkširski terijer                                  | RUČNA PROVJERA · ime nepoznato                                               |
| P096 | `68641941…` | 900×1600  | psi klijenata   | bijeli maltezer leži, tamnoplava mašna              | RUČNA PROVJERA · ime nepoznato                                               |
| P097 | `68ee95e3…` | 900×1600  | psi klijenata   | riđi kovrčavi pas leži, ružičasta mašna             | RUČNA PROVJERA · ime nepoznato                                               |
| P098 | `6a879854…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P099 | `6ab8fd1c…` | 900×1600  | psi klijenata   | bijeli maltezer, smeđa mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P100 | `6b5af1af…` | 1126×2000 | psi klijenata   | bijeli kovrčavi pas, šarena ogrlica                 | RUČNA PROVJERA · ime nepoznato                                               |
| P101 | `6cd4852c…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P102 | `6d132e4b…` | 1126×2000 | psi klijenata   | mali svijetli pas velikih ušiju                     | RUČNA PROVJERA · ime nepoznato                                               |
| P103 | `6f28e254…` | 900×1600  | salon i prostor | salon: neonski natpis Bella, crni pas na stolu      | RUČNA PROVJERA · ime nepoznato                                               |
| P104 | `70f81b91…` | 1126×2000 | psi klijenata   | zlatni retriver svijetle dlake                      | RUČNA PROVJERA · ime nepoznato                                               |
| P105 | `73c8021a…` | 1126×2000 | psi klijenata   | crni pas, žuta mašna                                | RUČNA PROVJERA · ime nepoznato                                               |
| P106 | `74ea52cd…` | 900×1600  | psi klijenata   | svijetli špic                                       | RUČNA PROVJERA · ime nepoznato                                               |
| P107 | `74f077d8…` | 1126×2000 | psi klijenata   | bijeli maltezer leži                                | RUČNA PROVJERA · ime nepoznato                                               |
| P108 | `7543ded1…` | 900×1600  | psi klijenata   | jazavčar, smeđa mašna                               | RUČNA PROVJERA · ime nepoznato                                               |
| P109 | `7681b0e2…` | 1126×2000 | psi klijenata   | bijeli pas, tamnoplava mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P110 | `77bf3482…` | 899×1599  | Melinda         | Melinda drži krem pomeranca s ružičastom mašnom     | REZERVA · Melinda s psom (portret u O meni ostaje postojeći, s certifikatom) |
| P111 | `781de11c…` | 900×1600  | psi klijenata   | španijel šareni, siva mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P112 | `7909f20f…` | 900×1600  | psi klijenata   | bijeli pas leži na rubu stola                       | RUČNA PROVJERA · ime nepoznato                                               |
| P113 | `7be7de4a…` | 900×1600  | psi klijenata   | crno-bijeli pas leži, kravata                       | RUČNA PROVJERA · ime nepoznato                                               |
| P114 | `7c4e8a29…` | 1126×2000 | psi klijenata   | bijeli kovrčavi pas, narančasta mašna               | RUČNA PROVJERA · ime nepoznato                                               |
| P115 | `80bf3a0b…` | 900×1600  | psi klijenata   | sivi čupavi pas                                     | RUČNA PROVJERA · ime nepoznato                                               |
| P116 | `81860772…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas, ljubičasta mašna         | RUČNA PROVJERA · ime nepoznato                                               |
| P117 | `821bbb34…` | 900×1600  | psi klijenata   | bijeli pas na okruglom stolu                        | RUČNA PROVJERA · ime nepoznato                                               |
| P118 | `83d0488b…` | 1126×2000 | psi klijenata   | patuljasti šnaucer, crvena mašna                    | RUČNA PROVJERA · ime nepoznato                                               |
| P119 | `842ba1a6…` | 1126×2000 | psi klijenata   | krem špic                                           | RUČNA PROVJERA · ime nepoznato                                               |
| P120 | `868de7af…` | 1126×2000 | psi klijenata   | svijetli kovrčavi pas                               | RUČNA PROVJERA · ime nepoznato                                               |
| P121 | `88a166c5…` | 1126×2000 | psi klijenata   | siva pudla, šarena ogrlica                          | RUČNA PROVJERA · ime nepoznato                                               |
| P122 | `88aac1ed…` | 1126×2000 | psi klijenata   | crna pudla                                          | RUČNA PROVJERA · ime nepoznato                                               |
| P123 | `897839bf…` | 1126×2000 | psi klijenata   | crno-bijeli pas, zelena mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P124 | `8bab5bcc…` | 900×1600  | psi klijenata   | riđi pas, ružičasta mašna                           | RUČNA PROVJERA · ime nepoznato                                               |
| P125 | `8ca32059…` | 900×1600  | psi klijenata   | smeđa pudlica, šarena mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P126 | `90c72599…` | 900×1600  | psi klijenata   | crno-bijeli kovrčavi pas                            | RUČNA PROVJERA · ime nepoznato                                               |
| P127 | `91fcbc9f…` | 1126×2000 | psi klijenata   | engleski buldog                                     | RUČNA PROVJERA · ime nepoznato                                               |
| P128 | `933fac19…` | 1126×2000 | psi klijenata   | bijeli kovrčavi pas na rubu stola                   | RUČNA PROVJERA · ime nepoznato                                               |
| P129 | `9405f703…` | 1080×1920 | Melinda         | Melinda drži sivo-bijelog psa                       | REZERVA · Melinda s psom (portret u O meni ostaje postojeći, s certifikatom) |
| P130 | `94128b08…` | 1126×2000 | psi klijenata   | crno-bijeli španijel                                | RUČNA PROVJERA · ime nepoznato                                               |
| P131 | `94402ee2…` | 900×1600  | psi klijenata   | mali jorkširski mješanac                            | RUČNA PROVJERA · ime nepoznato                                               |
| P132 | `965c7958…` | 1126×2000 | psi klijenata   | bijela pudlica, crvena mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P133 | `96ec1eb7…` | 900×1600  | psi klijenata   | riđi mali pas                                       | RUČNA PROVJERA · ime nepoznato                                               |
| P134 | `9708e43e…` | 900×1600  | psi klijenata   | bijeli pas na okruglom stolu, plava mašna           | RUČNA PROVJERA · ime nepoznato                                               |
| P135 | `988c033a…` | 1126×2000 | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P136 | `9986c80a…` | 1126×2000 | psi klijenata   | bijeli kovrčavi pas na rubu stola                   | **ODABRANO** · Toby → galerija 10                                            |
| P137 | `9bbdc2dc…` | 1126×2000 | psi klijenata   | crno-bijeli španijel                                | RUČNA PROVJERA · ime nepoznato                                               |
| P138 | `9bcc24af…` | 1126×2000 | psi klijenata   | crno-bijeli mali pas, ružičasta mašna               | RUČNA PROVJERA · ime nepoznato                                               |
| P139 | `9d5b8420…` | 1126×2000 | psi klijenata   | crno-bijeli čupavi pas                              | RUČNA PROVJERA · ime nepoznato                                               |
| P140 | `9eb293a8…` | 1126×2000 | psi klijenata   | crno-bijeli čupavi pas                              | RUČNA PROVJERA · ime nepoznato                                               |
| P141 | `9eb293a8…` | 1126×2000 | psi klijenata   | crno-bijeli čupavi pas                              | ODBAČENO · identična kopija P140                                             |
| P142 | `a22834fe…` | 1126×2000 | psi klijenata   | smeđi kovrčavi pas, plava mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P143 | `a31575d5…` | 900×1600  | psi klijenata   | sivi pas, ružičasta mašna                           | RUČNA PROVJERA · ime nepoznato                                               |
| P144 | `a52a8cf3…` | 900×1600  | psi klijenata   | crni pas sa sunčanim naočalama                      | RUČNA PROVJERA · ime nepoznato                                               |
| P145 | `a563a770…` | 900×1600  | psi klijenata   | bijeli pas, tamnoplava mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P146 | `a5a69c94…` | 900×1600  | psi klijenata   | bijelo-sivi pas sjedi bočno                         | RUČNA PROVJERA · ime nepoznato                                               |
| P147 | `a5e3729f…` | 900×1600  | psi klijenata   | labrador                                            | RUČNA PROVJERA · ime nepoznato                                               |
| P148 | `a6d333b0…` | 1536×2048 | mačke klijenata | siva dugodlaka mačka (klijent)                      | RUČNA PROVJERA · ime nepoznato                                               |
| P149 | `a6eee06e…` | 900×1600  | psi klijenata   | riđi pomeranac, crvena mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P150 | `a7a844e1…` | 900×1600  | psi klijenata   | bijeli pas, smeđa mašna                             | RUČNA PROVJERA · ime nepoznato                                               |
| P151 | `a965257c…` | 1065×2000 | psi klijenata   | bijela pudla leži                                   | RUČNA PROVJERA · ime nepoznato                                               |
| P152 | `aa7f1d1f…` | 900×1600  | psi klijenata   | riđa pudlica, crveni cvijet                         | RUČNA PROVJERA · ime nepoznato                                               |
| P153 | `aa81d447…` | 1126×2000 | psi klijenata   | bijeli maltezer, narančasta mašna                   | RUČNA PROVJERA · ime nepoznato                                               |
| P154 | `ad2c389c…` | 900×1600  | psi klijenata   | riđi kovrčavi pas stoji                             | RUČNA PROVJERA · ime nepoznato                                               |
| P155 | `aef3284d…` | 1126×2000 | psi klijenata   | jorkširski terijer, ružičasta ogrlica               | RUČNA PROVJERA · ime nepoznato                                               |
| P156 | `b08e3328…` | 1126×2000 | psi klijenata   | sivo-smeđi čupavi pas, crvena mašna                 | RUČNA PROVJERA · ime nepoznato                                               |
| P157 | `b08e3328…` | 1126×2000 | psi klijenata   | sivo-smeđi čupavi pas, crvena mašna                 | ODBAČENO · identična kopija P156                                             |
| P158 | `b41120bc…` | 1153×2048 | psi klijenata   | svijetlosmeđi kovrčavi pas, leptir-mašna            | **ODABRANO** · Santos → galerija 3                                           |
| P159 | `b447716b…` | 900×1600  | psi klijenata   | kavalir španijel, crna mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P160 | `b450ddd8…` | 900×1600  | psi klijenata   | crni labrador                                       | RUČNA PROVJERA · ime nepoznato                                               |
| P161 | `b4ca8242…` | 900×1600  | psi klijenata   | riđi pas, crna mašna                                | RUČNA PROVJERA · ime nepoznato                                               |
| P162 | `b5c349c7…` | 1126×2000 | psi klijenata   | crno-bijeli špic, plava mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P163 | `b6bddce1…` | 900×1600  | psi klijenata   | bretonski tip, crna mašna                           | RUČNA PROVJERA · ime nepoznato                                               |
| P164 | `b6c8faef…` | 900×1600  | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P165 | `b886c48b…` | 1126×2000 | psi klijenata   | riđa pudla                                          | RUČNA PROVJERA · ime nepoznato · vrlo slično P231 (možda isti pas)           |
| P166 | `b9130ced…` | 900×1600  | psi klijenata   | crna pudla, šarena mašna                            | RUČNA PROVJERA · ime nepoznato                                               |
| P167 | `b924647f…` | 900×1600  | psi klijenata   | tricolor pas, ružičasta mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P168 | `b9749a14…` | 1126×2000 | psi klijenata   | bijeli pas leži, smeđa mašna                        | RUČNA PROVJERA · ime nepoznato                                               |
| P169 | `b9de76ae…` | 900×1600  | psi klijenata   | riđa pudlica, ružičasta mašna                       | RUČNA PROVJERA · ime nepoznato · vrlo slično P086 (možda isti pas)           |
| P170 | `bf25c186…` | 1579×2048 | psi klijenata   | veliki tricolor pas, ružičasta mašna                | RUČNA PROVJERA · ime nepoznato                                               |
| P171 | `c3e28b7d…` | 900×1600  | psi klijenata   | mali svijetli pas, kravata                          | RUČNA PROVJERA · ime nepoznato                                               |
| P172 | `c414783b…` | 1153×2048 | psi klijenata   | crni pas šiljastih ušiju                            | RUČNA PROVJERA · ime nepoznato                                               |
| P173 | `c45d286c…` | 1126×2000 | psi klijenata   | riđa pudla                                          | RUČNA PROVJERA · ime nepoznato                                               |
| P174 | `c5de1178…` | 1126×2000 | psi klijenata   | haski                                               | RUČNA PROVJERA · ime nepoznato                                               |
| P175 | `c72ee7c9…` | 1126×2000 | psi klijenata   | sivo-smeđi pas, ružičasta ogrlica                   | RUČNA PROVJERA · ime nepoznato                                               |
| P176 | `c8ba5b54…` | 900×1600  | psi klijenata   | francuski buldog                                    | RUČNA PROVJERA · ime nepoznato                                               |
| P177 | `c97a447c…` | 1126×2000 | mačke klijenata | dugodlaka mačka (klijent)                           | RUČNA PROVJERA · ime nepoznato                                               |
| P178 | `c9c56831…` | 1126×2000 | psi klijenata   | bijeli terijer                                      | RUČNA PROVJERA · ime nepoznato                                               |
| P179 | `cb0ad672…` | 900×1600  | psi klijenata   | bernski planinski pas                               | RUČNA PROVJERA · ime nepoznato                                               |
| P180 | `cb0ad672…` | 900×1600  | psi klijenata   | bernski planinski pas                               | ODBAČENO · identična kopija P179                                             |
| P181 | `cbc4739e…` | 1126×2000 | psi klijenata   | kavalir tricolor, smeđa mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P182 | `cbffbee6…` | 1126×2000 | psi klijenata   | krem pudla                                          | RUČNA PROVJERA · ime nepoznato                                               |
| P183 | `cc8c0351…` | 900×1600  | psi klijenata   | krem kovrčavi pas                                   | RUČNA PROVJERA · ime nepoznato                                               |
| P184 | `ccb063a0…` | 1126×2000 | psi klijenata   | crno-bijeli pas leži na rubu stola                  | RUČNA PROVJERA · ime nepoznato                                               |
| P185 | `cd17e2cc…` | 1126×2000 | psi klijenata   | bijeli pas, crvena mašna                            | RUČNA PROVJERA · ime nepoznato                                               |
| P186 | `cd3907c6…` | 900×1600  | psi klijenata   | sivi pas, žuta mašna                                | RUČNA PROVJERA · ime nepoznato                                               |
| P187 | `d25536e1…` | 1126×2000 | salon i prostor | krem kovrčavi pas na sofi u salonu                  | RUČNA PROVJERA · ime nepoznato                                               |
| P188 | `d26282da…` | 1126×2000 | psi klijenata   | crna pudla                                          | RUČNA PROVJERA · ime nepoznato                                               |
| P189 | `d310aba2…` | 900×1600  | mačke klijenata | dugodlaka mačka (klijent)                           | RUČNA PROVJERA · ime nepoznato                                               |
| P190 | `d310aba2…` | 900×1600  | mačke klijenata | dugodlaka mačka (klijent)                           | ODBAČENO · identična kopija P189                                             |
| P191 | `d31e4c63…` | 1126×2000 | psi klijenata   | bijelo-sivi pas                                     | RUČNA PROVJERA · ime nepoznato                                               |
| P192 | `d4404ce6…` | 1153×2048 | psi klijenata   | crno-bijeli španijel                                | RUČNA PROVJERA · ime nepoznato                                               |
| P193 | `d5352b77…` | 900×1600  | psi klijenata   | sivi čupavi pas, ružičasta mašna                    | RUČNA PROVJERA · ime nepoznato                                               |
| P194 | `d56af08e…` | 1126×2000 | psi klijenata   | crno-smeđi pas, žuta mašna                          | RUČNA PROVJERA · ime nepoznato                                               |
| P195 | `d8fa2e47…` | 1126×2000 | psi klijenata   | crno-bijeli pas leži                                | **ODABRANO** · Mila → istaknuta recenzija                                    |
| P196 | `da027e0b…` | 1126×2000 | psi klijenata   | tamni čupavi pas                                    | RUČNA PROVJERA · ime nepoznato                                               |
| P197 | `da77addf…` | 1126×2000 | psi klijenata   | riđi pas                                            | RUČNA PROVJERA · ime nepoznato                                               |
| P198 | `da933143…` | 900×1600  | psi klijenata   | siva pudla, žuta mašna                              | RUČNA PROVJERA · ime nepoznato                                               |
| P199 | `dc7cba6e…` | 900×1600  | psi klijenata   | krem špic, crvena mašna                             | RUČNA PROVJERA · ime nepoznato                                               |
| P200 | `dd1acfb0…` | 1126×2000 | psi klijenata   | crno-bijeli pas na rubu stola                       | ODBAČENO · identična kopija P201                                             |
| P201 | `dd1acfb0…` | 1126×2000 | psi klijenata   | crno-bijeli pas na rubu stola                       | **ODABRANO** · Lily → galerija 4                                             |
| P202 | `de767dd9…` | 900×1600  | psi klijenata   | bijelo-sivi pas, šarena mašna                       | RUČNA PROVJERA · ime nepoznato                                               |
| P203 | `dfe32279…` | 900×1600  | psi klijenata   | riđi španijel, crna mašna                           | RUČNA PROVJERA · ime nepoznato                                               |
| P204 | `e092f693…` | 900×1600  | psi klijenata   | crno-smeđi pas, plava mašna                         | RUČNA PROVJERA · ime nepoznato                                               |
| P205 | `e2b24339…` | 900×1600  | psi klijenata   | francuski buldog, tamnoplava mašna                  | RUČNA PROVJERA · ime nepoznato                                               |
| P206 | `e3101ebb…` | 900×1600  | njega i šišanje | dvije mačke na stolu, dlaka nakon češljanja         | RUČNA PROVJERA · ime nepoznato                                               |
| P207 | `e3338613…` | 1126×2000 | psi klijenata   | riđa pudlica, šarena mašna                          | RUČNA PROVJERA · ime nepoznato                                               |
| P208 | `e5d5cee5…` | 1126×2000 | psi klijenata   | terijer mješanac, šarena mašna                      | RUČNA PROVJERA · ime nepoznato                                               |
| P209 | `e5db3d51…` | 1153×2048 | psi klijenata   | smeđi kovrčavi pas okrugle frizure                  | **ODABRANO** · Hugo → galerija 1                                             |
| P210 | `e71e672c…` | 900×1600  | psi klijenata   | svijetli čupavi pas, šarena mašna                   | RUČNA PROVJERA · ime nepoznato                                               |
| P211 | `e7d1815d…` | 900×1600  | psi klijenata   | bijeli pas, plava mašna                             | RUČNA PROVJERA · ime nepoznato                                               |
| P212 | `e91b9a4f…` | 1126×2000 | psi klijenata   | kavalir tricolor                                    | RUČNA PROVJERA · ime nepoznato                                               |
| P213 | `ea885eaf…` | 900×1600  | psi klijenata   | bretonski tip, siva mašna                           | RUČNA PROVJERA · ime nepoznato                                               |
| P214 | `eb42b83a…` | 1126×2000 | psi klijenata   | krem kovrčavi pas, šarena mašna                     | RUČNA PROVJERA · ime nepoznato                                               |
| P215 | `eb9f89cc…` | 1126×2000 | psi klijenata   | bijeli pas šiljastih ušiju, crna mašna              | RUČNA PROVJERA · ime nepoznato                                               |
| P216 | `ebd6c9cc…` | 1080×1920 | Melinda         | Melinda grli crnog psa (tekst preko slike)          | ODBAČENO · tekst Instagram priče preko slike                                 |
| P217 | `eebdad3a…` | 900×1600  | psi klijenata   | samojed                                             | RUČNA PROVJERA · ime nepoznato                                               |
| P218 | `eebdad3a…` | 900×1600  | psi klijenata   | samojed                                             | ODBAČENO · identična kopija P217                                             |
| P219 | `efb22ed8…` | 1126×2000 | psi klijenata   | riđa pudlica, krem mašna                            | RUČNA PROVJERA · ime nepoznato                                               |
| P220 | `f0859c42…` | 900×1600  | psi klijenata   | crni pas šiljastih ušiju                            | RUČNA PROVJERA · ime nepoznato                                               |
| P221 | `f1f5040e…` | 900×1600  | psi klijenata   | riđi španijel                                       | RUČNA PROVJERA · ime nepoznato                                               |
| P222 | `f22731cf…` | 1126×2000 | psi klijenata   | crni kovrčavi pas leži                              | RUČNA PROVJERA · ime nepoznato                                               |
| P223 | `f26e0156…` | 1153×2048 | psi klijenata   | dva psa: sivo-bijeli (lijevo) i crno-bijeli (desno) | **ODABRANO** · Foxy Blue → galerija 12 (desni pas)                           |
| P224 | `f5b5e7b1…` | 1126×2000 | psi klijenata   | siva pudla, smeđa mašna                             | RUČNA PROVJERA · ime nepoznato                                               |
| P225 | `f628b85b…` | 1126×2000 | psi klijenata   | jorkširski terijer                                  | RUČNA PROVJERA · ime nepoznato                                               |
| P226 | `f8038240…` | 1126×2000 | psi klijenata   | crna pudla, siva mašna                              | RUČNA PROVJERA · ime nepoznato                                               |
| P227 | `f96ed08d…` | 1126×2000 | psi klijenata   | krem kovrčavi pas, plava mašna                      | RUČNA PROVJERA · ime nepoznato                                               |
| P228 | `fafe7b6b…` | 1153×2048 | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P229 | `fb47ff35…` | 900×1600  | psi klijenata   | smeđe-bijeli kovrčavi pas                           | RUČNA PROVJERA · ime nepoznato                                               |
| P230 | `fcba8a91…` | 1126×2000 | psi klijenata   | svijetli špic                                       | RUČNA PROVJERA · ime nepoznato                                               |
| P231 | `fcd45102…` | 1126×2000 | psi klijenata   | smeđa pudla, šarena mašna                           | RUČNA PROVJERA · ime nepoznato · vrlo slično P165 (možda isti pas)           |
| P232 | `fddceb71…` | 900×1600  | psi klijenata   | crno-smeđi pas, žuta mašna                          | RUČNA PROVJERA · ime nepoznato                                               |
| P233 | `fe1ba533…` | 900×1600  | psi klijenata   | bijeli pas                                          | RUČNA PROVJERA · ime nepoznato                                               |
| P234 | `fe7d3585…` | 900×1600  | psi klijenata   | crno-bijeli špic, crvena mašna                      | RUČNA PROVJERA · ime nepoznato                                               |
| P235 | `fe7d3585…` | 900×1600  | psi klijenata   | crno-bijeli špic, crvena mašna                      | ODBAČENO · identična kopija P234                                             |
