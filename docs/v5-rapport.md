# Nordic Operations V5.1 – Final Master (4. december 2026)

Versionsnummer **5.1.0**. Mål: GitHub-projektet **Nordic-OP**. Byggegrundlag: V5.0 + V4.2. Tidligere rapport: `docs/v5.0-rapport.md`.

## Vigtigt: de to originale GitHub-projekter var IKKE vedhæftet
Der ankom ingen filer i denne samtale (kun tekstbeskrivelser), og GitHub er ikke koblet. Derfor er følgende **ikke** gennemført og skal efterspørges:
1. **Det originale gyldne logo** (SVG eller PNG fra Nordic-OP, typisk `assets/…logo…`). Midlertidigt guld-tekstlogo er stadig i brug.
2. **Kildefilerne til Nordic-OP og nordic-operations** (upload som ZIP af hvert repo), hvis en egentlig fil-for-fil-sammenlægning skal ske.
3. **Flere autentiske billeder** til hero og Premium Story: i dag findes kun tre skærmbilleder (Kystforeningen: PC, iPad, mobil). Send gerne skærmbilleder af GolfStart, Hasnæs-appen, ReolScan m.fl. med tilladelse til at vise dem.
4. **Oplysninger om referenceprojekter**, der stadig er skjult: DriverTalk, Djursland Matcher, Company Day, GolfStart Ebeltoft, Tange Sø Golf (selvstændigt), Lyngbygaard Golf – BegynderApp (antaget identisk med GolfStart).

## Ken Burns-hero (rettet)
- Ny hero (`js/ken-burns-hero.js`, `css/ken-burns-hero.css`) erstatter den tomme farveforløbs-hero på forsiden.
- **5 slides** med autentiske Kystforeningen-billeder, hver med eget budskab: PC (hele siden), PC-detalje (top), mobil, iPad, PC-detalje (bund). **Billede 2 og 5 er udsnit af samme PC-skærmbillede** – ikke fem forskellige kilder; flere billeder ønskes (se ovenfor).
- Skifter hvert **4. sekund**, blød overgang, diskret Ken Burns-zoom (1,00 → 1,06), dobbelt tynd guldramme, afrundede hjørner.
- Pauseknap og prikker ligger **under** teksten (aldrig oven på). Prikker har 44 px touch-mål.
- **Reduceret bevægelse:** ingen autoplay, ingen zoom (testet).
- Billeder: separate WebP-filer, relative stier (virker under /Nordic-OP/); alle blev indlæst uden 404 på PC, iPad (820), iPhone (390) og Android (360).
- Nordic AI-knap: på mobil kun kugle (diskret), og CTA-knapper begrænses i bredde, så de ikke dækkes. Ingen overlap målt ved kontrol af alle 5 slides på 4 skærmstørrelser.

## Øvrige ændringer i V5.1
- Telefonnummer (pladsholder) fjernet fra config og kontaktside; kontakt via e-mail. Kontaktformularen viser fortsat ærligt, at den ikke er koblet til backend.
- Premium Story (Om os) bruger nu det autentiske Kystforeningen-billede i stedet for en manglende fil.
- Forside kortere på mobil (3074 px mod 3525 i V5.0); enhedssektionen skjules på små skærme, da hero allerede viser PC/iPad/mobil. PC: 2922 px (V4.2: 2874 px) – 48 px længere end V4.2.
- Kontrast rettet på eyebrow-tekst i den lyse sektion. Cache-version: `nordic-ops-v5-1-final-master`; nye filer er forhåndscachet.
- Admin-sider er ikke i den offentlige navigation eller footer, er `noindex` og blokeret i robots.txt.

## Tests (faktisk kørt, lokal server)
- Sider/links/JS-fejl: 85/85 bestået. Crawl af alle sider og produktsider: ingen JS-fejl.
- Nordic AI: 82/83. Den ene afvigelse er en testforudsætning (testen forventer ingen installationsbanner; den findes nu reelt).
- Hero: 4 skærmstørrelser × 5 slides, ingen overlap, ingen 4xx, reduceret bevægelse OK.
- Tilgængelighed (axe): forside ren; kun interne designbibliotek-etiketter (noindex-side) har kontrastfejl.
- Pre-existing: favicon.ico 404 (SVG-favicon bruges).
- **Ikke gennemført:** test på rigtige iPhone/Android-enheder (kun emuleret), Safari/Firefox, separat QA-underagent, live-kontrol af reference-URL'er (ingen netadgang fra værktøjet), Google Search Console-registrering.

## Upload
Tre pakker: `Nordic-Operations-V5.1-Final-Master.zip` (alt) samt `Upload-1-af-2` og `Upload-2-af-2` (hver ≤ 100 filer). Udpak, træk indholdet ind i en lokal klon af Nordic-OP (GitHub Desktop) eller upload pakkerne efter hinanden via GitHub → Add file → Upload files. Tag først en sikkerhedskopi. Tving derefter opdatering (PC: Ctrl+Shift+R; iPhone: ryd webstedsdata for github.io).
