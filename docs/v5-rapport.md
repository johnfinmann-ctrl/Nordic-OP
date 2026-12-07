# Nordic Operations V5.3 – Slogan, signaturer og kontakt (7. december 2026)

Versionsnummer **5.3.0**. Tidligere rapporter: `docs/v5.2-rapport.md`, `v5.1`, `v5.0`.

## Kontaktoplysninger (kun e-mail)
- Officiel e-mail **nordicoperationsdk@gmail.com** i `config.json` (eneste kilde), kontaktside, Om os, forsidens kontaktfelt, footer (klikbar `mailto:` på alle sider), JSON-LD (Organization + ContactPoint), meta description/og:description på kontaktsiden.
- Fjernet: pladsholder-telefonnummer, gammel e-mail og `linkedin: "#"`. Ingen `tel:`-links. (Gamle rapporter nævner nu kun "tidligere pladsholder, fjernet".)
- **Kontaktformular:** viser ingen falske bekræftelser. Knappen åbner brugerens e-mailapp med udfyldt besked; teksten oplyser, at mailen først er sendt, når brugeren selv sender den. Testet: ingen dialog, ingen tak-/sendt-tekst.
- **Nordic AI** henviser til e-mailen ved kontaktspørgsmål, ukendte spørgsmål og sessionsgrænse (klikbart link). Stadig lokal FAQ-assistent.

## Slogan og signaturer
- Officielt slogan **"Det er tid til at tænke nyt."** på første Ken Burns-slide (h1) med løftet "Vi udvikler. Du ejer." som undertekst; også som `site.slogan`/`tagline` (footer) og i JSON-LD.
- **Nordic Think New Signature** (Modul 11), **Nordic Philosophy Signature** (Modul 9), **Nordic Future Ready Signature** (Modul 10) i `js/signatures.js` + `css/signatures.css`; HTML/CSS/SVG, tekst i `config.json → signatures`. Farver: #112E27, #1C4136, guld #C9A768, lys guld #D5B475, hvid. Registreret i designbiblioteket.
- Placering: Think New = første Ken Burns-slide (sloganet) – selve rammen ligger i designbiblioteket og er klar til brug som afslutning på forsiden, hvis ønsket (vil forlænge forsiden ca. 300 px). Philosophy = forsiden efter løsningerne. Future Ready = Dit ejerskab. Ingen tre store rammer efter hinanden.

## Det der IKKE er opfyldt – skal leveres af jer
1. **Designreferencerne (billederne) var ikke vedhæftet** i nogen af de seneste beskeder. Rammerne er bygget efter tekst og farvekoder; "så præcist som muligt" kan ikke garanteres. Screenshots følger til sammenligning. Send referencerne, så justeres bølge, hjørner, tekststørrelser og balance.
2. **Det originale Nordic Operations-logo**: ingen logofil og ingen Nordic-OP-kildefiler er tilgængelige. Midlertidigt guld-tekstlogo er i brug. Upload logoet (SVG/PNG).
3. Ken Burns: kun tre kildebilleder (Kystforeningen PC/iPad/mobil; to slides er udsnit). Alle billeder indlæses, ingen tomme felter.

## Tests (kørt)
Sider/links/JS 85/85; crawl og produktsider uden JS-fejl; Nordic AI 82/83 (testforudsætning om installationsbanner); hero på PC/iPad/iPhone/Android uden overlap; axe: kun designbibliotek-etiketter (noindex). Forsidehøjde PC 3251 px / iPhone 3461 px (V4.2: 2874 / 3658) – øget pga. Philosophy-rammen. Ikke gennemført: rigtige enheder, Safari/Firefox, QA-underagent, live-kontrol af reference-URL'er.
