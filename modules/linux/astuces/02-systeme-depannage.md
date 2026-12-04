---
id: astuces-02
title: { fr: "Astuces : entretien, sauvegardes et dépannage" }
description: { fr: "Mises à jour apt et pacman, nettoyage, Timeshift et sauvegardes, rsync, mémoire, processus bloqués, écran figé, clés SSH, Flatpak, pilotes, clés USB, scripts, tâches planifiées" }
level: approfondissement
tags: [linux, astuces, dépannage]
---

## update-upgrade · single
Sous Debian, Ubuntu ou Mint, quelle est la différence entre `sudo apt update` et `sudo apt upgrade` ?

- [x] `update` rafraîchit la liste des paquets disponibles ; `upgrade` installe les nouvelles versions
- [ ] `update` installe les nouvelles versions ; `upgrade` passe à la version suivante de la distribution
- [ ] `update` met à jour le noyau seul ; `upgrade` met à jour les applications installées seules
- [ ] Aucune : ce sont deux noms de la même commande, gardés pour rester compatible avec Debian

> On enchaîne donc les deux : `sudo apt update && sudo apt upgrade`. `apt full-upgrade` accepte en plus d'ajouter ou de retirer des paquets pour résoudre les dépendances. `apt list --upgradable` montre ce qui attend. Le passage à une nouvelle version de la distribution suit une procédure à part.

## pacman · single
Sous Arch, CachyOS ou EndeavourOS, pourquoi déconseille-t-on `sudo pacman -Sy paquet` ?

- [x] Rafraîchir la liste sans tout mettre à jour crée une mise à jour partielle, source de pannes ; on fait `pacman -Syu`
- [ ] Parce que `-Sy` supprime le paquet au lieu de l'installer, sans demander la moindre confirmation à l'utilisateur
- [ ] Parce que `-Sy` installe la version la plus ancienne du paquet, gardée pour la compatibilité avec Debian
- [ ] Parce que `pacman` ne doit jamais être lancé avec `sudo`, ce qui risquerait d'effacer le dossier personnel

> En rolling release, le paquet neuf peut dépendre de bibliothèques plus récentes que celles du système : il faut tout mettre à jour ensemble (`-Syu`), puis installer. Avant une grosse mise à jour, jeter un œil aux nouvelles du site d'Arch. Sur les dépôts de l'AUR, on passe par un assistant comme `yay` ou `paru`.

## autoremove · single
Que fait `sudo apt autoremove` ?

- [x] Supprime les paquets installés comme dépendances et devenus inutiles, comme d'anciens noyaux
- [ ] Supprime automatiquement les applications qu'on n'a pas ouvertes depuis plus de trente jours
- [ ] Supprime tous les fichiers personnels en double dans le dossier `~`, après une confirmation
- [ ] Désinstalle le gestionnaire de paquets lui-même, pour libérer de l'espace sur le disque dur

> Utile après des désinstallations ou des mises à jour de noyau, mais on lit la liste avant de valider. `apt remove` garde les fichiers de configuration d'un paquet, `apt purge` les efface aussi. `apt clean` vide le cache des paquets téléchargés.

## timeshift · single
Timeshift est installé et fait des instantanés quotidiens. Vos photos sont-elles sauvegardées ?

- [x] Non, par défaut : Timeshift protège le système, pas le dossier personnel ; il faut une autre sauvegarde
- [ ] Oui : Timeshift copie tout le disque, y compris les photos, sur un serveur en ligne gratuit
- [ ] Oui, mais seulement les photos prises avec un téléphone Android relié par câble au PC
- [ ] Non, car Timeshift ne fonctionne que sur les serveurs, sans aucun dossier personnel

> Timeshift sert à revenir en arrière après une mise à jour ratée. Pour les données, on utilise un outil comme Déjà Dup (« Sauvegardes »), Pika Backup, ou `rsync` vers un disque externe. Bonne règle : trois copies, sur deux supports, dont une hors de chez soi. Et une sauvegarde jamais restaurée n'est pas une sauvegarde vérifiée.

## rsync · single
Vous lancez `rsync -a ~/Photos/ /media/sauvegarde/Photos/`. Que fait cette commande ?

- [x] Copie le contenu de `Photos` en gardant dates et droits ; relancée, elle ne recopie que ce qui a changé
- [ ] Déplace les photos vers le disque externe, puis efface les originaux du dossier personnel
- [ ] Compresse les photos dans une archive unique, protégée par un mot de passe aléatoire
- [ ] Synchronise les photos avec un service en ligne, puis les supprime de l'ordinateur

> `-a` (archive) préserve dates, droits et liens. La barre finale compte : `Photos/` copie le contenu, `Photos` copierait le dossier lui-même dedans. L'option `--delete` efface à la destination ce qui a disparu de la source : puissante, mais à tester d'abord avec `-n` (simulation).

## memoire · single
`free -h` indique peu de mémoire « libre » (free) mais beaucoup de mémoire « disponible » (available). Faut-il s'inquiéter ?

- [x] Non : Linux utilise la mémoire inoccupée comme cache disque, qu'il rend dès qu'un programme en a besoin
- [ ] Oui : la mémoire est saturée par un virus, il faut réinstaller le système sans attendre
- [ ] Oui : il faut redémarrer chaque jour pour vider la mémoire et retrouver des performances
- [ ] Non, car la colonne « disponible » mesure l'espace libre restant sur le disque dur, pas la mémoire

> Une mémoire vide est une mémoire gaspillée : garder en cache les fichiers récents accélère tout. Ce qu'il faut surveiller, c'est la colonne « disponible » et l'usage du swap. `htop` ou le moniteur système montrent quels programmes consomment le plus.

## kill · single
Un programme ne répond plus. Quelle est la bonne démarche ?

- [x] `kill PID` d'abord, qui lui demande de se fermer ; `kill -9 PID` seulement s'il résiste
- [ ] `kill -9` sur tous les processus du système, pour être sûr d'arrêter le bon
- [ ] Débrancher l'ordinateur : Linux ne sait pas arrêter un seul programme bloqué
- [ ] `sudo rm` sur le programme, ce qui l'arrête et le désinstalle proprement

> `kill` envoie par défaut le signal TERM : le programme peut enregistrer et fermer proprement. `-9` (KILL) le tue sans délai, au risque de perdre des données. On trouve le numéro (PID) avec `ps aux | grep nom`, `pgrep nom` ou `htop` ; `pkill nom` vise par le nom. Le moniteur système permet de faire de même à la souris.

## tty · single
Toute l'interface graphique est figée, la souris ne fait plus rien. Que tenter avant de forcer l'arrêt ?

- [x] Ctrl+Alt+F3 : une console texte s'ouvre ; on s'y connecte pour arrêter le programme fautif
- [ ] Ctrl+Alt+Suppr trois fois de suite : cela réinstalle automatiquement le bureau graphique
- [ ] Débrancher la souris et le clavier : le système redémarre alors l'interface de lui-même
- [ ] Rien : sous Linux, un blocage de l'interface impose toujours d'éteindre l'alimentation

> Ces consoles virtuelles (TTY) restent souvent utilisables quand le bureau est bloqué. On y repère et arrête le programme (`htop`, `kill`), ou l'on redémarre proprement avec `sudo reboot`. Ctrl+Alt+F1, F2 ou F7, selon la distribution, ramène au bureau. Depuis un autre ordinateur, une connexion SSH rend le même service.

## ssh-cle · single
Vous vous connectez souvent en SSH à un serveur. Comment éviter de taper le mot de passe à chaque fois, en restant sûr ?

- [x] Créer une paire de clés avec `ssh-keygen -t ed25519`, puis copier la clé publique avec `ssh-copy-id`
- [ ] Écrire le mot de passe dans le fichier `~/.bashrc`, qui le transmet au serveur à chaque connexion
- [ ] Désactiver le mot de passe du compte sur le serveur, pour que tout le monde puisse s'y connecter
- [ ] Envoyer la clé privée au serveur par courriel, puis la supprimer de son propre ordinateur

> La clé privée reste sur votre machine, protégée par une phrase de passe (un agent SSH la retient pendant la session) ; le serveur ne connaît que la clé publique. On peut ensuite interdire la connexion par mot de passe sur le serveur, ce qui bloque les attaques par force brute.

## flatpak · single
Une application installée depuis Flathub n'arrive pas à ouvrir un fichier rangé sur un second disque. Quelle piste suivre ?

- [x] Les Flatpak tournent dans un bac à sable : on leur ouvre l'accès au dossier, par exemple avec Flatseal
- [ ] Les Flatpak ne lisent que les fichiers créés le jour même, il faut donc copier le fichier à nouveau
- [ ] Le second disque est sûrement en panne : il faut le formater avant de le réutiliser avec l'application
- [ ] Les Flatpak ne fonctionnent qu'en anglais : il faut renommer le fichier sans accent ni espace

> Chaque application déclare ses permissions (fichiers, réseau, périphériques). Flatseal, ou le panneau d'applications de KDE et de GNOME, permet de les ajuster. En ligne de commande : `flatpak override --user --filesystem=/chemin nom.de.l.app`. Ce cloisonnement est aussi une protection.

## pilotes · single
Sur Linux Mint ou Ubuntu, comment installer le pilote propriétaire d'une carte graphique NVIDIA ?

- [x] Par l'outil graphique dédié (« Gestionnaire de pilotes » sur Mint), qui propose la version conseillée
- [ ] En téléchargeant le pilote Windows sur le site de NVIDIA, puis en l'ouvrant avec Wine
- [ ] Il faut recompiler soi-même le noyau Linux en y intégrant les sources du pilote graphique
- [ ] C'est impossible : les cartes NVIDIA ne fonctionnent qu'en mode texte sous Linux

> Sous Ubuntu, l'outil s'appelle « Pilotes additionnels ». Fedora passe par le dépôt RPM Fusion ; Pop!_OS et Bazzite proposent des images avec le pilote déjà inclus. Pour les cartes AMD et Intel, les pilotes libres sont intégrés au noyau : rien à installer.

## lsblk · single
Avant de copier une image ISO sur une clé USB avec `dd`, pourquoi lancer `lsblk` ?

- [x] Pour identifier à coup sûr la clé (`/dev/sdb`…) : `dd` écrase sans prévenir le disque indiqué
- [ ] Pour formater la clé en NTFS, seul format que `dd` sait écrire sur une clé de démarrage
- [ ] Pour vérifier que l'image ISO a bien été téléchargée sans erreur depuis le site officiel
- [ ] Pour bloquer temporairement la clé, afin qu'aucun autre programme n'y écrive en même temps

> `lsblk` liste disques et partitions avec leur taille : la clé se reconnaît à sa capacité. Une erreur de lettre et c'est le disque système qui est effacé, d'où le surnom « disk destroyer ». Les outils graphiques (Ventoy, Balena Etcher, l'utilitaire de la distribution) limitent ce risque. Pour vérifier l'ISO, on compare sa somme `sha256sum`.

## script · single
Vous avez écrit un script `sauve.sh` dans le dossier courant. Que faut-il faire pour le lancer par `./sauve.sh` ?

- [x] Le rendre exécutable avec `chmod +x sauve.sh` ; `./` indique qu'il est dans le dossier courant
- [ ] Le renommer en `sauve.exe`, seule extension que Linux accepte d'exécuter comme un programme
- [ ] Le copier dans `/etc`, seul dossier dont les fichiers peuvent être exécutés par le système
- [ ] Rien : sous Linux, tout fichier texte s'exécute de lui-même dès qu'on tape son nom seul

> La première ligne du script, `#!/bin/bash` (le « shebang »), dit quel interpréteur utiliser. Le dossier courant n'est pas dans le `PATH`, par sécurité : d'où le `./`. Pour l'appeler de partout, on le place dans `~/.local/bin`, inclus dans le `PATH` sur la plupart des distributions.

## appimage · single
Un logiciel se télécharge pour Linux sous forme d'un fichier `.AppImage`. Comment le lancer ?

- [x] Le rendre exécutable (`chmod +x fichier.AppImage`, ou case à cocher dans ses propriétés), puis l'ouvrir
- [ ] L'installer avec `sudo apt install fichier.AppImage`, comme n'importe quel paquet Debian
- [ ] Le décompresser dans `/etc`, puis redémarrer pour que le système l'ajoute au menu
- [ ] Le convertir d'abord au format `.exe`, puis le lancer avec Wine comme un logiciel Windows

> L'AppImage embarque l'application et ses bibliothèques : rien à installer, elle marche sur la plupart des distributions. En revanche, ni mises à jour automatiques par le système, ni bac à sable comme avec Flatpak : on la télécharge depuis le site officiel du projet. Penzene, éditeur de molécules, est distribué ainsi.

## cron · cloze
Complétez cette ligne de `crontab -e`, qui lance une sauvegarde chaque jour à 2 h 30 du matin.

= {30 ~2 ~0} {2 ~30 ~*} * * * ~/sauve.sh

> Les cinq champs sont, dans l'ordre : minute, heure, jour du mois, mois, jour de la semaine ; `*` veut dire « tous ». `0 9 * * 1` lancerait la commande chaque lundi à 9 h. Sur les systèmes avec systemd, les « timers » sont une autre solution, avec un journal dans `journalctl`.
