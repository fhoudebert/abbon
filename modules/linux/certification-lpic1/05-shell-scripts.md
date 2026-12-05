---
id: lpic1-105
title: { fr: "LPIC-1 105 : shell et scripts" }
description: { fr: "Thème 105 de l'examen 102-500 : fichiers de démarrage du shell, alias et fonctions ; scripts Bash : arguments, code de retour, tests, boucles, substitution de commande, read, shebang" }
level: expert
tags: [linux, LPIC-1, shell, "v:lpic1-5.0", "v:bash-5"]
---

## fichiers-demarrage · single
Quel fichier est lu par Bash pour un shell de connexion (login), et non pour un simple terminal ouvert dans le bureau ?

- [x] `~/.bash_profile` (ou à défaut `~/.bash_login`, puis `~/.profile`)
- [ ] `~/.bashrc`, lu uniquement pour les shells de connexion à distance
- [ ] `~/.bash_logout`, lu au début de chaque session de connexion
- [ ] `/etc/bash.bashrc`, lu uniquement quand l'utilisateur est root

> Un shell de connexion lit d'abord `/etc/profile`, puis le premier de `~/.bash_profile`, `~/.bash_login`, `~/.profile`. Un shell interactif sans connexion lit `~/.bashrc` (et souvent `/etc/bash.bashrc`). Beaucoup de `~/.bash_profile` appellent `~/.bashrc` pour unifier. `~/.bash_logout` est lu à la déconnexion. `/etc/skel` sert de modèle aux nouveaux comptes.

## source · single
Quelle est la différence entre `./config.sh` et `source config.sh` (ou `. config.sh`) ?

- [x] `source` exécute le fichier dans le shell courant : ses variables restent définies après
- [ ] `source` exécute le fichier dans un nouveau shell, qui se ferme à la fin du script
- [ ] `source` affiche le contenu du fichier à l'écran, sans jamais l'exécuter réellement
- [ ] Aucune : les deux formes lancent le script dans le même processus, de la même façon

> `./config.sh` lance un processus enfant : les variables qu'il définit disparaissent avec lui, et il doit être exécutable. `source` lit le fichier dans le shell courant, sans droit d'exécution : c'est ainsi qu'on recharge `~/.bashrc` après l'avoir modifié.

## fonction · single
Comment définir en Bash une fonction `saluer` qui affiche « Bonjour » suivi de son premier argument ?

- [x] `saluer() { echo "Bonjour $1"; }`
- [ ] `function saluer = echo "Bonjour $1"`
- [ ] `alias saluer() = echo "Bonjour $1"`
- [ ] `def saluer: echo "Bonjour $1"`

> On l'appelle ensuite avec `saluer Alice`. Le mot-clé `function saluer { … }` est aussi accepté par Bash. Un alias ne prend pas d'arguments à l'intérieur de son texte : dès qu'il en faut, on écrit une fonction. `declare -f` liste les fonctions, `unset -f` en supprime une.

## arguments · single
Le script `s.sh` est lancé par `./s.sh "a b" c`. Que valent `$#` et `$1` ?

- [x] `$#` vaut 2 et `$1` vaut `a b`
- [ ] `$#` vaut 3 et `$1` vaut `a`
- [ ] `$#` vaut 2 et `$1` vaut `./s.sh`
- [ ] `$#` vaut 1 et `$1` vaut `a b c`

> Les guillemets regroupent `a b` en un seul argument. `$0` est le nom du script, `$1` à `$9` les arguments, `$#` leur nombre, `"$@"` la liste de tous, chacun gardant ses espaces. `shift` décale les arguments d'un cran.

## code-retour · single
Que contient la variable `$?` juste après l'exécution d'une commande ?

- [x] Son code de retour : 0 en cas de succès, une autre valeur en cas d'échec
- [ ] Le nombre de lignes qu'elle a affichées sur la sortie standard
- [ ] Le numéro de processus (PID) de la commande qui vient de finir
- [ ] Le texte du dernier message d'erreur affiché par la commande

> `$$` est le PID du shell courant, `$!` celui du dernier processus lancé en arrière-plan. `&&` enchaîne si la commande a réussi, `||` si elle a échoué. Un script fixe son propre code de retour avec `exit n`.

## test · multiple
Lesquelles de ces conditions Bash sont correctes ?

- [x] `[ -f /etc/passwd ]` est vraie si `/etc/passwd` existe et est un fichier ordinaire
- [x] `[ "$a" = "$b" ]` compare deux chaînes de caractères
- [x] `[ "$n" -gt 10 ]` est vraie si le nombre `n` est plus grand que 10
- [ ] `[ $n > 10 ]` compare deux nombres, comme `-gt`
- [ ] `[-d /tmp]` teste un dossier ; les espaces dans les crochets sont facultatifs

> `[` est une commande (synonyme de `test`) : les espaces sont obligatoires. Dans `[ … ]`, `>` est une redirection : `[ $n > 10 ]` crée un fichier nommé `10`. Opérateurs numériques : `-eq`, `-ne`, `-lt`, `-le`, `-gt`, `-ge` ; fichiers : `-e`, `-f`, `-d`, `-r`, `-w`, `-x` ; chaînes : `=`, `!=`, `-z` (vide), `-n` (non vide).

## for · single
Que fait cette boucle ? `for f in *.jpg; do mv "$f" "photo-$f"; done`

- [x] Elle préfixe par `photo-` le nom de chaque fichier `.jpg` du dossier
- [ ] Elle déplace tous les fichiers `.jpg` dans un dossier nommé `photo`
- [ ] Elle convertit chaque image `.jpg` du dossier au format `.photo`
- [ ] Elle affiche la liste des fichiers `.jpg` sans rien modifier

> Les guillemets autour de `"$f"` protègent les noms contenant des espaces. Autres boucles : `while condition; do … done` et `until`. `seq 1 10` produit une suite de nombres ; `for i in $(seq 1 10)`. `break` sort de la boucle, `continue` passe au tour suivant.

## substitution · single
Quelle ligne range dans la variable `n` le nombre de lignes de `/etc/passwd` ?

- [x] `n=$(wc -l < /etc/passwd)`
- [ ] `n = $(wc -l < /etc/passwd)`
- [ ] `n="wc -l < /etc/passwd"`
- [ ] `$n=(wc -l /etc/passwd)`

> `$(commande)` (ou l'ancienne forme entre accents graves) remplace la commande par sa sortie. Il ne faut pas d'espace autour du `=` : sinon le shell cherche une commande nommée `n`. Pour un calcul : `x=$(( 3 + 4 ))`. Avec `wc -l < fichier`, le nom du fichier n'apparaît pas dans le résultat.

## read · single
Dans un script, comment demander son prénom à l'utilisateur et le ranger dans `prenom` ?

- [x] `read -p "Prénom : " prenom`
- [ ] `input "Prénom : " > prenom`
- [ ] `echo "Prénom : " < prenom`
- [ ] `get prenom --ask "Prénom : "`

> `read` lit une ligne sur l'entrée standard ; `-p` affiche une invite, `-s` masque la saisie (mot de passe), `-r` garde les antislashs. `read a b` range le premier mot dans `a` et le reste dans `b`. `while read ligne; do … done < fichier` lit un fichier ligne par ligne.

## shebang · cloze
Complétez le début de ce script.

= {`#!/bin/bash` ~`//bin/bash` ~`<?bash?>`}
= `if [ $# -ne 1 ]; then echo "Usage : $0 fichier"; exit 1;` {fi ~end ~done}
= `case "$1" in *.txt) echo texte ;; *) echo autre ;;` {esac ~endcase ~done}

> La première ligne, le shebang, choisit l'interpréteur. Chaque structure se ferme par son mot à l'envers : `if … fi`, `case … esac` ; les boucles par `done`. `exit 1` signale une erreur au programme appelant. Le script doit être rendu exécutable par `chmod +x`, ou lancé par `bash script.sh`.

## env-var · short
Quelle commande Bash rend la variable `LANG` disponible pour les programmes lancés depuis le shell ?

= export LANG
= export

> `export LANG=fr_FR.UTF-8` définit et exporte en une seule commande. `export -n` retire l'exportation, `unset` supprime la variable.
