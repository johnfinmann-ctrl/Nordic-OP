# Nordic Operations V5.0 – Master (4. december 2026)

Versionsnummer: **5.0.0**. Byggegrundlag: V4.2 (referenceprojekter). Mål: GitHub-projektet **Nordic-OP**.

## Vigtigt: hvad der IKKE var tilgængeligt
- **Kildefilerne til Nordic-OP (Projekt A) og nordic-operations (Projekt B)** kunne ikke hentes (GitHub er ikke koblet, ingen uploads af dem, shell har ikke netadgang). Sammenlægningen er derfor sket ud fra V4.2-leverancen og de produktdata, jeg har. En filmæssig sammenligning af A og B er **ikke** gennemført.
- **Det originale gyldne Nordic Operations-logo** fandtes ikke i nogen leverance. Der er brugt et midlertidigt guldfarvet tekstlogo (`assets/img/logo.svg`) og appikoner genereret fra favicon-motivet. **Upload logofilen (SVG/PNG) fra Nordic-OP**, så den kan indsættes.
- **Autentiske billeder**: kun Kystforeningen Djursland har skærmbilleder. Hero-baggrundsfotos (`assets/img/story/*.webp`) mangler stadig – hero viser kun farveforløb.
- Nye referenceprojekter har ingen skærmbilleder (vises som geometriske flader, ikke opdigtede billeder).

## Årsager til forskellige versioner på PC og iPhone (analyse, ikke bekræftet på live-siderne)
1. Gammel service worker brugte *cache først* også for HTML/JSON → en enhed kunne blive i en gammel version. **Rettet:** HTML/JSON hentes nu netværk først; statiske filer opdateres i baggrunden.
2. Gammel `activate` slettede **alle** caches på github.io-domænet (også andre projekters). **Rettet:** kun caches med prefix `nordic-ops-` røres.
3. To adresser (/Nordic-OP/ og /nordic-operations/) har hver sin service worker og cache. Brugere, der har installeret den ene, ser den. Gøres ét hovedprojekt, bør den anden gøres til en simpel omdirigering eller tages ned.
4. Canonical, sitemap og robots pegede på /nordic-operations/. **Rettet** til /Nordic-OP/.
5. Manifest manglede gyldige PNG-ikoner. **Rettet** (192/512 PNG).
6. Siden genindlæses nu én gang automatisk, når en ny service worker overtager.

## Ændringer
- Tema: elektrisk blå (#3b82f6) erstattet af mørkeblå, petrol og diskret guld; varm lys kontrastsektion (projekter på forsiden). Primærknap: guld med mørk tekst (løser tidligere kontrastfejl).
- Hovedbudskab "Vi udvikler. Du ejer." i hero; "Din hjemmeside. Din app. Én løsning." i enhedssektionen (PC/iPad/mobil med autentiske Kystforeningen-skærmbilleder).
- Navigation: Forside, Løsninger, Produkter, Brancheløsninger, Cases, Dit ejerskab, Drift & Sikkerhed, Om os, Kontakt (foldbare undermenuer; menuen lukker på mobil ved valg; logo → forside). Nye sider: `losninger.html` (var et dødt link), `dit-ejerskab.html`.
- Cases: 13 offentlige projekter (Kystforeningen = kundeløsning; GolfStart, ReolScan, Lyngbygaard Erhvervsklub, Djurslands Veteraner = pilot; Hasnæs Vejlaug, Besøg Hasnæs, Peter Krøyer, Morten Paulsen – Tange Sø Golf, RetailPackPro, Ebeltoft Marineforening, SafetyScan = demo). Ny statustype "Koncept".
- **Ikke vist (mangler oplysninger):** DriverTalk, Djursland Matcher, Company Day, GolfStart Ebeltoft, Tange Sø Golf (behandlet under Morten Paulsen). "Lyngbygaard Golf – BegynderApp" er samme app som GolfStart – begyndergolf.
- SEO: canonical, Open Graph, sitemap (15 sider + 12 projekter), robots (admin og designbibliotek blokeret), JSON-LD (Organization/WebSite), theme-color, favicon, apple-touch-icon.
- Service worker/PWA: se ovenfor. Scope = projektmappen.
- AI-knap: uændret FAQ-assistent (lokal produktguide, ingen rigtig AI), farver tilpasset; panel passer nu over installationsbanner.

## Bevaret
Alle 16 produkter (Problem → Konsekvens → Løsning → Gevinster → Handling), Corporate Screening under Drift & Sikkerhed, CMS, dokumentbibliotek, audit-log, notifikationer, dataadapter, Supabase-forberedelse (inaktiv), Premium Focus, Cinematic Hero, Campaign Popup, Premium Story (om-os). Kontaktformularen viser ærligt, at den ikke er koblet til et backend (ingen falsk succes).

## Ikke gennemført / begrænsninger
- Sammenligning af Nordic-OP og nordic-operations kildefiler (ikke tilgængelige).
- Ingen separat QA-underagent.
- Links til projekters live-løsninger er kun sat, hvor de blev verificeret tidligere (Kystforeningen, GolfStart).
- Admin/CMS bruger localStorage og **ingen ægte login** – det er ikke en flerbrugerdatabase og ikke sikker administration.
- Ikke registreret hos Google Search Console endnu (se nedenfor). Ingen `og:image` (intet egnet billede).
- Telefonnummer i config.json er stadig pladsholder (+45 00 00 00 00).

## Google Search Console
1. Gå til search.google.com/search-console → *Tilføj ejendom* → **URL-præfiks**: `https://johnfinmann-ctrl.github.io/Nordic-OP/`.
2. Bekræft med HTML-tag: indsæt meta-tagget i `<head>` på `index.html`, upload, og tryk *Bekræft*.
3. *Sitemaps* → indtast `sitemap.xml` → *Send*.
4. *URL-inspektion* → forside → *Anmod om indeksering*.

## Uploadvejledning (Nordic-OP)
Pakken har ca. 110 filer; der følger også to delpakker. GitHub-weboverfladen tillader op til 100 filer pr. upload, så brug én af metoderne:
- **Anbefalet:** GitHub Desktop eller git: kopiér ZIP-indholdet ind i en lokal klon af Nordic-OP, commit, push.
- **Weboverflade:** upload i to omgange: (1) mapperne `css`, `js`, `api`, `components`, `data`, `server`, `docs` samt rodfilerne; (2) mapperne `assets` og `pages` og `admin`. Vælg *Commit directly to main* hver gang.
- Tag først en kopi (download ZIP) af nuværende Nordic-OP som sikkerhedskopi.
- Efter upload: åbn siden, og tving opdatering (PC: Ctrl+Shift+R; iPhone: Indstillinger → Safari → Ryd webstedsdata for github.io, eller fjern og geninstaller appen én gang).
