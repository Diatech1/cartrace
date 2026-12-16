# CarTrace — Product Spec (v1.0)

**One-liner:** French-first VIN ("numéro de châssis") check service for used-car buyers, importers and dealers in Senegal.

**Positioning:** "Un VIN. Toute l'histoire du véhicule." Trustworthy, fast, mobile-money native.

## Audience
- Particuliers buying a used car in Dakar / regions (mobile-first, WhatsApp-native)
- Importers (Europe/USA → Dakar port) verifying before customs clearance
- Small dealers needing repeat reports

## Goals
1. Convert a skeptical buyer in <10 seconds: clear value, real sample report, FCFA pricing.
2. Working VIN decode end-to-end (real manufacturer data via NHTSA vPIC, free, no key).
3. Credible Senegal localization: French copy, FCFA, Wave / Orange Money, Dakar contact, import & carte grise context.

## Non-goals
- No backend, no auth, no real payments in v1 (payment CTAs are UI only, clearly non-functional).
- No fabricated claims of official government access.

## Honesty policy (hard requirement)
- Manufacturer fields come from NHTSA vPIC and are labeled "Source : NHTSA vPIC".
- Risk checks (accidents, odometer, theft, lien) are **not** available from that API. Any simulated values MUST carry a visible "Démo" badge and an explanatory note. Never present simulated risk data as verified fact.
- If the API fails, show a real error state + retry; offer 2 documented demo VINs (e.g. 1HGCM82633A004352, WVWZZZ1JZXW000001) with a "démo" banner.

## Pages / routes
- `/` — landing page with embedded VIN check.
- `/rapport/:vin` — full report view (deep-linkable, loading / error / not-found states).
- 404 → redirect home with toast.

## Landing sections (in order)
1. Sticky nav: wordmark + shield mark, links (Comment ça marche, Vérifications, Tarifs, FAQ), CTA "Vérifier un VIN".
2. Hero: eyebrow, H1, subhead, VIN form (label, 17-char hint, inline validation, submit), microcopy (17 caractères · Sans carte bancaire · Résultat en ~15 s), trust stats, right-side sample report card with "Démo" badge.
3. Comment ça marche — 3 steps (VIN → paiement mobile → rapport).
4. Ce que le rapport révèle — 8 check cards with included/soon status.
5. Aperçu du rapport — realistic report preview (identity + specs + safety).
6. Pensé pour le Sénégal — import/douane, carte grise, contrôle technique, assurance, Wave/Orange Money.
7. Tarifs — Gratuit / Complet 5 000 FCFA / Concessionnaire 25 000 FCFA·mois.
8. Témoignages — 3 short quotes.
9. FAQ — accordion, 6 questions (incl. "où trouver le VIN").
10. CTA final + footer (Dakar, WhatsApp, email, legal, NHTSA attribution, demo disclaimer).

## VIN tool behavior
- Normalize: trim, uppercase, strip spaces/hyphens.
- Validate: exactly 17 chars, A–Z0–9 only, reject I/O/Q; no checksum enforcement (non-NA VINs).
- Decode: GET vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/{vin}?format=json, 12 s timeout, map fields, ignore empty strings.
- Fields shown: Make, Model, ModelYear, Series/Trim, BodyClass, DriveType, EngineCylinders, DisplacementL, EngineHP, FuelTypePrimary, TransmissionStyle, Doors, Manufacturer, PlantCity/PlantCountry, VehicleType, GVWR, ABS, ESC, FrontAirbags, SeatBelts.
- Report: identity header, spec grid, safety grid, assembly origin, CarTrace checks panel (Démo), trust score (Démo), print, copy link, WhatsApp share.
- Errors: invalid VIN (inline, aria-live), API unreachable (retry + demo VINs), VIN decoded with no Make/Model (friendly "VIN non reconnu").

## Design direction
- Mood: precision instrument, not car-classifieds. Calm confidence.
- Palette: ink #0A0F1C, paper #F7F4EC (warm sand), surface #FFFFFF, primary deep green #0B6B4F, accent lime #C8F169, warning amber #D97706, danger #B91C1C.
- Type: Sora (display) + Inter (body) + JetBrains Mono (VIN), via @fontsource-variable.
- Motif: dotted "trace" route lines / radar arcs; thin 1px borders; 20–24px radii; soft layered shadows; subtle grain on hero.
- Motion: reveal-on-scroll, respect prefers-reduced-motion, no gratuitous parallax.
- Mobile-first; nav drawer; tap targets ≥44px.

## Content rules
- French (Senegal), tutoiement avoided — use "vous". No emoji in UI. Numbers with narrow spaces (5 000 FCFA).
- Microcopy honest: "Rapport d'exemple", "Démo", "Données constructeur".
- No lorem ipsum anywhere.

## Tech
- Vite + React 19 + TypeScript + Tailwind CSS v4 (@tailwindcss/vite) + react-router-dom.
- Vitest + @testing-library/react + jsdom for tests; `tsc --noEmit` must pass; `npm run build` must pass.
- SEO: FR lang, title/description, OG/Twitter tags, JSON-LD (Organization, Service, FAQPage), inline SVG favicon.
- A11y: landmarks, labelled inputs, visible focus, aria-live errors, accordion semantics, AA contrast, keyboard-only usable.

## Acceptance criteria
1. Entering a real 17-char VIN returns decoded make/model/year from the live API; loading, error and unrecognized states all handled.
2. `/rapport/:vin` deep link works on refresh (dev server fallback) and renders the same report.
3. All landing sections present with real French copy; zero placeholder text.
4. Responsive at 375 / 768 / 1280 px with no horizontal scroll; nav drawer usable.
5. Print stylesheet produces a clean 1-page report.
6. `npm test` green, ≥80% coverage on `src/lib`, `npm run build` green.
7. Lighthouse-style manual checks: contrast AA, focus visible, images/SVG labelled, no console errors.
8. Simulated data visibly badged "Démo" everywhere it appears.
