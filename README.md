# Teranga IA — site bilingue

Site Next.js (Pages Router). Français : `/` ; anglais : `/en`.

## Développement

- `npm ci`
- `npm run dev`
- `npm run build`

La nouvelle page se trouve dans `src/components/TerangaSite.tsx`, les contenus bilingues dans `src/components/siteContent.ts` et les styles dans `src/styles/globals.css`.

Le formulaire conserve le point de terminaison Formspree existant et affiche les retours succès/échec. Aucun envoi réel n'est requis pour tester la présentation. Le lien Calendly vide a été supprimé ; l'adresse de contact et LinkedIn existants restent accessibles. L'ancien suivi Google Analytics n'est pas chargé afin de ne pas déclencher de collecte avant un choix de consentement. Un mécanisme de consentement et des mentions légales complètes restent à valider avant réactivation ou publication.

Les cas d'usage sont présentés comme exemples, sans promesses de résultats chiffrés non vérifiées. Le visuel original est optimisé en WebP (`public/images/intelligence-hero.webp`).

## Contrôles qualité

```bash
npm ci
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

La suite Playwright vérifie la navigation, le responsive (1440, 390 et 320 px), le catalogue, les fiches, la version anglaise, les pages d’information sur les données et le formulaire. Les requêtes Formspree des tests automatisés sont interceptées : aucun message réel n’est envoyé. La CI GitHub exécute ces vérifications sur les pull requests et sur `main`.

Le formulaire en production utilise Formspree. Tester périodiquement la réception effective dans la boîte de destination autorisée. Les pages d'information sur les données décrivent le fonctionnement du formulaire ; compléter les mentions légales et les détails de conservation une fois les informations exactes de l'éditeur validées.
