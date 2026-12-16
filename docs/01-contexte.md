# 01 — Contexte du produit : Emarge

## Qui est l'utilisateur ?
L'utilisateur principal est un **formateur ou coordinateur pédagogique** qui anime une cohorte de 10 à 40 apprenants en présentiel ou en hybride (par exemple un bootcamp de développement logiciel ou une formation courte sur plusieurs semaines). Il anime ses séances depuis son ordinateur portable ou son smartphone, souvent dans une salle où la connexion Internet est instable.

## Quel problème a-t-il aujourd'hui ?
À chaque début de séance, le formateur fait circuler une feuille d'émargement papier ou note les présents dans un tableur peu lisible sur téléphone :
- Les feuilles papier s'égarent ou sont ressaisies manuellement en fin de semaine.
- Calculer le taux de présence par apprenant pour repérer un décrochage (seuil < 80 %) demande des formules manuelles fragiles.
- En fin de module, produire une feuille d'émargement propre pour le responsable pédagogique ou le financeur prend 15 à 30 minutes de mise en forme.

## Comment il fait sans Emarge
Aujourd'hui, il utilise un fichier tableur partagé ou un carnet papier, puis recopie les présences et retards dans un fichier Excel à la fin de chaque semaine pour calculer les pourcentages d'assiduité.

## Ce qui change avec Emarge
**Emarge** permet au formateur de faire l'appel d'une cohorte en un clic sur téléphone ou ordinateur, de visualiser immédiatement le taux de présence par séance et par apprenant, et d'exporter la feuille d'émargement au format CSV en un clic.

## Les trois fonctionnalités retenues (et pas une de plus)
1. **F1 — Gestion des séances et des apprenants** : créer une séance (date, titre du module) et gérer la liste des apprenants de la cohorte, avec des données de démonstration préchargées dès la première ouverture.
2. **F2 — Pointage des présences par séance** : marquer chaque apprenant `Présent`, `Retard` ou `Absent` (avec motif optionnel), action « Tout marquer présent » et sauvegarde automatique dans le navigateur.
3. **F3 — Tableau de bord d'assiduité et export CSV** : calcul automatique des taux de présence (global, par séance, par apprenant avec alerte sous 80 %) et téléchargement d'un export CSV compatible Excel (UTF-8 BOM, séparateur `;`).
