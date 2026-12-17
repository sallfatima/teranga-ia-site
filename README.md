# Teranga IA — site bilingue

Site Next.js (Pages Router). Français : `/` ; anglais : `/en`.

## Développement

- `npm ci`
- `npm run dev`
- `npm run build`

La nouvelle page se trouve dans `src/components/TerangaSite.tsx`, les contenus bilingues dans `src/components/siteContent.ts` et les styles dans `src/styles/globals.css`.

Le formulaire conserve le point de terminaison Formspree existant et affiche les retours succès/échec. Aucun envoi réel n'est requis pour tester la présentation. Le lien Calendly vide a été supprimé ; l'adresse de contact et LinkedIn existants restent accessibles. L'ancien suivi Google Analytics n'est pas chargé afin de ne pas déclencher de collecte avant un choix de consentement. Un mécanisme de consentement et des mentions légales complètes restent à valider avant réactivation ou publication.

Les cas d'usage sont présentés comme exemples, sans promesses de résultats chiffrés non vérifiées. Le visuel original est optimisé en WebP (`public/images/intelligence-hero.webp`).
