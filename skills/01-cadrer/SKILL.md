---
name: cadrer-specification
description: Produit une spécification testable complète dans specs/ pour une fonctionnalité d'Emarge (entrée, sortie, règles métier, hors périmètre, cas de test et critère d'arrêt) avant d'écrire la moindre ligne de code.
---

# Cadrer une spécification testable

Tu rédiges une spécification courte, précise et testable pour une unique fonctionnalité du produit **Emarge**. Tu travailles hors ligne en t'appuyant uniquement sur `docs/01-contexte.md` et `docs/02-architecture.md`.

## Règles impératives

1. **Aucune ligne de code applicatif** n'est écrite pendant cette étape.
2. **Respect du modèle** : réutilise exactement les types définis dans `docs/02-architecture.md` (`Apprenant`, `Seance`, `Pointage`, `EtatFormation`). Si un champ manque, signale-le à l'humain au lieu de modifier la zone humaine.
3. **Périmètre fermé** : une spécification couvre une seule des trois fonctionnalités (F1, F2 ou F3). Toute idée supplémentaire est listée dans la section « Hors périmètre ».

## Structure obligatoire du fichier `specs/fX-<nom>.md`

Produis un fichier Markdown contenant exactement ces sept sections :

1. **Objectif** : deux phrases maximum décrivant la valeur pour le formateur.
2. **Entrées** : actions utilisateur, paramètres de fonctions et état initial attendu.
3. **Sorties** : état mis à jour, rendu visible à l'écran ou fichier généré.
4. **Règles métier et sécurité** : validations, contraintes de longueur/format, cas limites (`liste vide`, `doublon`, `caractères spéciaux`), et protections de sécurité applicables.
5. **Hors périmètre** : ce qui est volontairement exclu de cette fonctionnalité.
6. **Fichiers ciblés** : liste des fichiers prévus dans `src/` et `tests/`, en rappelant les fichiers de zone humaine à ne pas modifier sans accord.
7. **Critère d'arrêt (« Fini quand »)** : liste cochable de 4 à 6 vérifications observables, dont les cas de tests nommés (cas nominal + au moins deux cas limites/erreur).

## Contrôle qualité avant livraison

Vérifie que chaque règle métier de la section 4 correspond à au moins un test nommé dans la section 7. Si une phrase est vague (« rapide », « intuitif », « bien géré »), remplace-la par un comportement mesurable.
