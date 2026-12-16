# 05 — Journal de bord (ce qui a marché, ce qui a échoué)

## Ce qui a bien fonctionné
- **Cadrer avant de coder** : avoir figé `EtatFormation` dans `docs/02-architecture.md` avant la première ligne de code a évité toute refonte du modèle entre F1, F2 et F3.
- **Séparation domaine pur / UI** : isoler `gestion.ts`, `pointage.ts` et `assiduite.ts` a permis d'exécuter les 13 tests Vitest en moins d'une seconde, sans bricolage DOM fragile.
- **Règle des trois fonctionnalités** : plusieurs idées tentantes (import CSV, QR code, export PDF) ont surgi en cours de route ; les envoyer immédiatement dans `plus-tard.md` a évité tout dérapage de périmètre.

## Les échecs réels et reprises à la main

### 1. Blocage du build Vite par Windows Application Control (reprise manuelle en Zone Humaine)
Lors du premier `npm run build` en Phase 2, Rollup a échoué avec `ERR_DLOPEN_FAILED` : la stratégie de contrôle d'application Windows bloquait le binaire natif `@rollup/rollup-win32-x64-msvc/rollup.win32-x64-msvc.node`.
- **Action prise** : intervention manuelle dans `package.json` (Zone Humaine) pour ajouter un `overrides` vers `@rollup/wasm-node`, suppression du `package-lock.json` et réinstallation propre. Le build est ensuite passé en 762 ms.

### 2. Variable inutilisée bloquée par TypeScript strict en Phase 2
Dans le squelette initial de `src/App.tsx`, `setEtat` avait été destructuré par anticipation avant l'arrivée de F1, ce qui a fait échouer `tsc` (`TS6133: 'setEtat' is declared but its value is never read`).
- **Leçon** : même sur un squelette, ne jamais laisser de code « pour plus tard ». Correction immédiate avant le commit de Phase 2.

### 3. Faux positif du scanner sur `writing-plans.md` lors de l'audit
Le scanner local a levé une alerte sur le mot-clé `override` dans `writing-plans.md`. Sans relecture humaine, on aurait pu rejeter le fichier à tort ; la lecture de la ligne 17 a montré qu'il s'agissait d'une phrase bénigne sur les préférences de dossier de l'utilisateur.
- **Leçon** : le scanner signale, l'humain tranche.

## Temps réel passé
- Phase 1 (Cadrage & architecture) : ~20 min
- Phase 2 (Audit des skills, création des 3 skills, squelette + résolution Rollup WASM) : ~35 min
- Phase 3 (3 boucles F1, F2, F3 avec specs, branches, tests et fusions) : ~40 min
- Phases 4–5 (CI/CD GitHub Pages/Vercel, documentation, journal et vérification finale) : ~20 min
