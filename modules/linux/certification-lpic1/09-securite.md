---
id: lpic1-110
title: { fr: "LPIC-1 110 : sécurité" }
description: { fr: "Thème 110 de l'examen 102-500 : fichiers SUID, sudo et sudoers, limites ulimit, sessions ouvertes, ports en écoute et services inutiles ; configuration de l'hôte ; clés SSH, agent et tunnels ; chiffrement et signature avec GnuPG" }
level: expert
tags: [linux, LPIC-1, sécurité, "v:lpic1-5.0"]
---

## find-suid · single
Lors d'un audit, quelle commande liste les fichiers dotés du bit SUID sur tout le système ?

- [x] `find / -perm -4000 -type f`
- [ ] `find / -user root -type d`
- [ ] `ls -R / | grep suid`
- [ ] `chmod -R u-s / --list`

> `-perm -4000` retient les fichiers ayant au moins ce bit ; `-perm -2000` cherche le SGID. Un programme SUID root mal écrit permet de devenir administrateur : on compare la liste à celle d'une installation saine. Monter `/home` ou `/tmp` avec l'option `nosuid` neutralise ce bit sur ces partitions.

## sudoers · single
Comment modifier sans risque le fichier `/etc/sudoers` ?

- [x] Avec `visudo`, qui vérifie la syntaxe avant d'enregistrer
- [ ] Avec `nano`, en ouvrant directement le fichier en root
- [ ] Avec `sudo -e`, qui recrée le fichier à partir de zéro
- [ ] Avec `chmod 777`, pour que chacun puisse le corriger

> Une erreur de syntaxe dans `sudoers` peut empêcher tout usage de `sudo`. Exemple de règle : `%admin ALL=(ALL) ALL` (le groupe `admin` peut tout faire). On préfère ajouter des fichiers dans `/etc/sudoers.d/`. `sudo -l` montre ce que l'utilisateur a le droit de faire ; `su -` ouvre un shell root complet, avec le mot de passe de root.

## qui-connecte · single
Quelle commande affiche les dernières connexions au système, avec leur date et leur origine ?

- [x] `last`
- [ ] `who -b`
- [ ] `id -a`
- [ ] `w -s`

> `last` lit `/var/log/wtmp` ; `lastb` les tentatives échouées (`btmp`). `who` et `w` montrent les sessions ouvertes en ce moment, `w` avec l'activité de chacun ; `who -b` l'heure du dernier démarrage. Les échecs d'authentification apparaissent aussi dans `/var/log/auth.log` ou `journalctl`.

## ports-ouverts · multiple
Quelles commandes aident à repérer les services qui écoutent sur le réseau ?

- [x] `ss -tlnp`
- [x] `lsof -i`
- [x] `nmap localhost`
- [ ] `chage -l`
- [ ] `ulimit -a`

> `ss` (ou `netstat`) liste les sockets en écoute ; `lsof -i :22` les processus qui utilisent le port 22 ; `nmap` scanne de l'extérieur, comme le ferait un attaquant (seulement sur ses propres machines). Tout service inutile est désactivé : `systemctl disable --now nom`. `fuser` montre qui utilise un fichier ou un port.

## ulimit · single
À quoi sert `ulimit` ?

- [x] À fixer des limites de ressources pour l'utilisateur : fichiers ouverts, processus, taille mémoire
- [ ] À limiter le nombre de tentatives de connexion SSH avant le blocage de l'adresse distante
- [ ] À fixer la date limite au-delà de laquelle le mot de passe d'un compte doit être changé
- [ ] À limiter la bande passante réseau utilisée par chaque programme lancé depuis le shell

> `ulimit -a` affiche toutes les limites, `ulimit -n` le nombre de fichiers ouverts. Les limites durables sont fixées dans `/etc/security/limits.conf` (module PAM). Cela évite qu'un utilisateur ou un programme emballé, comme une « bombe fork », épuise le système.

## nologin · single
Comment empêcher temporairement tous les utilisateurs ordinaires de se connecter pendant une maintenance ?

- [x] Créer le fichier `/etc/nologin` ; son contenu leur est affiché, root peut toujours entrer
- [ ] Supprimer le fichier `/etc/passwd`, puis le restaurer une fois la maintenance terminée
- [ ] Débrancher le câble réseau, seule façon de bloquer à la fois les connexions locales et SSH
- [ ] Lancer `chmod 000 /home`, qui ferme automatiquement toutes les sessions en cours

> Pour un compte précis, le shell `/usr/sbin/nologin` (ou `/bin/false`) interdit la connexion : c'est le cas des comptes de service. `passwd -l` verrouille le mot de passe, `chage -E 0` fait expirer le compte. Le fichier `/etc/nologin` est supprimé à la fin de la maintenance.

## ssh-fichiers · single
Où place-t-on, sur le serveur, la clé publique qui autorise un utilisateur à se connecter par clé SSH ?

- [x] Dans `~/.ssh/authorized_keys` de l'utilisateur sur le serveur
- [ ] Dans `~/.ssh/known_hosts` de l'utilisateur sur le serveur
- [ ] Dans `/etc/ssh/ssh_host_rsa_key`, qui regroupe toutes les clés
- [ ] Dans `~/.ssh/id_ed25519`, qui ne doit jamais quitter le client

> `ssh-copy-id` l'y ajoute. `known_hosts`, côté client, mémorise les clés des serveurs déjà visités et alerte si l'une change. `id_ed25519` est la clé privée, `id_ed25519.pub` la publique ; les clés de l'hôte sont dans `/etc/ssh/ssh_host_*`. Réglages du serveur : `/etc/ssh/sshd_config`, par exemple `PermitRootLogin no`.

## ssh-agent · single
À quoi sert `ssh-agent`, avec `ssh-add` ?

- [x] Garder en mémoire la clé privée déverrouillée, pour ne pas retaper sa phrase de passe à chaque connexion
- [ ] Générer une nouvelle paire de clés chaque jour, pour que la clé change automatiquement
- [ ] Envoyer la clé privée au serveur, qui la conserve pour les connexions des jours suivants
- [ ] Remplacer le serveur SSH sur les postes où le paquet `openssh-server` n'est pas installé

> Les bureaux lancent souvent un agent automatiquement. `ssh -A` transmet l'agent à la machine distante, à n'utiliser que vers des serveurs de confiance. Les tunnels SSH redirigent des ports : `ssh -L 8080:localhost:80 serveur` rend le port 80 du serveur accessible localement sur le port 8080.

## gpg · single
Avec GnuPG, que fait `gpg --encrypt --recipient alice@exemple.fr rapport.pdf` ?

- [x] Chiffre le fichier avec la clé publique d'Alice : seule sa clé privée pourra le déchiffrer
- [ ] Chiffre le fichier avec la clé privée d'Alice, que l'expéditeur a reçue d'elle par courriel
- [ ] Signe le fichier au nom d'Alice, pour prouver qu'elle en est bien l'auteure véritable
- [ ] Envoie directement le fichier à Alice par courriel, en pièce jointe protégée par mot de passe

> On signe avec sa propre clé privée (`gpg --sign`, ou `--detach-sign`) ; chacun vérifie avec la clé publique (`gpg --verify`). `gpg --gen-key` crée une paire, `--list-keys` liste le trousseau (`~/.gnupg/`), `--export` et `--import` échangent les clés publiques. Un certificat de révocation permet d'annuler une clé compromise.

## securite-cloze · cloze
Complétez.

= Pour interdire la connexion directe de root en SSH, on met {`PermitRootLogin no` ~`RootLogin off` ~`DenyRoot yes`} dans `/etc/ssh/sshd_config`. Pour lister les droits `sudo` de l'utilisateur courant, on tape {`sudo -l` ~`sudo -i` ~`sudo -k`}. Les tentatives de connexion échouées se consultent avec {`lastb` ~`last -f` ~`who -u`}.

> Après modification de `sshd_config`, on recharge le service : `systemctl reload ssh` (ou `sshd` selon la distribution), en gardant une session ouverte pour corriger une erreur. `sudo -i` ouvre un shell root, `sudo -k` oublie le mot de passe mémorisé.

## inetd · single
Pourquoi l'examen évoque-t-il encore `inetd` et `xinetd` ?

- [x] Ce « super-serveur » lançait des services à la demande ; systemd l'a remplacé par l'activation par socket
- [ ] C'est le pare-feu standard de toutes les distributions, à configurer sur chaque serveur nouvellement installé
- [ ] C'est le service qui chiffre les mots de passe dans `/etc/shadow` à chaque nouvelle connexion d'un utilisateur
- [ ] C'est l'agent qui synchronise l'heure du système avec les serveurs NTP proposés par la distribution installée

> Un service inutile se désactive. `inetd` écoutait plusieurs ports et démarrait le bon service à chaque connexion (Telnet, FTP…). Avec systemd, une unité `.socket` joue ce rôle. Réduire les services actifs réduit la « surface d'attaque ». TCP Wrappers (`/etc/hosts.allow`, `/etc/hosts.deny`) filtrait autrefois les accès à ces services.
