---
id: lpic1-103
title: { fr: "LPIC-1 103 : commandes GNU et Unix" }
description: { fr: "Thème 103 de l'examen 101-500 : variables et environnement ; filtres de texte ; gestion de fichiers et archives ; flux, tubes et redirections ; processus et priorités ; expressions régulières ; vi" }
level: expert
tags: [linux, LPIC-1, shell, "v:lpic1-5.0", "v:bash-5"]
---

## export · single
Après `B=2`, la commande `bash -c 'echo $B'` affiche une ligne vide. Pourquoi ?

- [x] `B` est une variable du shell seulement ; il faut `export B` pour la transmettre aux programmes lancés
- [ ] `B` est en majuscule ; les variables ne doivent s'écrire qu'en minuscules pour être lues par Bash
- [ ] Les apostrophes empêchent toute variable de s'afficher, dans tous les shells et tous les cas
- [ ] Une variable ne garde sa valeur qu'une seconde, puis le shell l'efface automatiquement

> `export` place la variable dans l'environnement, hérité par les processus enfants. `env` et `printenv` affichent l'environnement, `set` toutes les variables et fonctions, `unset` en supprime une. `VAR=valeur commande` définit une variable pour une seule commande. Les apostrophes empêchent bien l'expansion, mais dans le shell parent : c'est le Bash enfant qui développe `$B`.

## path · single
Une commande installée dans `/opt/outil/bin` n'est pas trouvée quand on tape son nom. Que faire ?

- [x] Ajouter le dossier à la variable `PATH`, par exemple `export PATH="$PATH:/opt/outil/bin"`
- [ ] Ajouter le dossier au fichier `/etc/hosts`, qui liste les chemins des commandes du système
- [ ] Renommer le dossier en `/opt/outil/exe`, que le shell explore automatiquement au démarrage
- [ ] Lancer `ldconfig /opt/outil/bin`, qui enregistre les commandes du dossier dans le shell

> Le shell cherche les commandes dans les dossiers de `PATH`, dans l'ordre. Pour rendre le réglage durable, on l'écrit dans `~/.bashrc` ou `~/.profile`. `type` et `which` montrent quel fichier serait lancé. On n'ajoute jamais `.` (le dossier courant) au `PATH`, par sécurité.

## filtres · multiple
Lesquelles de ces commandes donnent le résultat annoncé ?

- [x] `cut -d: -f1 /etc/passwd` affiche le nom de chaque compte
- [x] `sort fichier | uniq -c` compte les occurrences de chaque ligne
- [x] `tr 'a-z' 'A-Z' < fichier` passe le texte en majuscules
- [ ] `wc -l fichier` affiche le nombre de mots du fichier
- [ ] `uniq fichier` supprime tous les doublons, même non consécutifs

> `wc -l` compte les lignes (`-w` les mots, `-c` les octets). `uniq` ne fusionne que les lignes identiques consécutives : on trie d'abord, ou l'on utilise `sort -u`. Autres filtres au programme : `head`, `tail`, `nl` (numéroter), `paste`, `split`, `od` (octal), `zcat`, `bzcat`, `xzcat`, et les sommes `md5sum`, `sha256sum`.

## sed · single
Que fait `sed 's/chat/chien/g' animaux.txt` ?

- [x] Affiche le fichier en remplaçant chaque « chat » par « chien », sans modifier le fichier
- [ ] Remplace dans le fichier lui-même le premier « chat » de chaque ligne par « chien »
- [ ] Supprime du fichier toutes les lignes qui contiennent « chat » ou bien « chien »
- [ ] Affiche seulement les lignes contenant « chat », avec leur numéro devant chacune

> Sans `g`, seule la première occurrence de chaque ligne est remplacée. `sed -i` modifie le fichier sur place. `sed -n '5p'` affiche la ligne 5, `sed '/^#/d'` supprime les lignes de commentaire. Le motif est une expression régulière : `sed -E` active la syntaxe étendue.

## redirections-ordre · single
Laquelle de ces commandes envoie à la fois la sortie standard et les erreurs dans `log.txt` ?

- [x] `commande > log.txt 2>&1`
- [ ] `commande 2>&1 > log.txt`
- [ ] `commande 2> log.txt 1>2`
- [ ] `commande | log.txt 2>1`

> Les redirections se lisent de gauche à droite : `> log.txt` envoie le flux 1 dans le fichier, puis `2>&1` envoie le flux 2 là où va le flux 1. Dans l'ordre inverse, les erreurs partent vers l'ancienne destination du flux 1, l'écran. Bash accepte aussi `&> log.txt`. Flux : 0 entrée, 1 sortie, 2 erreurs.

## tee-xargs · single
Que fait `find . -name "*.tmp" | xargs rm` ?

- [x] Passe les noms trouvés comme arguments à `rm`, qui supprime ces fichiers
- [ ] Envoie le texte de chaque fichier trouvé sur l'entrée standard de `rm`
- [ ] Affiche la liste des fichiers à supprimer sans jamais rien supprimer
- [ ] Copie les fichiers trouvés dans la corbeille avant de les supprimer

> `xargs` transforme l'entrée standard en arguments de commande. Avec des noms contenant des espaces, on utilise `find … -print0 | xargs -0`, ou directement `find … -delete` ou `-exec rm {} +`. `tee` fait l'inverse d'un tuyau unique : `commande | tee fichier` affiche la sortie et l'écrit en même temps dans un fichier.

## tar · single
Quelle commande crée une archive `sauve.tar.gz` compressée avec gzip, à partir du dossier `projet` ?

- [x] `tar czf sauve.tar.gz projet`
- [ ] `tar xzf sauve.tar.gz projet`
- [ ] `tar tzf projet sauve.tar.gz`
- [ ] `gzip -r projet sauve.tar.gz`

> `c` crée, `x` extrait, `t` liste le contenu, `f` désigne le fichier d'archive, `v` détaille ; `z` gzip, `j` bzip2, `J` xz. `gzip`, `bzip2` et `xz` compressent un seul fichier : d'où l'archivage préalable par `tar`. `cpio` et `dd` figurent aussi au programme.

## globbing · single
Dans un dossier contenant `a1.txt`, `a2.txt`, `a10.txt` et `b1.txt`, quels fichiers désigne `a?.txt` ?

- [x] `a1.txt` et `a2.txt`
- [ ] `a1.txt`, `a2.txt` et `a10.txt`
- [ ] Tous les fichiers en `.txt`
- [ ] `a10.txt` seulement

> `?` remplace exactement un caractère, `*` un nombre quelconque (y compris zéro), `[12]` un caractère parmi la liste, `[!a]` tout sauf `a`. C'est le shell qui développe ces motifs avant de lancer la commande, contrairement aux expressions régulières de `grep`.

## nohup-screen · single
Vous lancez par SSH un long traitement sur un serveur. Comment éviter qu'il s'arrête si la connexion est coupée ?

- [x] Le lancer dans `tmux` ou `screen`, ou avec `nohup commande &`
- [ ] Le lancer avec `sudo`, qui protège tous les processus des coupures
- [ ] Le lancer avec `nice -n 19`, qui le détache de la connexion SSH
- [ ] Rien : un processus continue toujours après la fin de la session

> À la déconnexion, le shell envoie le signal HUP à ses tâches. `nohup` le fait ignorer et écrit la sortie dans `nohup.out`. `tmux` et `screen` gardent une session entière, qu'on rattache plus tard (`tmux attach`, `screen -r`). `jobs`, `fg`, `bg` gèrent les tâches du shell courant.

## signaux · single
Quel signal `kill` envoie-t-il par défaut, sans option ?

- [x] SIGTERM (15), qui demande au processus de se terminer proprement
- [ ] SIGKILL (9), qui tue le processus sans qu'il puisse l'intercepter
- [ ] SIGHUP (1), qui demande toujours au processus de redémarrer
- [ ] SIGSTOP (19), qui suspend le processus jusqu'à un SIGCONT

> `kill -l` liste les signaux. SIGKILL et SIGSTOP ne peuvent être ni bloqués ni interceptés. SIGHUP est souvent utilisé par les démons pour relire leur configuration. `killall nom` et `pkill motif` visent des processus par leur nom ; `pgrep` affiche leurs PID.

## nice · single
Quelle affirmation sur la priorité des processus est exacte ?

- [x] La valeur de courtoisie va de -20 (prioritaire) à 19 ; seul root peut la diminuer
- [ ] La valeur va de 0 à 100 ; plus elle est grande, plus le processus est prioritaire
- [ ] `nice` lance un processus en arrière-plan ; `renice` le ramène au premier plan
- [ ] Tout utilisateur peut donner -20 à ses processus pour accélérer ses calculs

> `nice -n 10 commande` lance avec une valeur de 10 (10 est aussi la valeur par défaut de `nice` sans option) ; `renice -n 5 -p PID` change celle d'un processus lancé. Les colonnes `NI` de `top` et `ps -l` l'affichent. Un utilisateur ordinaire peut seulement augmenter la valeur, c'est-à-dire se faire moins prioritaire.

## regex · single
Quelles lignes sélectionne `grep -E '^[0-9]{3}-[0-9]{2}$'` ?

- [x] Celles formées exactement de trois chiffres, d'un tiret puis de deux chiffres, comme `123-45`
- [ ] Celles qui contiennent quelque part au moins trois chiffres, suivis d'un tiret, comme `ab123-456`
- [ ] Celles qui commencent par le chiffre 0 et finissent par le chiffre 9, avec un tiret au milieu
- [ ] Celles qui contiennent les nombres 3 et 2 entre crochets, séparés par un tiret, comme `[3]-[2]`

> `^` ancre au début, `$` à la fin ; `[0-9]` est un chiffre, `{3}` répète trois fois. `-E` active les expressions étendues (`+`, `?`, `|`, `{}` sans antislash), comme l'ancien `egrep`. `grep -F` cherche une chaîne littérale. Options utiles : `-i`, `-v` (inverser), `-c` (compter), `-n`, `-r`.

## vi · cloze
Complétez ces commandes de l'éditeur vi.

= Depuis le mode commande, {`i` ~`x` ~`:q`} passe en mode insertion, et Échap en sort. {`:wq` ~`:q!` ~`dd`} enregistre puis quitte ; {`:q!` ~`:w` ~`yy`} quitte sans enregistrer. {`dd` ~`yy` ~`p`} supprime la ligne courante, {`yy` ~`dd` ~`u`} la copie, `p` la colle.

> vi (ou vim) est présent sur presque tout système Unix : l'examen l'exige. Autres commandes : `/mot` cherche, `n` passe à l'occurrence suivante, `u` annule, `ZZ` enregistre et quitte, `:e!` recharge le fichier. Nano et Emacs sont cités comme autres éditeurs ; `EDITOR` désigne l'éditeur par défaut.
