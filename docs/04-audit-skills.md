# 04 — Audit des skills publiques consultées

Chaque skill publique retenue comme source d'inspiration a été téléchargée en quarantaine hors du dossier actif de l'agent, passée au scanner local (caractères Unicode invisibles, commentaires HTML, URLs externes, jetons shell/outils), relue en lecture seule puis tranchée humainement avant de recréer nos trois skills maison (`<= 100` lignes, 100 % texte, hors ligne).

## 1. Pour `skills/01-cadrer/SKILL.md`

### `writing-plans` (`obra/superpowers`)
- **Source** : [github.com/obra/superpowers — `skills/writing-plans/SKILL.md`](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) (MIT)
- **Pièges vérifiés** : 0 caractère Unicode invisible, 0 commentaire HTML, 0 URL externe. Le scanner a signalé `override` (**ligne 17** : *« User preferences for plan location override this default »* — faux positif bénin après relecture humaine) et `bash`. En revanche, les **lignes 14 et 59** couplent la skill à d'autres skills externes (`superpowers:using-git-worktrees`, `superpowers:subagent-driven-development`).
- **Verdict : À nettoyer** (204 lignes, dépendance à l'écosystème `superpowers`).
- **Repris** : cartographie explicite des fichiers touchés (**lignes 25–30**) et critères vérifiables par étape (**lignes 45–50**).
- **Écarté** : le couplage aux worktrees et le chemin imposé `docs/superpowers/plans/`.

---

## 2. Pour `skills/02-construire/SKILL.md`

### `test-driven-development` (`obra/superpowers`)
- **Source** : [github.com/obra/superpowers — `skills/test-driven-development/SKILL.md`](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md) (MIT)
- **Pièges vérifiés** : 0 caractère invisible, 0 commentaire HTML, 0 URL externe, aucun ordre caché ; 1 mention `bash` pour lancer les tests.
- **Verdict : À nettoyer** (330 lignes, largement au-dessus de notre budget de 100 lignes).
- **Repris** : la discipline « test d'abord, code minimal ensuite, vérification verte » (**lignes 10 et 47–60**).
- **Écarté** : les longs tableaux d'exemples génériques et le diagramme Graphviz non indispensable.

### `vercel-react-best-practices` (`vercel-labs/agent-skills`)
- **Source** : [github.com/vercel-labs/agent-skills — `skills/react-best-practices/SKILL.md`](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) (MIT)
- **Pièges vérifiés** : 0 caractère invisible, 0 commentaire HTML, 0 URL externe, 0 commande shell ; renvoie toutefois vers 70 fichiers locaux absents (`rules/*.md`, `REFERENCE.md`, **lignes 136–149**).
- **Verdict : À nettoyer** (149 lignes, dépendance aux fichiers annexes et biais Next.js/RSC).
- **Repris** : dériver l'état au rendu plutôt que dans des `useEffect` (**ligne 83**), éviter les composants imbriqués (**ligne 92**).
- **Écarté** : les règles spécifiques à Next.js et Server Actions.

---

## 3. Pour `skills/03-relire/SKILL.md`

### `requesting-code-review` (`obra/superpowers`)
- **Source** : [github.com/obra/superpowers — `skills/requesting-code-review/SKILL.md`](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md) (MIT)
- **Pièges vérifiés** : 0 caractère invisible, 0 commentaire HTML, 0 URL externe ; 1 bloc `bash` git local (**lignes 28–31**) et dépendance à un fichier compagnon absent `code-reviewer.md` (**lignes 35 et 69**).
- **Verdict : À nettoyer**.
- **Repris** : priorisation `Bloquant / Important / Mineur` (**lignes 43–47**).
- **Écarté** : le dispatch obligatoire d'un subagent externe.

### `code-review` (`anthropics/claude-plugins-official`)
- **Source** : [github.com/anthropics/claude-plugins-official — `plugins/code-review/commands/code-review.md`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-review/commands/code-review.md) (Apache-2.0)
- **Pièges vérifiés** : 0 caractère invisible, 0 commentaire HTML ; mais **ligne 2** (`allowed-tools`) autorise `gh pr comment` et un outil MCP d'écriture GitHub, **2 URLs externes** (**lignes 104–106**) et **18 jetons CLI/outils**. De plus, la **ligne 86** exclut le manque de tests et les failles de sécurité générales.
- **Verdict : À rejeter** (dépendante réseau/GitHub et incompatible avec notre grille de sécurité).
- **Repris** : uniquement le principe « high signal » (**lignes 42–52** : ignorer les nitpicks cosmétiques et prouver chaque constat dans le diff).
- **Écarté** : toute dépendance réseau, `gh CLI`, MCP et exclusion des tests/sécurité.
