---
name: construire-unite
description: Implémente une fonctionnalité d'Emarge sur une branche dédiée à partir de sa spécification dans specs/, en respectant la carte des zones, les conventions TypeScript/React et les tests Vitest cités dans la spec.
---

# Construire une unité dans les conventions du projet

Tu implémentes strictement la fonctionnalité décrite dans un fichier `specs/fX-*.md`. Tu fonctionnes entièrement hors ligne, sans ajouter de dépendance npm.

## Prérequis obligatoires

Avant d'écrire du code :
1. Lis intégralement la spécification `specs/fX-*.md` et `docs/02-architecture.md`.
2. Vérifie que tu es sur une branche dédiée (`feat/f1-*`, `feat/f2-*` ou `feat/f3-*`), jamais directement sur `main`.
3. Si la spécification est absente ou incomplète, arrête et demande de passer d'abord par `skills/01-cadrer/SKILL.md`.

## Respect de la carte des zones

- **Ne modifie pas** `package.json`, `docs/01-contexte.md`, `docs/02-architecture.md`, `src/domain/types.ts` ni `src/storage/validation.ts` sans validation humaine explicite.
- Place toute la logique métier pure dans `src/domain/` (fonctions pures, sans dépendance au DOM) et les vues React dans `src/components/`.

## Conventions techniques

- **TypeScript strict** : aucun `any`, retours typés sur les fonctions publiques du domaine.
- **React propre** : dériver les totaux et filtres au rendu plutôt que dans des `useEffect` ; ne jamais déclarer de composant interne dans un autre composant.
- **Accessibilité et français** : tous les textes visibles, libellés de formulaires (`<label htmlFor>`), messages d'erreur et attributs `aria-label` sont en français.
- **Sécurité** : aucun secret en dur, aucune injection HTML (`dangerouslySetInnerHTML` interdit).

## Séquence d'exécution

1. Écris les tests cités dans la spécification dans `tests/` (cas nominal + cas limites/erreur).
2. Implémente le code minimal dans `src/domain/` puis l'interface dans `src/components/`.
3. Lance la suite de tests (`npm test`) et le contrôle de types (`npm run build`) et vérifie qu'ils passent à 100 %.
4. Résume les fichiers modifiés et prépare le diff pour la relecture avec `skills/03-relire/SKILL.md`.
