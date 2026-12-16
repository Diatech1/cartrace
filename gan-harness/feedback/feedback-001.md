# Feedback — Itération 001 (build initial)

**Date :** 2026-12-16 · **Verdict :** PASS (8.85 / 10, seuil 7.0) · **Hard fails :** aucun

## Preuves

- **Tests :** `vitest run --coverage` → 8 fichiers, **54/54 tests verts**. Couverture `src/lib` + `src/services` : 98,7 % statements, 98,7 % branches, 97,4 % fonctions, **100 % lignes** (seuil 80 %).
- **Build :** `npm run build` (tsc --noEmit + vite build) → OK, 322 kB JS (99 kB gzip), 44 kB CSS (11 kB gzip).
- **Décodage live (réseau réel) :** `2t1burhe0jc123456` saisi sur `/` → redirection `/rapport/2T1BURHE0JC123456`, titre « 2018 Toyota Corolla », chip « Décodage constructeur · NHTSA vPIC », `document.title` mis à jour (voir `gan-harness/qa-report.json`, `gan-harness/screenshots/report-live-desktop.png`).
- **QA navigateur (Chrome headless via playwright-core) :** 0 erreur console ; aucun débordement horizontal à 390 / 768 / 1440 px ; formulaire invalide → alerte inline + `aria-invalid` ; FAQ accordéon, navigation par ancre, menu mobile, note tarifs « Démo », route VIN invalide : tous vérifiés (`gan-harness/qa-report.json`).
- **Accessibilité (axe-core, WCAG 2.0/2.1/2.2 A+AA + best practices) :** **0 violation** sur 5 états (accueil desktop, accueil mobile menu ouvert, rapport démo, VIN invalide, erreur réseau) — 48 / 48 / 44 / 33 / 35 règles passées. Les points « incomplete » (contrastes sur dégradés décoratifs) ont été vérifiés manuellement : tous ≥ 4,5:1.
- **Captures :** `gan-harness/screenshots/` (accueil desktop/mobile/tablette + sections, rapport démo desktop/mobile, rapport live, VIN invalide, menu mobile).

## Scorecard

| # | Critère | Poids | Note | Justification |
|---|---------|-------|------|---------------|
| 1 | Design visuel | 25 % | 9 | Système cohérent papier/encre/vert profond + accent lime, typographie Sora/Inter/JetBrains Mono, rythme d'espacement régulier, cartes et sections sombres maîtrisées. |
| 2 | Originalité | 15 % | 8 | Motif « trace » (route pointillée + point de passage) décliné dans le logo et les accents ; traitement « dossier papier » distinctif. Structure de landing encore classique. |
| 3 | Craft | 20 % | 9 | Squelette de chargement, états vide/erreur/invalide, repli hors ligne, micro-interactions, styles d'impression, `prefers-reduced-motion`, focus visibles. |
| 4 | Fonctionnalité | 20 % | 9 | Décodage live, validation précise, deep-link, retry après erreur, impression, copie de lien, WhatsApp, 0 erreur console. Réserve : réécriture SPA à prévoir côté hébergement. |
| 5 | Copy & crédibilité | 10 % | 9 | Français soigné (vouvoiement), contexte sénégalais réel, badge « Démo » et notes explicites partout, paiements non fonctionnels annoncés, témoignages illustratifs signalés. |
| 6 | Accessibilité & responsive | 10 % | 9 | 0 violation axe, lien d'évitement, erreurs `aria-live`, libellés associés, 390→1440 sans débordement, contrastes AA. |

**Total pondéré : 2,25 + 1,20 + 1,80 + 1,80 + 0,90 + 0,90 = 8,85 / 10** → PASS.

## Corrections effectuées pendant l'itération

1. Carte d'exemple du hero : le badge flottant « VIN vérifié » masquait le pied de carte → recentré sous la carte.
2. Placeholder VIN tronqué sur mobile → exemple raccourci à 17 caractères.
3. Aperçu du rapport sur la landing : score 88 et kilométrage « cohérent » incohérents avec le vrai rapport démo du VIN `2T1BURHE0JC123456` → aligné (score 73, « Écart relevé · 112 400 km », statut ambre).
4. Statistiques hero inventées (« 12 400+ rapports générés », « 4,8/5 ») → remplacées par des faits produit (0 FCFA, 8 points de contrôle, 5 min).
5. Ordre des titres (h1 → h3 dans le hero) → titre de la carte d'exemple passé en `<p>` ; 0 violation axe.
6. Contraste des placeholders (`text-muted/70`) → `text-muted` ; lien d'évitement « Aller au contenu » ajouté.
7. Import inutilisé, 4 assertions de tests corrigées, `.reveal` forcé visible à l'impression.

## Limites connues / suites possibles

- Paiement et abonnements inactifs (assumé et affiché).
- Contrôles et score simulés (badgés « Démo ») en attendant de vraies sources de données.
- Le décodage live dépend de la disponibilité de l'API publique NHTSA (timeout 12 s, message d'erreur clair, retry, repli démo).
- Réécriture SPA nécessaire sur l'hébergeur (`public/_redirects` fourni pour Netlify).
