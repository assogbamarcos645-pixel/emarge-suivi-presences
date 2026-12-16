# 03 — Process et workflow appliqués

Ce document trace la méthode réellement suivie pour construire **Emarge**, depuis le cadrage sans code jusqu'aux trois boucles de livraison (Cadrer → Déléguer → Relire → Assumer).

## Phase 1 — Cadrage avant le premier commit de code
- Commit [`afe9bc9`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/afe9bc9) (`docs: cadrage produit, modele de donnees et carte des zones (phase 1)`).
- Rédaction de `docs/01-contexte.md` et `docs/02-architecture.md` (modèle `EtatFormation`, 3 écrans, sécurité CSV/localStorage, carte des zones). Aucune ligne de code produite à cette étape.

## Phase 2 — Chaîne de trois skills et squelette
- Commit [`5d6a9d8`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/5d6a9d8) (`feat: chaine de trois skills, audit et squelette du projet (phase 2)`).
- Audit de 5 skills publiques (`docs/04-audit-skills.md`), recréation de `skills/01-cadrer/SKILL.md` (30 lignes), `skills/02-construire/SKILL.md` (34 lignes) et `skills/03-relire/SKILL.md` (35 lignes), puis création du squelette React/TypeScript/Vitest qui compile (`npm run build`).

---

## Phase 3 — Les trois boucles de livraison

### Boucle 1 — F1 : Gestion des séances et des apprenants
1. **Cadrer** (`skills/01-cadrer/SKILL.md`) : rédaction de `specs/f1-seances-apprenants.md` avec règles de validation (date ISO, titres 2..100 car., unicité, désactivation douce sans perte d'historique) et 5 critères d'arrêt.
2. **Déléguer** (`skills/02-construire/SKILL.md`) : ouverture de la branche `feat/f1-seances-apprenants`, écriture de `tests/f1-gestion.test.ts` (5 tests), implémentation de `src/domain/gestion.ts` et `src/components/GestionView.tsx` — commit [`c9332a6`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/c9332a6).
3. **Relire** (`skills/03-relire/SKILL.md`) : vérification du diff contre `specs/f1-seances-apprenants.md` :
   - Zone humaine (`types.ts`, `validation.ts`, `package.json`) : non touchée.
   - Tests lus ligne par ligne : couvrent bien les doublons insensibles à la casse, le nettoyage des pointages lors d'une suppression de séance et la préservation de l'historique à la désactivation.
   - Verdict : `PRÊT À FUSIONNER`.
4. **Assumer** : fusion explicite sur `main` via `--no-ff` — commit [`525cfa8`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/525cfa8).

### Boucle 2 — F2 : Pointage des présences par séance
1. **Cadrer** (`skills/01-cadrer/SKILL.md`) : rédaction de `specs/f2-pointage-presences.md` (unicité par couple `(seanceId, apprenantId)`, troncature du motif à 160 car., action « Tout marquer présent » limitée aux actifs, `aria-pressed`).
2. **Déléguer** (`skills/02-construire/SKILL.md`) : ouverture de la branche `feat/f2-pointage-presences`, écriture de `tests/f2-pointage.test.ts` (5 tests), implémentation de `src/domain/pointage.ts` et `src/components/AppelView.tsx` — commit [`8aa5ad6`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/8aa5ad6).
3. **Relire** (`skills/03-relire/SKILL.md`) :
   - Vérification que `definirPointage` ignore les identifiants inexistants sans créer d'orphelins.
   - Vérification que `toutMarquerPresent` ne touche pas aux apprenants inactifs ni aux autres séances.
   - Suite complète : 10/10 tests verts, `npm run build` vert. Verdict : `PRÊT À FUSIONNER`.
4. **Assumer** : fusion explicite sur `main` via `--no-ff` — commit [`c51ee87`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/c51ee87).

### Boucle 3 — F3 : Tableau de bord d'assiduité et export CSV
1. **Cadrer** (`skills/01-cadrer/SKILL.md`) : rédaction de `specs/f3-assiduite-export-csv.md` (formule `(presents + retards) / total`, `null` si 0 pointage, alerte `< 80 %`, UTF-8 BOM, séparateur `;`, protection CSV Injection).
2. **Déléguer** (`skills/02-construire/SKILL.md`) : ouverture de la branche `feat/f3-assiduite-export-csv`, écriture de `tests/f3-assiduite-csv.test.ts` (3 tests incluant `=HYPERLINK(...)` et `+CMD|calc`), implémentation de `src/domain/assiduite.ts` et `src/components/AssiduiteView.tsx` — commit [`eaeab43`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/eaeab43).
3. **Relire** (`skills/03-relire/SKILL.md`) :
   - Vérification de la neutralisation CSV Injection (`PREFIXES_INJECTION_CSV`) et de l'absence de `NaN` quand aucun pointage n'existe.
   - Suite complète : 13/13 tests verts, `npm run build` vert. Verdict : `PRÊT À FUSIONNER`.
4. **Assumer** : fusion explicite sur `main` via `--no-ff` — commit [`ead5db3`](https://github.com/assogbamarcos645-pixel/emarge-suivi-presences/commit/ead5db3).
