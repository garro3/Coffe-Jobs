Guide de travail Git pour le projet (version courte)

Objectif
- Permettre à toute l'équipe de travailler en parallèle sans casser la branche principale.
- Fournir un petit rappel des commandes et des bonnes pratiques.

Règles rapides
- Ne pas pousser directement sur `main` (ou `master`).
- Chaque tâche/issue -> une branche dédiée.
- Petits commits atomiques et messages clairs.
- Ouvrir une Pull Request (PR) / Merge Request (MR) pour examiner et fusionner.

Convention de nommage de branches (suggestion)
- feature/1234-description-courte (nouvelle fonctionnalité liée à l'issue #1234)
- fix/1234-bug-court
- chore/docs-typo
- hotfix/urgent-description

Commandes utiles (bash)
- config initiale (une seule fois) :
```bash
git config --global user.name "Ton Nom"
git config --global user.email "ton.email@example.com"
```

- créer et basculer sur une nouvelle branche :
```bash
# option 1 (anciennes versions):
git checkout -b feature/1234-ma-fonction
# option moderne:
git switch -c feature/1234-ma-fonction
```

- pousser la branche sur le remote et suivre :
```bash
git push -u origin feature/1234-ma-fonction
```

- récupérer les dernières modifications du remote (sans fusion automatique) :
```bash
git fetch origin
```

- mettre à jour ta branche de travail avec les changements de `main` (2 approches) :
  - rebase (historique linéaire, propre) — bon pour branches locales/private:
```bash
git fetch origin
git rebase origin/main
# résoudre conflits si besoin, puis
git rebase --continue
# si rebase modifie l'historique, repush:
git push --force-with-lease
```
  - merge (conventionnel, sûr pour branches partagées):
```bash
git fetch origin
git merge origin/main
# résoudre conflits si besoin, puis commit
git push
```

- récupérer et intégrer en une seule commande (pull par défaut fait merge) :
```bash
# pull avec rebase (préféré si tu veux éviter des merges locaux):
git pull --rebase origin main
```

- corriger le dernier commit (local) :
```bash
git commit --amend
# puis repush si déjà poussé (attention) :
git push --force-with-lease
```

- stash (sauvegarder travail en cours) :
```bash
git stash push -m "WIP: travail sur feature X"
# pour récupérer:
git stash pop
```

- suppression d'une branche après fusion (local + remote) :
```bash
# supprimer localement:
git branch -d feature/1234-ma-fonction
# supprimer sur remote:
git push origin --delete feature/1234-ma-fonction
```

Bonnes pratiques de commit
- Messages clairs: ligne de titre courte (50 caractères), puis détail si nécessaire.
- Exemples: "feat: add login form" ou "fix: correct fetch bug on users API"
- Faire des commits petits et réversibles.

Workflow recommandé pas-à-pas
1. Créer une branche depuis `main`:
   git fetch origin && git switch -c feature/1234-desc origin/main
2. Travailler, faire plusieurs commits locaux.
3. Pousser la branche: git push -u origin feature/1234-desc
4. Ouvrir une PR/MR sur GitHub/GitLab et demander review.
5. Si la PR nécessite des changements: faire des commits locaux, push (pas besoin de nouvelle PR).
6. Quand la PR est validée et CI passe, fusionner via l'interface (Squash & merge ou Merge commit selon politique).
7. Supprimer la branche (remote + local) et mettre à jour ta `main` locale.

Rebase vs Merge — quand utiliser
- Rebase: garde un historique linéaire, à utiliser pour nettoyer commits d'une branche privée avant fusion.
- Merge: conserve l'historique exact et est plus sûr pour branches partagées. La politique dépend de l'équipe.

Résoudre un conflit (exemple simple)
1. Tu as fait `git rebase origin/main` et un conflit apparaît.
2. Ouvrir le fichier en conflit, éditer les sections marquées `<<<<<<<`, `=======`, `>>>>>>>`.
3. Après avoir résolu:
   git add <fichier_resolu>
   git rebase --continue
4. Si tu veux abandonner le rebase:
   git rebase --abort

Force push en sécurité
- N'utiliser que pour des branches sur lesquelles tu travailles seul ou bien sur accord de l'équipe.
- Préférer `--force-with-lease` à `--force`:
```bash
git push --force-with-lease
```

Conseils d'organisation pour l'équipe
- Protéger `main` : exiger PRs, reviews, tests CI verts.
- Écrire un petit `CONTRIBUTING.md` ou ce `GIT_WORKFLOW.md` pour la nav guide.
- Décider d'une convention (rebase vs merge) et s'y tenir.
- Faire des PRs petites et ciblées.

Cas problématiques et solutions rapides
- Quelqu'un a pushé sur `main` et tu veux intégrer : `git fetch origin && git rebase origin/main` (ou merge).
- Tu as fait un commit sur `main` que tu veux annuler :
  - pas poussé: `git reset --hard HEAD~1`
  - poussé: `git revert <commit>` (crée un commit qui annule)

Ressources utiles
- Pro Git (livre gratuit) : https://git-scm.com/book/fr/v2
- GitHub docs: https://docs.github.com/en

Si tu veux, je peux :
- créer un `CONTRIBUTING.md` plus spécifique au projet (noms de branches, règles CI),
- ou te montrer comment faire un exemple concret dans ce dépôt (créer une branche, faire un commit, push, ouvrir PR) en te guidant pas-à-pas.


---
Fini — dis-moi ce que tu veux que j'ajoute ou si tu veux un exemple concret dans ce repo.