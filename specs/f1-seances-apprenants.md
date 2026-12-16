# Spécification F1 — Gestion des séances et des apprenants

## 1. Objectif
Permettre au formateur de créer de nouvelles séances de formation, d'ajouter ou de désactiver des apprenants dans la cohorte, et de réinitialiser le jeu de données de démonstration.

## 2. Entrées
- Ajout d'une séance : `date` (`YYYY-MM-DD`) et `titre` (chaîne non vide).
- Suppression d'une séance : `seanceId`.
- Ajout d'un apprenant : `nomComplet` (chaîne non vide) et `email` (optionnel).
- Désactivation / réactivation d'un apprenant : `apprenantId`.
- Réinitialisation des données de démonstration : action bouton.

## 3. Sorties
- Nouvel objet `EtatFormation` immuable contenant la séance ou l'apprenant ajouté/modifié, ou une erreur explicite en français `{ ok: false, erreur: string }`.
- Affichage mis à jour dans l'onglet **Séances & Apprenants** avec les compteurs à jour.

## 4. Règles métier et sécurité
- **Séance** : `date` doit correspondre au format `YYYY-MM-DD` valide ; `titre` trimé doit contenir entre 2 et 100 caractères ; aucun doublon exact `(date, titre)` (insensible à la casse).
- **Suppression de séance** : supprime la séance ainsi que les `pointages` associés pour éviter les orphelins.
- **Apprenant** : `nomComplet` trimé doit contenir entre 2 et 80 caractères ; `email` est optionnel mais s'il est renseigné il doit contenir `@` et un domaine ; aucun doublon actif sur `nomComplet` (insensible à la casse).
- **Désactivation d'apprenant** : passe `actif` à `false` (ne détruit pas les pointages passés afin de préserver l'historique).

## 5. Hors périmètre
- Édition en ligne du nom d'un apprenant déjà créé.
- Import massif CSV d'apprenants (renvoyé à `plus-tard.md`).
- Gestion multi-cohortes.

## 6. Fichiers ciblés
- `src/domain/gestion.ts` (fonctions pures)
- `src/components/GestionView.tsx` (interface)
- `src/App.tsx` (raccordement de l'onglet)
- `tests/f1-gestion.test.ts` (tests unitaires)
- *Zone humaine non modifiée* : `src/domain/types.ts`, `src/storage/validation.ts`, `package.json`.

## 7. Critère d'arrêt (« Fini quand »)
- [ ] `ajouterSeance` ajoute une séance valide et rejette une date invalide, un titre trop court ou un doublon `(date, titre)`.
- [ ] `supprimerSeance` retire la séance et nettoie ses pointages associés.
- [ ] `ajouterApprenant` ajoute un apprenant valide et rejette un nom trop court, un email invalide ou un doublon actif.
- [ ] `basculerActifApprenant` désactive/réactive un apprenant sans supprimer ses pointages historiques.
- [ ] Tous les tests de `tests/f1-gestion.test.ts` et `npm run build` passent à 100 %.
