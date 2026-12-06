# Nordic Operations V5.2 – TRICKS Signature Design (5. december 2026)

Versionsnummer **5.2.0**. Tidligere rapporter: `docs/v5.1-rapport.md`, `docs/v5.0-rapport.md`.

## Nyt
- **Philosophy Signature** (Ramme 1) på forsiden, efter præsentationen af løsningerne og før projekterne. Mørkegrøn baggrund, første budskab hvid, andet guld, tynd asymmetrisk guldbølge (SVG), afrundede hjørner, "Fleksibilitet · Ejerskab · Digital frihed". Kompakt variant på forsiden.
- **Future Ready Signature** (Ramme 2) på siden **Dit ejerskab**: mørkegrøn gradient, gyldne geometriske SVG-hjørner øverst til højre og nederst til venstre, hvid/gylden typografi, tynd gylden skillelinje, punktliste, "FUTURE READY".
- Begge er genanvendelige HTML/CSS/SVG-komponenter (`js/signatures.js`, `css/signatures.css`), ikke billeder. Teksten ligger i `data/config.json` → `signatures`, er rigtig HTML (semantisk `section`/`h2`/`ul`) og responsiv. Tilføjet til designbiblioteket som **Modul 9 (Philosophy Signature)** og **Modul 10 (Future Ready Signature)**. Mørkegrøn bruges kun i disse komponenter.
- **Officiel kontaktmail:** nordicoperationsdk@gmail.com (config, kontaktside, Om os, AI-svar). Ingen telefonnumre findes tilbage.
- Cache-version `nordic-ops-v5-2-signature`; nye filer forhåndscachet. SEO, canonical, sitemap, manifest og Nordic AI uændret. Alle produkter og referenceprojekter bevaret.

## Hvad der IKKE kunne gøres
1. **Designreferencerne (de to "vedhæftede designrammer") var ikke vedhæftet** – kun et gammelt skærmbillede af Chrome Web Store kom med. Komponenterne er bygget efter din tekstbeskrivelse og skal sammenlignes med referencerne; send dem, så justerer jeg bølgeform, hjørnegeometri og proportioner.
2. **Det originale Nordic Operations-logo kunne ikke genfindes**: ingen logofil er uploadet, og Nordic-OP-kildefilerne er ikke tilgængelige. Midlertidigt guld-tekstlogo er stadig i brug. **Upload logofilen (SVG/PNG) og/eller ZIP af Nordic-OP-repoet.**
3. Ken Burns-hero er rettet i V5.1 (5 slides, autentiske Kystforeningen-billeder, 4 sek.). Der findes stadig kun tre kildebilleder; flere ønskes.

## Kontrol af løfter om ejerskab og overdragelse
Jeg har **ingen adgang til kundeaftaler eller leverancedokumenter**, så løfterne kan ikke bekræftes juridisk. Det jeg kan se:
- Teksten "Fuldt ejerskab ved overdragelse" og "Frihed til at vælge leverandør" er **kategorisk** og gengivet som angivet. Jeg har tilføjet en hedget linje under komponenten: *"Omfanget af overdragelse og ejerskab afklares for hvert projekt."* Fjern den, hvis den ikke ønskes.
- **Støtter løftet:** statiske GitHub Pages-løsninger med åbne webstandarder (HTML/CSS/JS, ingen build); Djurslands Veteraner er tilrettelagt, så foreningen selv ejer Google-konto, Sheet og Brevo.
- **Kræver afklaring før løftet gælder generelt:**
  - RetailPackPro er en multi-tenant SaaS på Supabase (platformen ejes af jer; kunden får normalt ikke "fuldt ejerskab").
  - GolfStart bruger en Cloudflare Worker til sin AI-chat (ekstern afhængighed).
  - Flere pilotprojekter bruger Supabase eller Brevo.
  - "Udviklet med AI" er korrekt for udviklingsprocessen, men må ikke forstås som, at produkterne indeholder AI; Nordic AI på hjemmesiden er en lokal FAQ-assistent.
- Anbefaling: lav en kort standardtekst i tilbud og kontrakt (hvad overdrages: kildekode, domæne, data, konti, dokumentation; hvad forbliver hos Nordic Operations).

## Tests (faktisk kørt)
- Sider/links/JS: 85/85. Crawl af alle sider og 8 produktsider: ingen JS-fejl. Hero: 4 skærmstørrelser, ingen overlap/404. Signaturer renderet på PC (1440), iPad (820), iPhone (390): ingen horisontal overflow, ingen JS-fejl.
- Nordic AI: 82/83 (testforudsætning om installationsbanner).
- Axe: forside og Dit ejerskab uden fund; kun designbibliotek-etiketter (noindex-side).
- Forsidehøjde: PC 3236 px (V5.1: 2922; V4.2: 2874), iPhone 3419 (V5.1: 3074). Forlængelsen skyldes Ramme 1 (ønsket). Kan opvejes ved at trimme Premium Focus på forsiden, som delvist overlapper (ejerskab) – efter godkendelse.
- Ikke gennemført: test på rigtige enheder/Safari/Firefox, QA-underagent, live-kontrol af reference-URL'er.

## Upload
Se `docs/v5.1-rapport.md` (upload-afsnit): to uploadpakker ≤ 100 filer, sikkerhedskopi først, derefter tving opdatering af cache.
