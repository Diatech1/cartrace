# Feedback 002 — Redesign des cartes

**Date :** 2026-12-16
**Déclencheur :** « the cards are very ai generic (ai slop). can you improve them? »

## Diagnostic
La V1 empilait partout le même motif : cartes blanches `rounded-2xl/3xl`, badges en pilule, tuiles d'icônes, grilles de 3 colonnes égales. Résultat uniforme et interchangeable, sans lien avec l'univers automobile / documentaire de CarTrace.

## Direction retenue : « dossier d'inspection »
- **Feuilles & registres** : coins à 2–6 px, filets 1 px (`border-line-strong`), en-têtes de section en rail monospace (`Section 01`, `Formula 02`, `Témoignage 01`).
- **Tampons encrés** (`Stamp.tsx`) à la place des pilules arrondies, y compris pour « Démo » et les statuts (`StatusChip`).
- **Registre unique** pour les 8 vérifications (grille hairline 4×2 avec index `01 / 08` et tampons Gratuit/Complet) au lieu de 8 cartes flottantes.
- **Rail d'étapes** numéroté et relié par pointillés pour « Comment ça marche » ; plus de cartes.
- **Tarifs en billets de formule** : rail d'en-tête, séparateur pointillé, ombre dure décalée cyan sur la formule mise en avant.
- **Témoignages en registre divisé** avec initiales carrées et mention « Illustratif ».
- **FAQ en index numéroté** avec carré d'ouverture, sans boîte englobante arrondie.
- **Rapport** : feuilles de section à rail, panneau sombre « Contrôles CarTrace » en grille blueprint, chips de statut en tampons monospace.
- **Formulaire héro** : feuille « Dossier VIN · Décodage constructeur » avec ombre dure décalée ; contrôles et boutons alignés sur le même langage carré.

## Garde-fous conservés
- Libellés d'honnêteté inchangés : « Démo », « Source : NHTSA vPIC », « Témoignages illustratifs », note de démo tarifs (`aria-live`).
- Aucun texte de test, rôle ou attribut ARIA modifié.

## Vérifications
- `npx vitest run` : 54/54 tests passés.
- `npm run build` : `tsc --noEmit` + Vite OK.
- `gan-harness/qa.mjs` : 0 erreur console, aucun débordement à 390 / 768 / 1440 px, parcours clés inchangés.
- `gan-harness/a11y.mjs` : 0 violation axe-core sur les 5 états (un contraste insuffisant sur `/ 08` corrigé au passage).
- Captures : `gan-harness/screenshots/` rafraîchies.

## Verdict
Le langage « dossier d'inspection » est lisible, cohérent sur tout le site et clairement distinctif par rapport aux gabarits SaaS génériques. **PASS.**