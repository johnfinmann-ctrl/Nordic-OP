# Portfolio-moduler V1.0 (V4.2)

**Device Showcase** (PC + iPad + mobil) og **Projektportefølje** er genbrugelige og drevet af `data/portfolio.json` og `data/config.json` (`deviceShowcase`, `homeProjects`, `homeIntro`).

- Status: `customer` (kundeløsning), `pilot` (pilotprojekt), `demo` (demonstrationsprojekt). Et pilotprojekt må aldrig vises som kundeleverance.
- Synlighed: kun `visibility:"public"` + mindst ét skærmbillede vises. `hold` forbereder uden at vise.
- Billeder: WebP i `assets/img/showcase/`, helst 1x PC 1440 × 900, iPad 820 × 1180, mobil 390 × 844 (retina: 2x).
- Al tekst escapes; eksterne links vises kun, hvis de starter med `https://`.
- Genbrug til anden kunde: ret JSON-filerne og skærmbillederne. Koden er uændret.

## Referenceprojekter (V4.2)
- `visibility: public|hold` styrer visning; `hold` vises aldrig.
- Skærmbilleder er valgfrie; uden dem vises en geometrisk farveflade.
- Demo-status giver "Demo"-mærke. Forsiden følger `homeProjects.featured`.
- Detaljesiden skjuler tomme felter. Sitemap indeholder de 8 offentlige projekter.
