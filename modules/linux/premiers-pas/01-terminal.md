---
id: premiers-pas-01
title: { fr: "Premiers pas dans le terminal" }
description: { fr: "Arborescence, fichiers cachés, aide, droits, sudo, tubes et redirections, processus, paquets, systemd" }
level: bases
tags: [linux, shell, "v:debian-13"]
---

## racine · single
Sous Linux, comment s'appelle le répertoire au sommet de l'arborescence ?

- [x] `/`
- [ ] `C:\`
- [ ] `/home`
- [ ] `~`

> Tout part de la racine `/` : il n'y a pas de lettres de lecteur, les disques sont « montés » dans des répertoires de l'arborescence. `~` désigne le répertoire personnel de l'utilisateur, en général `/home/nom`.

## etc · single
Dans quel répertoire se trouvent la plupart des fichiers de configuration du système ?

- [x] `/etc`
- [ ] `/bin`
- [ ] `/var`
- [ ] `/tmp`

> `/etc` contient la configuration (`/etc/hostname`, `/etc/fstab`…). `/bin` et `/usr/bin` contiennent des programmes, `/var` des données qui varient (journaux, files d'attente), `/tmp` des fichiers temporaires.

## fichiers-caches · single
Dans votre dossier personnel, `ls` n'affiche pas `.bashrc`, que vous savez pourtant présent. Pourquoi ?

- [x] Les fichiers dont le nom commence par un point sont cachés : `ls -a` les montre
- [ ] `.bashrc` est un fichier système, visible seulement par l'administrateur avec `sudo ls`
- [ ] `ls` n'affiche que les fichiers modifiés aujourd'hui, sauf avec l'option `-l`
- [ ] Les fichiers de configuration sont rangés dans `/etc`, jamais dans le dossier personnel

> C'est une simple convention, pas une protection : les programmes rangent ainsi leurs réglages (`.config`, `.local`, `.bashrc`) sans encombrer l'affichage. Dans le gestionnaire de fichiers, Ctrl+H les affiche ou les masque. `ls -la` donne en plus les droits, le propriétaire et la taille.

## man · single
Vous ne vous souvenez plus des options de la commande `cp`. Quelle commande affiche son manuel dans le terminal ?

- [x] `man cp`
- [ ] `help cp --all`
- [ ] `cp /?`
- [ ] `info --list cp`

> `man` ouvre la page de manuel ; on la parcourt avec les flèches, on cherche avec `/mot`, on quitte avec `q`. Beaucoup de commandes acceptent aussi `--help`, plus bref. `cp /?` est une habitude de Windows. `help` ne documente que les commandes internes du shell, comme `cd`.

## chmod · single
Que signifient les droits `rwxr-x---` sur un fichier ?

- [x] Le propriétaire peut lire, écrire et exécuter ; le groupe lire et exécuter ; les autres rien
- [ ] Tout le monde peut lire et exécuter le fichier ; seul le groupe a le droit de le modifier
- [ ] Le propriétaire peut lire ; le groupe peut écrire ; les autres peuvent seulement exécuter
- [ ] Le fichier est un répertoire caché, que seul son propriétaire voit et peut parcourir

> Les neuf caractères vont par trois : propriétaire, groupe, autres ; `r` lecture, `w` écriture, `x` exécution, `-` droit absent. En notation octale, `rwxr-x---` s'écrit 750.

## chmod-octal · short
Quel nombre octal donner à `chmod` pour obtenir les droits `rw-r--r--` ?

= 644

> Chaque groupe de trois droits est une somme : `r` = 4, `w` = 2, `x` = 1. `rw-` = 6, `r--` = 4, `r--` = 4, soit `chmod 644 fichier` : modifiable par son propriétaire, lisible par tous.

## sudo · single
À quoi sert `sudo` devant une commande ?

- [x] À l'exécuter avec les droits d'un autre utilisateur, en général l'administrateur `root`
- [ ] À l'exécuter en arrière-plan, sans bloquer le terminal pendant qu'elle travaille
- [ ] À l'exécuter plus vite, en lui donnant la priorité sur tous les autres processus
- [ ] À l'exécuter dans un nouveau terminal, détaché de la session de l'utilisateur

> `sudo apt install paquet` demande les droits d'administration pour cette seule commande, après vérification que l'utilisateur y est autorisé. Travailler en utilisateur ordinaire et n'élever ses droits que ponctuellement limite les dégâts d'une erreur.

## pipe · single
Que fait `ls -l | wc -l` ?

- [x] Elle compte les lignes affichées par `ls -l`
- [ ] Elle liste les fichiers dans l'ordre inverse
- [ ] Elle enregistre la liste des fichiers dans un fichier nommé `wc`
- [ ] Elle affiche deux fois la liste des fichiers

> Le tube `|` envoie la sortie de la première commande à l'entrée de la seconde ; `wc -l` compte les lignes. C'est la philosophie Unix : de petits outils que l'on enchaîne.

## redirection · single
Quelle est la différence entre `commande > fichier` et `commande >> fichier` ?

- [x] `>` remplace le contenu du fichier, `>>` ajoute à la fin
- [ ] `>` ajoute à la fin du fichier, `>>` remplace son contenu
- [ ] `>>` redirige les messages d'erreur, `>` la sortie normale
- [ ] Aucune : `>>` est une ancienne écriture, gardée pour compatibilité

> Les deux créent le fichier s'il n'existe pas. Attention : `>` vide un fichier existant avant d'écrire. Les messages d'erreur, eux, se redirigent avec `2>`.

## processus · single
Quelle commande affiche les processus en cours et leur consommation, mise à jour en continu ?

- [x] `top`
- [ ] `ls`
- [ ] `df`
- [ ] `cat`

> `top` (ou `htop`, plus confortable) montre les processus, la mémoire et le processeur utilisés. `ps aux` en donne une photo instantanée ; `kill` envoie un signal à un processus, par exemple pour l'arrêter.

## apt · single
Sous Debian ou Ubuntu, quelle commande installe un logiciel depuis les dépôts de la distribution ?

- [x] `sudo apt install nom-du-paquet`
- [ ] `sudo apt get nom-du-paquet`
- [ ] `install nom-du-paquet`
- [ ] `sudo dnf install nom-du-paquet`

> `apt` télécharge le paquet et ses dépendances depuis des dépôts signés, puis l'installe. `dnf` joue le même rôle sur Fedora. Installer depuis les dépôts plutôt que depuis un site inconnu garantit l'origine et les mises à jour.

## systemctl · single
Avec systemd, quelle commande démarre le service `ssh` à chaque démarrage de la machine ?

- [x] `sudo systemctl enable ssh`
- [ ] `sudo systemctl start ssh`
- [ ] `sudo systemctl status ssh`
- [ ] `sudo service ssh boot`

> `enable` active le démarrage automatique ; `start` démarre le service tout de suite, sans rien changer pour les démarrages suivants ; `status` affiche son état et ses derniers messages. `enable --now` fait les deux à la fois.
