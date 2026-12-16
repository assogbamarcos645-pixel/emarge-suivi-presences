# Spécification F3 — Tableau de bord d'assiduité et export CSV

## 1. Objectif
Permettre au formateur de consulter instantanément le taux de présence global, par apprenant (avec alerte visuelle sous 80 %) et par séance, puis de télécharger la feuille d'émargement au format CSV compatible Excel.

## 2. Entrées
- L'état courant `EtatFormation` (apprenants, séances, pointages).
- Action utilisateur « Exporter en CSV ».

## 3. Sorties
- Indicateurs synthétiques : taux global (arrondi à l'entier, `null` si aucun pointage), nombre de séances pointées, nombre d'apprenants en alerte (`< 80 %`).
- Tableau par apprenant (présents, retards, absents, taux %, badge `Alerte < 80 %` ou `OK`).
- Tableau par séance (date, titre, présents, retards, absents, taux %).
- Fichier CSV UTF-8 avec BOM (`\uFEFF`), séparateur `;`, en-têtes français : `Date;Seance;Apprenant;Email;Statut;Motif`.

## 4. Règles métier et sécurité
- **Formule de taux** : `(presents + retards) / totalPointes * 100`, arrondi à l'entier le plus proche. Si `totalPointes === 0`, le taux vaut `null` (affiché `—`, aucune division par zéro).
- **Seuil d'alerte** : un apprenant est en alerte si son taux est strictement inférieur à `80` (et qu'il a au moins 1 pointage).
- **Protection CSV Injection** : toute valeur texte commençant par `=`, `+`, `-`, `@`, `\t` ou `\r` est préfixée par une apostrophe `'` avant échappement des guillemets doubles et du séparateur `;` (RFC 4180).
- **Tri de l'export** : lignes ordonnées par date de séance croissante puis par nom d'apprenant.

## 5. Hors périmètre
- Export PDF mis en page (renvoyé à `plus-tard.md`).
- Graphiques d'évolution multi-mois.
- Envoi automatique du CSV par email.

## 6. Fichiers ciblés
- `src/domain/assiduite.ts` (calculs purs et générateur CSV sécurisé)
- `src/components/AssiduiteView.tsx` (tableaux KPI + bouton d'export)
- `src/App.tsx` (raccordement de l'onglet Assiduité)
- `tests/f3-assiduite-csv.test.ts` (tests unitaires)
- *Zone humaine non modifiée* : `src/domain/types.ts`, `src/storage/validation.ts`, `package.json`.

## 7. Critère d'arrêt (« Fini quand »)
- [ ] `calculerSyntheseAssiduite` calcule le taux global, les statistiques par apprenant et par séance en comptant `retard` comme présent.
- [ ] Aucun `NaN` ni division par zéro lorsqu'une formation n'a aucun pointage (`taux === null`).
- [ ] L'alerte `< 80 %` se déclenche exactement sous 80 % (ex. 33 % pour David dans les données de démo) et pas à 80 % ou sans pointage.
- [ ] `genererCsvEmargement` démarre par `\uFEFF`, utilise `;` et neutralise les formules CSV dangereuses (`=`, `+`, `-`, `@`).
- [ ] Tous les tests de `tests/f3-assiduite-csv.test.ts` et `npm run build` passent à 100 %.
