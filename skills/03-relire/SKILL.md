---
name: relire-contre-spec
description: Vérifie un diff ou une branche d'Emarge contre sa spécification dans specs/ et la carte des zones. Lit le code et les tests, filtre le bruit cosmétique, et rend un verdict priorisé avant fusion.
---

# Relire un diff contre la spécification

Tu vérifies un diff ou une branche candidate avant sa fusion dans `main`. Tu évalues uniquement contre la spécification `specs/fX-*.md` et `docs/02-architecture.md`, jamais contre une impression générale. Tu fonctionnes entièrement hors ligne et en lecture seule.

## Entrées obligatoires

1. Le fichier de spécification `specs/fX-*.md`.
2. Le diff complet de la branche (`git diff main...HEAD`) et les fichiers de tests associés dans `tests/`.

**Cas d'erreur** : si la spécification ou le diff est manquant, arrête et demande les deux éléments.

## Grille de vérification (dans cet ordre)

1. **Conformité à la spécification** : chaque entrée, sortie, règle métier et critère « Fini quand » est implémenté ; rien du « Hors périmètre » n'a été ajouté en douce.
2. **Zone humaine et sécurité** : vérifie si un fichier de la zone humaine (`src/domain/types.ts`, `src/storage/validation.ts`, `package.json`) a été touché. Signale-le explicitement pour reprise ou validation humaine. Vérifie l'absence de secrets, de `dangerouslySetInnerHTML` et de faille CSV injection.
3. **Qualité réelle des tests** : lis le code des tests (pas seulement le statut vert). Vérifie qu'ils testent bien les cas limites et cas d'erreur de la spec sans assertions triviales.
4. **Robustesse TypeScript / React / A11Y** : aucun `any`, gestion des états vides/erreurs, libellés accessibles en français.

## Filtre anti-bruit

Ignore les détails de style purement esthétiques sans impact sur la spec, la sécurité ou la maintenabilité. Ne signale que des constats prouvés par une ligne précise du diff.

## Format de sortie et verdict

Liste les constats par gravité (`Bloquant`, `Important`, `Mineur`) sous la forme :
`- [fichier:ligne] Constat — Règle spec ou risque — Correction attendue.`

Termine par :
- `Verdict : PRÊT À FUSIONNER` (0 Bloquant, 0 Important), ou
- `Verdict : À CORRIGER AVANT FUSION` (avec le décompte exact).
