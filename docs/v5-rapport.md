# Nordic Operations V5.4 – Visual Finalisation (7. december 2026)

Versionsnummer **5.4.0**. Tidligere rapporter: v5.3, v5.2, v5.1, v5.0 i `docs/`.

## Ændret
- **Ken Burns-hero:** reduceret fra 5 til **3 slides med 3 forskellige autentiske billeder** (Kystforeningen: PC, iPad, mobil). De to udsnit af samme billede er fjernet, som ønsket. Slogan "Det er tid til at tænke nyt." + "Vi udvikler. Du ejer." står på slide 1. Fire skærmstørrelser testet: ingen overlap, ingen manglende billeder.
- Think New Signature ligger kun i designbiblioteket (ikke på forsiden).
- Cache-version `nordic-ops-v5-4-visual-final`.
- Alt andet uændret (funktioner, produkter, cases, Nordic AI, kontaktmail, SEO, PWA).

## IKKE gennemført – kræver materiale fra jer (ingen nye erstatninger indsat)
| Punkt | Hvad der mangler |
|---|---|
| Sammenligning/genskabelse af Philosophy og Future Ready efter TRICKS-referencerne | **Referencebillederne er ikke vedhæftet** (heller ikke i denne besked). Signaturerne står uændret fra V5.3 (bygget efter tekst og farvekoder). Intet er justeret "på fornemmelse". |
| Fem forskellige autentiske Ken Burns-billeder | Der findes kun **3 billeder** (Kystforeningen PC/iPad/mobil). Send **mindst 2 flere forskellige projektbilleder** (fx GolfStart, Hasnæs-appen, ReolScan, Lyngbygaard Erhvervsklub – skærmbilleder i ca. 1440×900 og/eller mobil) med tilladelse til at vise dem. |
| Originalt gyldent logo | **Logofilen er ikke tilgængelig** (ingen upload, Nordic-OP-kildefilerne kan ikke læses). Det guld-tekstlogo, der blev indsat i V5.0 som midlertidig løsning, er uændret – det er *ikke* det originale. Send SVG/PNG fra Nordic-OP (mappen `assets/img` el.lign.) eller en ZIP af repoet. Skal det midlertidige tekstlogo fjernes, indtil originalen findes? (Kræver jeres svar.) |

## Referenceprojekter – links og status (kontrol 7. december 2026)
- **Kystforeningen Djursland** (kundeløsning): `kystforeningendjursland.dk` åbner; titel "Kystforeningen Djursland – Bevar Djurslands kyster". Status kontrolleret 7/12.
- **GolfStart – begyndergolf** (pilot): linket `johnfinmann-ctrl.github.io/LYG-Begynder/` kunne **ikke** kontrolleres i dag (domænet er ikke tilladt for værktøjet; søgning fandt det ikke). Tidligere kontrolleret 4/12 (browser). Bør tjekkes manuelt.
- **Besøg Hasnæs**: intet link (adressen gav 404 4/12). **Øvrige projekter** har ingen offentlige links. Udviklingsstatus (pilot/demo) er den, I selv har oplyst/jeg har kunnet udlede; **ingen kundegodkendelser er bekræftet** (`approval.confirmed=false`).
- Skjult (ingen oplysninger): DriverTalk, Djursland Matcher, Company Day, GolfStart Ebeltoft, Tange Sø Golf.
- Observation: den **live Nordic-OP-side** viser en ældre version (overskrift "Digitale løsninger, der gør hverdagen enklere.", e-mailadressen er allerede med). Det bekræfter, at V5.x endnu ikke er uploadet dér.

## Tests (V5.4) — faktisk udført

**Egne regressionstests (puppeteer, lokal server):** sider/links 85/85 · Premium/portfolio 65/66 (kun målet "forsiden kortere end V4.2" fejler: PC 3251 px mod 2874 i V4.2; iPhone 3430 mod 3658) · Nordic AI 82/83 (den ene afvigelse er testantagelse; installationsbanner vises nu) · axe: kun kontrastlabels på designbibliotek (noindex) · Ken Burns: 4 viewports + reduceret bevægelse OK.

**Separat uafhængig QA-agent (1440/820/390):** fandt 6 fejl, alle rettet og efterkontrolleret i V5.4:
1. Produktkort på produkter.html viste ingen tekst (billedboks fyldte hele kortet) – rettet (`aspect-ratio`, `height:auto`).
2. Undermenuer kunne ikke åbnes på mobil/tablet – rettet i `js/nav.js` (første tryk åbner, andet navigerer).
3. Tre døde footer-links (privatliv, cookies, compliance – siderne findes ikke) – linkene er fjernet fra synlig footer og parkeret i `config.footer.onHold_retningslinjer`. Siderne skal skrives/godkendes før de vises igen.
4. Logo/menuknap lå op ad skærmkanten på tablet/mobil – rettet (kun lodret padding).
5. Vandret overflow på projekt.html?id=safetyscan på mobil – rettet (`overflow-wrap` på overskrifter).
6. Tekstfejl på projekter.html og "Skriv eller ring" på kontakt.html (kontakt er kun e-mail) – rettet.

**Ikke testet:** rigtige enheder, Safari, Firefox, Google Fonts i sandkasse, live-links til eksterne sider, service workerens offline-cache i en rigtig browser, reel mailto-afsendelse.


# V5.5 – TRICKS Visual Experience

Bygget på V5.4 (uændret baseline i `/home/claude/v5` og tidligere ZIP-filer). Demo godkendt af John 7/12 2026.

## Nyt
- **Image Typography** (`js/image-typography.js`, `css/image-typography.css`): NORDIC med autentiske billeder i bogstaverne, stillestående bogstaver, diskret billedbevægelse, statisk visning (knap, pause i hero, reduceret bevægelse). Første Ken Burns-slide på forsiden: sloganet er h1, løftet "Vi udvikler. Du ejer." er undertekst.
- **Multi Device Presentation:** eksisterende enhedspræsentation videreudviklet ("Én løsning. Alle skærme."): synkront skift af PC/iPad/mobil mellem projekter, projektnavn, status og link til casen. Aktiveres automatisk, når flere projekter har ægte skærmbilleder; ét projekt viser ingen kontroller.
- **Interactive Solution Circle** (`js/solution-circle.js`, `css/solution-circle.css`) på Løsninger: Hjemmesider, Apps, AI, Drift med beskrivelse, produkter og referenceprojekter fra produkt-/projektdata. Piletaster/Home/End.
- Modul 12–14 i designbiblioteket; `docs/design-library.md` opdateret.
- Cache `nordic-ops-v5-5-visual-experience`, nye filer i precache.

## Mangler (ikke opfundet)
- Ægte PC/iPad/mobil-skærmbilleder fra mindst ét projekt mere (kræves for synkront skift i drift).
- Flere ægte projektbilleder til bogstaverne (nu 3 billeder fra Kystforeningen).
- Originalt guldlogo og TRICKS-referencebilleder; interimlogo fra V5.0 er uændret.
- AI-kategorien har intet offentligt referenceprojekt (vises ærligt).

## Tests V5.5 (faktisk udført, puppeteer, lokal server)
- Sider/links: 84/84 (forventede tekster tilpasset nye overskrifter).
- Premium/portfolio: 65/66 – kun "forside kortere end V4.2" fejler (PC 3365 px mod 2874; iPhone 3280 mod 3658 → kortere).
- Nordic AI: 82/83 (kendt testantagelse om installationsbanner).
- Ken Burns hero (4 viewports, 4 slides, reduceret bevægelse): ingen overlap, ingen overflow.
- axe: kun kontrastlabels på designbibliotek (noindex).
- Komponenttests 15/15 (cirkel-tastatur, links, id'er, statisk visning, reduceret bevægelse, synkront skift via midlertidig testopsætning der ikke er leveret) og integrationstests 16/18; de 2 afvigelser er 404 på `assets/img/story/lager.webp` på designbibliotek (kendt pladsholder med fallback, uændret fra tidligere).
- Ikke testet: rigtige enheder, Safari, Firefox, Google Fonts (blokeret i sandkasse), live-links, SW offline i rigtig browser, mailto-afsendelse.


# V6.0 – Nordic Simplicity (NEMT · ENKELT · PROFESSIONELT)

Rollback: V5.5 og V5.4 ligger uændret som tidligere ZIP-filer. Alt er flyttet, intet er slettet fra produkter, cases eller funktioner.

## Ændringer
- **Forsiden = seks elementer:** (1) Ken Burns med sloganet (slide 1 NORDIC-typografi, slide 2 hjemmeside, slide 3 Multi Device Presentation i heroen), (2) løftet "Vi udvikler. Du ejer.", (3) fire kategorier, (4) fire udvalgte projekter (swipe på mobil, 2x2 på PC), (5) Philosophy Signature, (6) kontakt. Fjernet fra forsiden (flyttet/uændret på undersider): Premium Focus-paneler, separat enhedssektion.
- **Hovedmenu:** Forside · Løsninger · Projekter · Om os · Kontakt. Under Løsninger: Hjemmesider, Medlemsløsninger, Apps & PWA, Digitale værktøjer, Drift & Sikkerhed, Produkter, Brancheløsninger, Dit ejerskab. Under Projekter: Referenceprojekter, Kundecases. Alle sider findes og er uændrede.
- **Projektkort:** kompakte (ca. 170–190 px på mobil mod tidligere ca. 450+), billede kun hvis ægte skærmbillede, navn, status, én beskrivelse, én handling ("Se projektet"). Generiske geometriske flader fjernet (også på projektsider uden skærmbillede). Uddybning ligger på projektsiderne. Swipe bevaret på forsiden; skjult scrollbar.
- **Nordic AI:** mørkeblå/gylden knap "Spørg Nordic AI" uden kugle; knappen viger, mens der scrolles, og forsiden reserverer plads, så hero-CTA ikke dækkes.
- SEO, JSON-LD, sitemap, PWA, manifest, service worker (cache `nordic-ops-v6-0-nordic-simplicity`, `css/home-v6.css` i precache) og kontaktmail bevaret.

## Kendte begrænsninger
- Kun Kystforeningen har ægte skærmbilleder; alle hero-slides og projektbilleder er derfor fra dette projekt. Øvrige projektkort er rene tekstkort (ingen opdigtede billeder). Mangler: ægte skærmbilleder fra flere projekter, originalt guldlogo og TRICKS-referencebilleder (interimlogo uændret).
- En flydende knap kan ikke undgå at ligge over indhold i et øjeblik; den skjules under scroll og overlapper ikke knapper/links i første visning (testet).
- Footerens "Navigation"-kolonne er ikke ændret (åben beslutning).

## Tests V6.0 (faktisk udført, puppeteer)
- Sider/links: 86/86. V6-specifikke tests (3 viewports): 39/39 (5 menupunkter, 6 sektioner, 4 kategorier, kortenes højde/indhold/ingen generiske grafikker/ingen afskåret tekst, AI-knap uden overlap, undermenuer mobil/PC, ingen JS-fejl).
- Ken Burns 4 viewports inkl. 360×740: ingen overlap/overflow; reduceret bevægelse OK.
- Premium/portfolio 63/66: de 3 fejl er "Premium Focus-paneler synlige på forsiden" – fjernet bevidst. Forsidehøjde: PC 2560 px (V4.2: 2874), iPhone 3148 (V4.2: 3658).
- Nordic AI-testsuite 80/83: de 3 afvigelser skyldes testens forudsætninger om den tidligere kugle/installationsbanner; geometrien er kontrolleret manuelt (knap over banner, intet skjult).
- axe: kun kontrast på labels i designbiblioteket (noindex).
- Ikke testet: rigtige enheder, Safari, Firefox, Google Fonts (blokeret), live-links, SW offline, mailto.
