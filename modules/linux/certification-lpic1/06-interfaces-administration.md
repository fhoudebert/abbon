---
id: lpic1-106-107
title: { fr: "LPIC-1 106-107 : interfaces graphiques et administration" }
description: { fr: "Thèmes 106 et 107 de l'examen 102-500 : X11 et Wayland, gestionnaires de session, accessibilité ; comptes et groupes, /etc/passwd et /etc/shadow ; tâches planifiées cron, at et timers systemd ; langue, encodage et fuseau horaire" }
level: expert
tags: [linux, LPIC-1, "v:lpic1-5.0"]
---

## x11-wayland · single
Quelle affirmation sur X11 et Wayland est exacte ?

- [x] X11 passe par un serveur X séparé ; avec Wayland, le compositeur affiche lui-même les fenêtres
- [ ] Wayland est l'ancien serveur graphique d'Unix ; X11 est son successeur, apparu en 2020
- [ ] X11 et Wayland sont deux environnements de bureau, concurrents de GNOME et de KDE
- [ ] Wayland ne fonctionne qu'à distance, par le réseau ; X11 seulement en local, sur la machine

> GNOME et KDE Plasma utilisent Wayland par défaut ; XWayland fait tourner les anciennes applications X11. X11 sait afficher une application à distance (`ssh -X`, variable `DISPLAY` comme `:0`). La configuration de X se trouve dans `/etc/X11/xorg.conf` et `xorg.conf.d/` ; ses erreurs dans le journal de Xorg.

## display-manager · single
Comment s'appelle le programme qui affiche l'écran de connexion graphique, comme GDM, SDDM ou LightDM ?

- [x] Un gestionnaire d'affichage (display manager)
- [ ] Un gestionnaire de fenêtres (window manager)
- [ ] Un serveur d'impression graphique, comme CUPS
- [ ] Un chargeur d'amorçage graphique, comme GRUB

> GDM accompagne GNOME, SDDM KDE Plasma, LightDM Xfce ou Cinnamon. Il démarre la session choisie. Un gestionnaire de fenêtres place et décore les fenêtres ; un environnement de bureau en regroupe un avec des applications. Bureau à distance : VNC, RDP, Spice, XDMCP.

## accessibilite · single
Lequel de ces outils relève de l'accessibilité au programme de la LPIC-1 ?

- [x] Orca, lecteur d'écran qui lit à voix haute l'interface et les textes
- [ ] Cron, qui lance automatiquement des tâches aux heures demandées
- [ ] GRUB, qui affiche le menu de démarrage en caractères agrandis
- [ ] CUPS, qui imprime les pages en braille sur toute imprimante

> Autres aides : clavier visuel, loupe, thèmes à fort contraste, touches rémanentes (Ctrl, Maj restent actives sans les maintenir), touches lentes ou à rebonds, touches souris (pointeur au pavé numérique). Le braille passe par un afficheur braille, géré par BRLTTY.

## passwd-shadow · single
Où sont stockés les mots de passe chiffrés (hachés) des comptes ?

- [x] Dans `/etc/shadow`, lisible seulement par root
- [ ] Dans `/etc/passwd`, lisible par tout le monde
- [ ] Dans `/etc/group`, à côté des noms de groupes
- [ ] Dans `~/.password`, chez chaque utilisateur

> `/etc/passwd` contient pour chaque compte : nom, `x` (mot de passe dans shadow), UID, GID, commentaire, dossier personnel, shell. `/etc/shadow` ajoute l'empreinte et les dates d'expiration. `/etc/group` et `/etc/gshadow` décrivent les groupes. `getent passwd nom` interroge aussi les annuaires réseau.

## useradd · single
Quelle commande crée l'utilisateur `alice` avec son dossier personnel et l'ajoute au groupe secondaire `compta` ?

- [x] `useradd -m -G compta alice`
- [ ] `useradd -g compta -d alice`
- [ ] `adduser alice --group=root`
- [ ] `usermod -m -G compta alice`

> `-m` crée le dossier personnel (copié depuis `/etc/skel`), `-G` les groupes secondaires, `-g` le groupe principal, `-s` le shell. Pour ajouter plus tard un groupe sans retirer les autres : `usermod -aG compta alice` (sans `-a`, la liste est remplacée). `userdel -r` supprime avec le dossier, `groupadd` crée un groupe. Les valeurs par défaut sont dans `/etc/login.defs` et `/etc/default/useradd`.

## chage · single
Quelle commande oblige `alice` à changer son mot de passe à sa prochaine connexion ?

- [x] `chage -d 0 alice`
- [ ] `chage -l 0 alice`
- [ ] `usermod -L alice`
- [ ] `passwd -u alice`

> `chage -l` affiche les règles d'expiration, `-M` la durée maximale de validité, `-E` la date d'expiration du compte. `passwd -e alice` force aussi le changement. `usermod -L` ou `passwd -l` verrouillent le compte, `-U` et `-u` le déverrouillent.

## cron · single
Que signifie cette ligne de crontab ? `0 3 * * 1 /usr/local/bin/sauve.sh`

- [x] Lancer le script chaque lundi à 3 h 00
- [ ] Lancer le script le 3 de chaque mois à minuit
- [ ] Lancer le script toutes les trois heures le lundi
- [ ] Lancer le script trois fois de suite le 1er janvier

> Champs : minute, heure, jour du mois, mois, jour de la semaine (0 ou 7 = dimanche). `crontab -e` édite la table de l'utilisateur, `crontab -l` l'affiche. Les tables système (`/etc/crontab`, `/etc/cron.d/`) ont un champ utilisateur en plus. `/etc/cron.allow` et `/etc/cron.deny` règlent qui peut s'en servir.

## at-timers · single
Comment lancer une commande une seule fois, demain à 8 h ?

- [x] Avec `at 08:00 tomorrow`, puis la commande ; `atq` liste les tâches, `atrm` en supprime
- [ ] Avec `crontab -e`, qui supprime automatiquement chaque ligne après son exécution
- [ ] Avec `sleep 8h`, qui se déclenche à 8 h précises, quelle que soit l'heure de lancement
- [ ] Avec `nohup 08:00`, qui attend l'heure demandée puis lance la commande en arrière-plan

> `at` lit les commandes sur l'entrée standard, jusqu'à Ctrl+D. Avec systemd, une unité `.timer` déclenche un service à heure fixe (`OnCalendar=`) ou après un délai ; `systemctl list-timers` les affiche. `systemd-run --on-active=30m commande` programme une tâche ponctuelle.

## locale · single
Quelle variable d'environnement fixe d'un coup toutes les catégories de la langue et du format, en écrasant les autres ?

- [x] `LC_ALL`
- [ ] `LANG`
- [ ] `TZ`
- [ ] `LC_TIME`

> `LANG` donne la valeur par défaut ; chaque `LC_*` (`LC_TIME`, `LC_NUMERIC`, `LC_MONETARY`…) la précise ; `LC_ALL` les remplace toutes. `LANG=C` donne des messages en anglais et un tri ASCII, utile dans les scripts. `locale` affiche les réglages, `localectl` les modifie. `iconv` convertit l'encodage d'un texte, par exemple de ISO-8859-1 vers UTF-8.

## fuseau · single
Comment régler durablement le fuseau horaire du système sur Paris, avec systemd ?

- [x] `timedatectl set-timezone Europe/Paris`
- [ ] `date --zone=Europe/Paris --save`
- [ ] `hwclock --timezone Europe/Paris`
- [ ] `export TZ=Paris` dans `/etc/fstab`

> Le fuseau est un lien `/etc/localtime` vers un fichier de `/usr/share/zoneinfo/` ; Debian le note aussi dans `/etc/timezone`. `tzselect` aide à le choisir. La variable `TZ` change le fuseau pour un utilisateur ou une commande : `TZ=Asia/Tokyo date`.

## groupes-cloze · cloze
Complétez.

= Dans `/etc/passwd`, le troisième champ est l'{UID ~GID ~PID} de l'utilisateur. Le compte root a toujours l'UID {0 ~1 ~1000}. La commande {`id alice` ~`who alice` ~`last alice`} affiche l'UID, le GID et les groupes d'alice.

> Les comptes « système » (services) ont des UID bas ; les comptes humains commencent souvent à 1000 (valeur `UID_MIN` de `/etc/login.defs`). `groups` liste les groupes d'un utilisateur, `newgrp` change de groupe actif.
