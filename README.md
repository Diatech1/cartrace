# CarTrace

Vérification du numéro de châssis (VIN) pour l'achat de véhicules d'occasion au Sénégal.
Interface française, prix en FCFA, pensé pour mobile d'abord.

## Ce que fait le produit

- **Décodage constructeur gratuit** : valide un VIN (17 caractères, sans I/O/Q), interroge la base publique américaine [NHTSA vPIC](https://vpic.nhtsa.dot.gov/api/) (`DecodeVinValues`) et affiche identité, spécifications, sécurité et origine d'assemblage.
- **Rapport partageable** : route `/rapport/:vin` lisible en lien direct, imprimable en PDF, lien copiable, partage WhatsApp.
- **Contrôles CarTrace (démo)** : score de confiance et 6 contrôles (sinistres, kilométrage, vol, gage, import, rappels) **simulés** de façon déterministe à partir du VIN, toujours signalés « Démo ».
- **Repli hors ligne** : deux rapports de démonstration (snapshots réels vPIC) accessibles via `/rapport/:vin?demo=1`.

## Honnêteté des données

- Les champs constructeur proviennent de NHTSA vPIC et sont étiquetés « Source : NHTSA vPIC » / « Décodage constructeur · NHTSA vPIC ».
- Les contrôles et le score sont simulés et portent un badge « Démo » ainsi qu'une note explicite. CarTrace ne prétend accéder à aucun registre officiel (assurance, gage, douane, carte grise).
- Les témoignages sont illustratifs et signalés comme tels.
- Les boutons de paiement (Wave, Orange Money, abonnement) sont inactifs : un message honnête l'indique.

## Démarrage

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script | Rôle |
|--------|------|
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Typecheck (`tsc --noEmit`) + build production dans `dist/` |
| `npm run preview` | Sert le build de production |
| `npm test` | Suite Vitest (jsdom) |
| `npm run coverage` | Tests + rapport de couverture (seuil 80 % sur `src/lib` et `src/services`) |
| `npm run typecheck` | TypeScript seul |

## Stack

Vite 8, React 19, TypeScript 7, Tailwind CSS v4 (`@tailwindcss/vite`), React Router 7, Fontsource (Sora, Inter, JetBrains Mono), Vitest 5 + Testing Library, axe-core + playwright-core pour les audits navigateur.

## Structure

```
src/
  lib/          # logique pure : vin, format, decode (mapping vPIC), checks (démo), demoReports
  services/     # client HTTP vPIC (timeout 12 s, erreurs typées VinApiError)
  components/   # sections de la landing + composants du rapport + primitives UI
  pages/        # HomePage, ReportPage (/rapport/:vin)
  test/         # setup Vitest
gan-harness/    # spec, rubrique d'évaluation, scripts QA/a11y/OG, feedback, rapports JSON
public/         # favicon, image OG, robots.txt, sitemap.xml, _redirects
```

## Routes

- `/` — page d'accueil (hero + formulaire VIN, étapes, vérifications, aperçu, Sénégal, tarifs, témoignages, FAQ).
- `/rapport/:vin` — rapport véhicule (décodage live).
- `/rapport/:vin?demo=1` — rapport hors ligne pour les deux VIN de démonstration.
- `*` — redirige vers `/`.

## Déploiement

Le site est une SPA : l'hébergeur doit renvoyer `index.html` pour les routes inconnues (déjà configuré pour Netlify via `public/_redirects` ; pour Vercel, ajouter une réécriture `/(.*) → /index.html`). Sans cela, un rafraîchissement direct sur `/rapport/:vin` renvoie une 404 côté serveur.

## QA

Avec le serveur de développement lancé sur le port 5173 et Google Chrome installé :

```bash
node gan-harness/qa.mjs     # parcours réels (VIN invalide, décodage live, FAQ, menu mobile, overflow) → JSON
node gan-harness/a11y.mjs   # audit axe-core (WCAG 2.2 AA + best practices) sur 5 états
node gan-harness/make-og.mjs # régénère public/og-image.png
```
