# Spécification F2 — Pointage des présences par séance

## 1. Objectif
Permettre au formateur de réaliser l'appel d'une séance en un clic (`Présent`, `Retard`, `Absent`), d'ajouter un motif court optionnel, ou de marquer tous les apprenants actifs présents d'un seul geste.

## 2. Entrées
- Sélection d'une séance existante (`seanceId`).
- Définition du statut d'un apprenant pour cette séance (`seanceId`, `apprenantId`, `statut`, `motif?`).
- Action globale « Tout marquer présent » pour une séance (`seanceId`).

## 3. Sorties
- Nouvel objet `EtatFormation` immuable où le pointage `(seanceId, apprenantId)` est créé ou remplacé sans doublon.
- Compteur instantané de la séance affichée (`Présents`, `Retards`, `Absents`, `Non pointés`).

## 4. Règles métier et sécurité
- **Unicité** : un seul `Pointage` au maximum par couple `(seanceId, apprenantId)` ; un nouveau pointage remplace le précédent.
- **Validation des références** : si `seanceId` ou `apprenantId` n'existe pas dans l'état, l'état est renvoyé inchangé (aucun pointage orphelin).
- **Motif** : trimé et tronqué à 160 caractères maximum ; s'il est vide après trim, `motif` est omis.
- **Tout marquer présent** : ne pointe que les apprenants dont `actif === true`, en préservant les éventuels pointages historiques d'apprenants inactifs.
- **Accessibilité** : chaque bouton de statut expose `aria-pressed` et le champ motif est associé à un `aria-label` explicite en français.

## 5. Hors périmètre
- Signature manuscrite sur écran tactile.
- Scan QR code par l'apprenant (renvoyé à `plus-tard.md`).
- Notifications automatiques aux absents.

## 6. Fichiers ciblés
- `src/domain/pointage.ts` (fonctions pures)
- `src/components/AppelView.tsx` (interface d'appel mobile-first)
- `src/App.tsx` (raccordement de l'onglet Appel)
- `tests/f2-pointage.test.ts` (tests unitaires)
- *Zone humaine non modifiée* : `src/domain/types.ts`, `src/storage/validation.ts`, `package.json`.

## 7. Critère d'arrêt (« Fini quand »)
- [ ] `definirPointage` crée un pointage, remplace un pointage existant sans doublon et nettoie/tronque le motif à 160 caractères.
- [ ] `definirPointage` ignore proprement un `seanceId` ou `apprenantId` inexistant.
- [ ] `toutMarquerPresent` marque tous les apprenants actifs `present` pour la séance cible sans toucher aux apprenants inactifs ni aux autres séances.
- [ ] `compterStatutsSeance` calcule exactement présents, retards, absents et non pointés.
- [ ] Tous les tests de `tests/f2-pointage.test.ts` et `npm run build` passent à 100 %.
