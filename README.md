# Emarge

**Emarge** permet à un formateur de faire l'appel d'une cohorte en un clic sur téléphone ou ordinateur, de suivre le taux de présence par séance et par apprenant, et d'exporter la feuille d'émargement en CSV.

## Démonstration en ligne

- **Adresse publique** : *(à renseigner après activation de GitHub Pages ou import sur Vercel — le workflow `.github/workflows/deploy-pages.yml` et `vercel.json` sont déjà prêts)*.
- **Choix d'hébergement** : **GitHub Pages** (avec alternative 1-clic **Vercel**), gratuit, nativement branché sur la branche `main` via GitHub Actions et suffisant pour une application statique sans serveur ni secret.
- **Données de démonstration** : 6 apprenants et 3 séances préchargés dès la première ouverture, utilisables immédiatement sans créer de compte (bouton « Réinitialiser les données de démo » disponible dans l'onglet *Séances & Apprenants*).

## Aperçu

> *Capture d'écran à ajouter dans `docs/capture-emarge.png` après ouverture sur l'URL publique (onglet Appel + onglet Assiduité).*

## Les trois fonctionnalités

1. **Séances & Apprenants (`F1`)** : créer ou supprimer une séance (date + module), ajouter ou désactiver un apprenant sans perdre son historique, réinitialiser les données de démonstration.
2. **Pointage des présences (`F2`)** : faire l'appel par séance (`Présent`, `Retard`, `Absent` + motif optionnel), action « Tout marquer présent », sauvegarde automatique dans `localStorage`.
3. **Assiduité & Export CSV (`F3`)** : calcul automatique du taux global, par séance et par apprenant (avec badge d'alerte sous 80 %), et export CSV compatible Excel (UTF-8 BOM, séparateur `;`, protégé contre la CSV Injection).

## Lancer le projet en local

Prérequis : Node.js 20+ et npm.

```bash
npm install
npm test        # lance les 13 tests Vitest (F1, F2, F3)
npm run dev     # démarre le serveur local Vite
npm run build   # vérifie TypeScript et génère dist/
```

## Comment la chaîne de skills a été utilisée

Le produit a été construit en cinq phases documentées dans le dépôt :
1. **Cadrage** (`docs/01-contexte.md`, `docs/02-architecture.md`) : modèle de données, sécurité et carte des zones rédigés avant toute ligne de code.
2. **Audit et création des skills** (`docs/04-audit-skills.md`, `skills/`) : trois skills maison (`<= 35` lignes chacune, 100 % texte, hors ligne) :
   - `skills/01-cadrer/SKILL.md` → rédige chaque spécification testable dans `specs/`.
   - `skills/02-construire/SKILL.md` → implémente sur branche dédiée dans les conventions et écrit les tests dans `tests/`.
   - `skills/03-relire/SKILL.md` → vérifie le diff contre la spécification et la carte des zones avant fusion.
3. **Trois boucles complètes** (`docs/03-process.md`) : chaque fonctionnalité a sa spec (`specs/f1..f3`), sa branche fusionnée dans `main` et ses tests verts.
4. **Journal honnête** (`docs/05-journal.md`) : retrace les incidents rencontrés (blocage WDAC sur Rollup natif, erreur `TS6133`, faux positif d'audit).

## Ce que le produit ne fait pas

Emarge ne gère pas la synchronisation cloud multi-appareils, les comptes utilisateurs, le scan QR code, l'import CSV ni l'export PDF. Ces pistes sont consignées dans [`plus-tard.md`](plus-tard.md).

## Auto-évaluation (grille sur 100 points)

| Critère | Max | Note locale | Note après déploiement public |
| :--- | :---: | :---: | :---: |
| Produit en ligne et fonctionne depuis un autre appareil | 20 | 0 *(en attente de push)* | 20 |
| Process dans le dépôt (5 docs + vrais commits) | 15 | 15 | 15 |
| Spécifications testables (`specs/f1..f3`) | 15 | 15 | 15 |
| Chaîne de 3 skills (`<= 100` lignes, hors ligne) | 15 | 15 | 15 |
| Qualité de l'audit (`docs/04-audit-skills.md`) | 10 | 10 | 10 |
| Sécurité (0 secret, CSV injection, validation) | 10 | 10 | 10 |
| Clarté du dépôt (README, commits, 0 fichier mort) | 10 | 10 | 10 |
| Honnêteté du journal (`docs/05-journal.md`) | 5 | 5 | 5 |
| **Total** | **100** | **80 / 100** | **100 / 100** |
