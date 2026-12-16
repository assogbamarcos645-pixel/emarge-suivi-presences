# 02 — Architecture et carte des zones

Ce document fige les quatre décisions qui ne se délèguent jamais à un agent : **la structure du projet, le modèle de données, la sécurité et les dépendances critiques**.

---

## 1. Choix de structure et dépendances critiques

- **Architecture** : application web monopage (SPA) 100 % côté client, séparation stricte entre le **domaine pur** (`src/domain/` — logique métier et calculs testables sans DOM), la **persistance** (`src/storage/` — lecture/écriture `localStorage` validée) et l'**interface** (`src/components/` — vues React sobres et responsives).
- **Pile et dépendances justifiées** :
  - `react` & `react-dom` (19) : rendu déclaratif des 3 écrans.
  - `vite` + `typescript` : build rapide et typage strict (`strict: true`).
  - `vitest` : exécution rapide des tests unitaires et d'intégration du domaine et de l'export CSV.
  - **Aucune autre dépendance runtime** (CSS natif structuré avec variables CSS, zéro bibliothèque UI lourde, zéro backend requis pour les 3 fonctionnalités).

---

## 2. Modèle de données (conçu à la main)

```ts
export type StatutPresence = 'present' | 'retard' | 'absent';

export interface Apprenant {
  id: string;            // identifiant unique stable (ex: "apr-1")
  nomComplet: string;    // non vide, trimé, 2..80 caractères
  email: string;         // optionnel ou email valide
  actif: boolean;        // permet de retirer un apprenant sans corrompre l'historique
}

export interface Seance {
  id: string;            // identifiant unique stable (ex: "sea-1")
  date: string;          // format ISO YYYY-MM-DD
  titre: string;         // intitulé du module (2..100 caractères)
}

export interface Pointage {
  seanceId: string;
  apprenantId: string;
  statut: StatutPresence;
  motif?: string;        // optionnel, max 160 caractères
}

export interface EtatFormation {
  version: 1;
  nomFormation: string;
  apprenants: Apprenant[];
  seances: Seance[];
  pointages: Pointage[];
}
```

**Règle métier clé** : dans le calcul du taux d'assiduité, `present` et `retard` comptent comme présents (le retard est tracé séparément mais ne compte pas comme absence), `absent` compte comme absent. Un apprenant non encore pointé sur une séance n'est pas comptabilisé au dénominateur tant qu'aucun statut n'est saisi.

---

## 3. Les écrans (3 onglets, utilisables sur mobile)

1. **Appel (F2)** : sélecteur de séance, bouton « Tout marquer présent », liste des apprenants actifs avec 3 boutons tactiles (`Présent`, `Retard`, `Absent`) et champ motif.
2. **Séances & Apprenants (F1)** : formulaire d'ajout de séance, formulaire d'ajout d'apprenant, liste avec suppression/désactivation, bouton « Réinitialiser les données de démo ».
3. **Assiduité & Export (F3)** : 3 indicateurs synthétiques (taux global, séances pointées, alertes < 80 %), tableau par apprenant avec badge d'alerte, tableau par séance et bouton « Exporter CSV ».

---

## 4. Sécurité et règles d'accès

- **Aucun secret** : aucune clé API, aucun jeton, aucun mot de passe dans le dépôt ni dans le bundle client.
- **Protection CSV Injection** : l'export CSV neutralise toute cellule commençant par `=`, `+`, `-`, `@`, `\t` ou `\r` en la préfixant d'une apostrophe avant échappement RFC 4180.
- **Validation des données locales** : les données relues depuis `localStorage` sont validées par un garde de schéma (`src/storage/validation.ts`) ; en cas de JSON corrompu ou de version inconnue, l'application retombe proprement sur les données de démonstration sans planter.
- **Périmètre d'accès** : outil mono-formateur sans compte ni serveur distant (les données restent sur l'appareil du formateur) ; l'authentification multi-utilisateurs est explicitement renvoyée dans `plus-tard.md`.

---

## 5. Carte des zones (Agent vs Humain)

| Zone | Chemins | Droit de l'agent | Règle |
| :--- | :--- | :--- | :--- |
| **Zone Humaine (non délégable)** | `docs/01-contexte.md`, `docs/02-architecture.md`, `src/domain/types.ts`, `src/storage/validation.ts`, `package.json` | Lecture seule / proposition uniquement | Toute modification de modèle, sécurité ou dépendance est relue et réécrite/validée à la main avant fusion. |
| **Zone Partagée (cadrée)** | `specs/*.md`, `skills/*/SKILL.md`, `docs/03-process.md` | Co-rédaction cadrée | L'humain valide chaque critère d'arrêt et chaque verdict d'audit. |
| **Zone Déléguée (sous spec + tests)** | `src/domain/*.ts` (hors `types.ts`), `src/components/*.tsx`, `tests/*.test.ts` | Implémentation sur branche dédiée | Uniquement après spec écrite dans `specs/`, avec tests qui passent et relecture via `skills/03-relire/SKILL.md`. |
