---
id: astuces-01
title: { fr: "Astuces : le terminal efficace" }
description: { fr: "Complétion, historique, mot de passe invisible, copier-coller, interrompre et suspendre, alias, chercher des fichiers et du texte, lire les journaux, place disque, liens" }
level: approfondissement
tags: [linux, shell, astuces, "v:bash-5"]
---

## tab · single
Vous tapez `cd Doc` dans le terminal. Quelle touche complète le nom en `Documents/` ?

- [x] Tab : la complétion finit le nom ; un double appui liste les choix possibles
- [ ] Entrée : le shell devine le dossier le plus proche et s'y rend aussitôt
- [ ] Échap : elle ouvre un menu graphique pour choisir le dossier à la souris
- [ ] F1 : elle affiche l'aide de `cd` avec la liste des dossiers existants

> La complétion marche pour les commandes, les fichiers, et souvent les options et les noms de paquets. Elle évite les fautes de frappe : si rien ne se complète, c'est souvent que le nom est faux. Le meilleur réflexe du terminal.

## ctrl-r · single
Vous avez tapé hier une longue commande `rsync`. Comment la retrouver sans la retaper ?

- [x] Ctrl+R puis quelques lettres : le shell cherche dans l'historique, Entrée la relance
- [ ] Ctrl+Z puis le nom de la commande : le shell rouvre la dernière session de la veille
- [ ] Il faut la retaper : le shell oublie tout l'historique à chaque fermeture du terminal
- [ ] `rsync --last`, option commune à toutes les commandes pour relancer l'appel précédent

> Ctrl+R répété remonte aux occurrences plus anciennes ; Ctrl+G abandonne. Les flèches haut et bas parcourent l'historique, `history` l'affiche en entier (gardé dans `~/.bash_history`). `!!` rappelle la dernière commande : `sudo !!` la relance en administrateur.

## mot-de-passe · single
Après `sudo apt update`, vous tapez votre mot de passe mais rien ne s'affiche à l'écran. Que se passe-t-il ?

- [x] C'est normal : la saisie est masquée, sans étoiles ; on tape puis on valide par Entrée
- [ ] Le clavier est bloqué : il faut redémarrer l'ordinateur pour retrouver la saisie
- [ ] Le compte n'a pas de mot de passe : il suffit d'appuyer sur Entrée sans rien taper
- [ ] Le terminal attend la souris : il faut cliquer dans la fenêtre avant de pouvoir taper

> Ne pas afficher même des étoiles évite de révéler la longueur du mot de passe. Sur Linux Mint, des astérisques s'affichent par défaut. Après une saisie réussie, `sudo` ne redemande pas le mot de passe pendant quelques minutes (15 par défaut).

## copier-coller · single
Dans la plupart des terminaux, quel raccourci colle le texte copié ?

- [x] Ctrl+Maj+V, car Ctrl+C sert déjà à interrompre une commande
- [ ] Ctrl+V, exactement comme dans toutes les autres applications
- [ ] Alt+P, raccourci commun à tous les terminaux depuis Unix
- [ ] Aucun : le terminal refuse le texte copié, par sécurité

> Ctrl+Maj+C copie. Autre astuce propre à Linux : sélectionner un texte le copie, un clic du bouton du milieu (la molette) le colle. Prudence avec les commandes copiées depuis un site : les lire avant de les exécuter.

## ctrl-c-z · single
Quelle est la différence entre Ctrl+C et Ctrl+Z dans le terminal ?

- [x] Ctrl+C interrompt la commande ; Ctrl+Z la suspend, `fg` la reprend
- [ ] Ctrl+C copie la commande ; Ctrl+Z annule la dernière commande lancée
- [ ] Ctrl+C ferme le terminal ; Ctrl+Z ferme seulement l'onglet en cours
- [ ] Aucune : les deux arrêtent définitivement la commande, sans retour

> Ctrl+Z met le programme en pause (on dit « stoppé ») ; `fg` le ramène au premier plan, `bg` le relance en arrière-plan, `jobs` liste ces tâches. Pour lancer d'emblée en arrière-plan : `commande &`. Ctrl+D, lui, signale la fin de la saisie et ferme le shell sur une ligne vide.

## alias · single
Vous tapez souvent `ls -lah`. Comment créer un raccourci `ll` qui reste après redémarrage ?

- [x] Ajouter `alias ll='ls -lah'` dans le fichier `~/.bashrc`
- [ ] Taper `alias ll='ls -lah'` une fois : il est gardé pour toujours
- [ ] Renommer la commande `ls` en `ll` dans le dossier `/usr/bin`
- [ ] Ajouter `ll=ls -lah` dans le fichier système `/etc/passwd`

> Un alias tapé dans le terminal disparaît à sa fermeture. `~/.bashrc` est lu à chaque ouverture d'un terminal Bash ; `source ~/.bashrc` l'applique tout de suite. Avec Zsh, c'est `~/.zshrc`. Beaucoup de distributions définissent déjà `ll`.

## cd-moins · single
Que fait `cd -` ?

- [x] Revient au dossier précédent, comme un bouton « retour »
- [ ] Remonte d'un niveau, vers le dossier parent du dossier actuel
- [ ] Revient à la racine `/` de l'arborescence, depuis tout dossier
- [ ] Supprime le dossier actuel, après demande de confirmation

> Pratique pour alterner entre deux dossiers éloignés. Le dossier parent, c'est `cd ..` ; le dossier personnel, `cd` tout court ou `cd ~`. `pwd` affiche où l'on se trouve.

## grep-find · multiple
Lesquelles de ces commandes sont correctes ?

- [x] `grep -ri "erreur" ~/notes` cherche « erreur » dans tous les fichiers du dossier, sans tenir compte des majuscules
- [x] `find ~ -name "*.pdf"` liste les fichiers PDF du dossier personnel et de ses sous-dossiers
- [ ] `grep "*.pdf" ~` liste tous les fichiers dont le nom se termine par `.pdf` dans le dossier personnel
- [x] `ls -lt | head` affiche en premier les fichiers les plus récemment modifiés du dossier courant
- [ ] `find "erreur"` cherche le mot « erreur » à l'intérieur de tous les fichiers de l'ordinateur

> `grep` cherche du texte dans le contenu des fichiers (`-r` : récursif, `-i` : majuscules ignorées, `-n` : numéros de ligne). `find` cherche des fichiers par nom, taille ou date. `ls -lt` trie par date, `head` garde les dix premières lignes (dont la ligne « total »). Les guillemets autour de `*.pdf` empêchent le shell de développer le motif trop tôt.

## less · single
Un fichier texte fait 5 000 lignes. Quelle commande permet de le parcourir page par page et d'y chercher un mot ?

- [x] `less fichier`, puis `/mot` pour chercher et `q` pour quitter
- [ ] `cat fichier`, qui s'arrête seul à chaque page d'écran remplie
- [ ] `echo fichier`, qui affiche le contenu avec une barre de défilement
- [ ] `head -all fichier`, qui affiche le fichier entier écran par écran

> `less` est le lecteur utilisé par `man`. `n` passe à l'occurrence suivante, `G` va à la fin, `g` au début. `cat` déverse tout d'un coup ; `head` et `tail` montrent le début ou la fin (10 lignes par défaut).

## tail-f · single
Comment suivre en direct un fichier journal qui grossit, par exemple pour voir une erreur au moment où elle se produit ?

- [x] `tail -f fichier.log` affiche les nouvelles lignes au fur et à mesure
- [ ] `head -f fichier.log` affiche le début du fichier toutes les secondes
- [ ] `cat --live fichier.log` recharge le fichier à chaque modification
- [ ] `ls -f fichier.log` indique quand le fichier change de taille ou de date

> Ctrl+C arrête le suivi. Sur les systèmes avec systemd, la plupart des journaux passent par `journalctl` : `journalctl -f` suit l'ensemble en direct, `journalctl -u nom-du-service` montre un service, `journalctl -b -p err` les erreurs depuis le dernier démarrage.

## df-du · single
Le disque est presque plein. Quel couple de commandes aide à trouver ce qui prend la place ?

- [x] `df -h` montre l'espace libre par disque ; `du -sh *` la taille de chaque élément du dossier
- [ ] `free -h` montre l'espace libre par disque ; `ls -s` la taille totale de chaque sous-dossier
- [ ] `top -d` montre l'espace libre par disque ; `size *` la taille de chaque élément du dossier
- [ ] `lsblk -f` montre les fichiers les plus gros ; `rm -h` libère automatiquement de la place

> `-h` signifie « lisible par un humain » (Go, Mo). `du -sh * | sort -h` classe du plus petit au plus gros. Des outils graphiques font la même chose : Baobab (« Analyseur d'utilisation des disques ») sous GNOME, Filelight sous KDE. `free -h` concerne la mémoire vive, pas le disque.

## lien · single
Que crée `ln -s /media/disque/Photos ~/Photos` ?

- [x] Un lien symbolique : un raccourci `~/Photos` qui pointe vers le dossier du disque
- [ ] Une copie complète du dossier `Photos` du disque dans le dossier personnel
- [ ] Un déplacement du dossier `Photos` vers le dossier personnel, puis sa suppression
- [ ] Une sauvegarde compressée du dossier `Photos`, à la date du jour dans le nom

> Supprimer le lien n'efface pas le dossier visé ; si la cible disparaît, le lien est « cassé ». `ls -l` montre la cible après une flèche `->`. Sans `-s`, `ln` crée un lien physique : un second nom pour le même fichier, sur le même système de fichiers.

## chemin-cmd · cloze
Complétez avec la bonne commande.

= Pour savoir quel fichier est lancé quand on tape `python3`, on utilise {`which python3` ~`where python3` ~`find python3`}. Pour connaître la version du noyau, on tape {`uname -r` ~`kernel -v` ~`lsb -k`}. Pour voir le nom et la version de la distribution, on lit le fichier {`/etc/os-release` ~`/etc/hostname` ~`/boot/version`}.

> `which` cherche dans les dossiers listés par la variable `PATH` ; `type` dit en plus s'il s'agit d'un alias ou d'une commande interne. Des outils comme `fastfetch` affichent d'un coup distribution, noyau, bureau et matériel, pratique pour demander de l'aide sur un forum.
