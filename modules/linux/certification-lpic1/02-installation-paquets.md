---
id: lpic1-102
title: { fr: "LPIC-1 102 : installation et gestion des paquets" }
description: { fr: "Thème 102 de l'examen 101-500 : partitionnement, swap et LVM ; GRUB 2 ; bibliothèques partagées ; dpkg et apt ; rpm, dnf et zypper ; Linux invité, conteneurs et cloud-init" }
level: expert
tags: [linux, LPIC-1, "v:lpic1-5.0"]
---

## partitions · multiple
Quelles raisons justifient de placer certains répertoires sur des partitions séparées ?

- [x] Une partition `/home` à part garde les données lors d'une réinstallation du système
- [x] Une partition `/var` à part évite que des journaux qui débordent remplissent la racine
- [x] En UEFI, une partition système EFI (ESP) en FAT est nécessaire pour le chargeur
- [ ] `/etc` doit toujours être sur une partition séparée, sinon le système ne démarre pas
- [ ] La partition d'échange (swap) doit être formatée en ext4 et montée sur `/swap`

> `/etc` doit au contraire rester sur la racine : il est lu dès le début du démarrage. Le swap n'est pas monté : il est préparé par `mkswap` et activé par `swapon` (ou un fichier d'échange). LVM (volumes logiques) permet d'agrandir ou de déplacer des volumes après coup, sans repartitionner.

## grub-config · single
Après avoir modifié `/etc/default/grub`, que faut-il faire pour que les changements prennent effet ?

- [x] Régénérer la configuration : `grub-mkconfig -o /boot/grub/grub.cfg` (ou `update-grub`)
- [ ] Rien : GRUB relit automatiquement `/etc/default/grub` à chaque démarrage de l'ordinateur
- [ ] Copier le fichier à la main dans `/boot/grub/menu.lst`, puis redémarrer le système
- [ ] Réinstaller entièrement le noyau Linux avec le gestionnaire de paquets de la distribution

> On ne modifie pas `grub.cfg` à la main : il est produit à partir de `/etc/default/grub` et des scripts de `/etc/grub.d/`. Sur Fedora et RHEL, la commande se nomme `grub2-mkconfig` et le fichier est dans `/boot/grub2/`. `grub-install /dev/sda` installe le chargeur lui-même ; `menu.lst` appartenait à l'ancien GRUB Legacy.

## ldd · single
Quelle commande affiche les bibliothèques partagées dont dépend un programme, comme `/usr/bin/ls` ?

- [x] `ldd /usr/bin/ls`
- [ ] `ldconfig /usr/bin/ls`
- [ ] `lsmod /usr/bin/ls`
- [ ] `file -L /usr/bin/ls`

> Les bibliothèques partagées (`.so`) sont cherchées dans les dossiers listés par `/etc/ld.so.conf` et `/etc/ld.so.conf.d/` ; après en avoir ajouté, `ldconfig` reconstruit le cache `/etc/ld.so.cache`. La variable `LD_LIBRARY_PATH` ajoute des dossiers pour une session, pratique pour tester.

## dpkg · single
Sur Debian, quelle commande indique à quel paquet appartient le fichier `/usr/bin/ls` ?

- [x] `dpkg -S /usr/bin/ls`
- [ ] `dpkg -L /usr/bin/ls`
- [ ] `dpkg -i /usr/bin/ls`
- [ ] `dpkg -l /usr/bin/ls`

> `dpkg -S` cherche le paquet propriétaire d'un fichier ; `dpkg -L paquet` liste les fichiers d'un paquet installé ; `dpkg -l` liste les paquets ; `dpkg -i fichier.deb` installe un paquet local, sans résoudre les dépendances ; `dpkg -s paquet` donne son état. `dpkg-reconfigure` relance la configuration d'un paquet.

## apt-cache · single
Comment chercher, dans les dépôts Debian, un paquet dont le nom ou la description contient « sudoku » ?

- [x] `apt-cache search sudoku`
- [ ] `dpkg -S sudoku`
- [ ] `apt-get find sudoku`
- [ ] `apt-cache depends sudoku`

> `apt search` fait la même chose avec une sortie plus lisible. `apt-cache show paquet` décrit un paquet, `apt-cache depends` liste ses dépendances. Les dépôts sont déclarés dans `/etc/apt/sources.list` et `/etc/apt/sources.list.d/` (format `.sources` sur Debian 13). `apt-get remove` garde la configuration, `apt-get purge` l'efface.

## rpm · single
Sur un système RPM, quelle commande indique à quel paquet appartient le fichier `/etc/ssh/sshd_config` ?

- [x] `rpm -qf /etc/ssh/sshd_config`
- [ ] `rpm -ql /etc/ssh/sshd_config`
- [ ] `rpm -qi /etc/ssh/sshd_config`
- [ ] `rpm -ivh /etc/ssh/sshd_config`

> Avec `-q` (query) : `-f` cherche le propriétaire d'un fichier, `-l` liste les fichiers d'un paquet, `-i` donne ses informations, `-a` liste tous les paquets, `-p` interroge un fichier `.rpm` non installé. `rpm -ivh` installe, `-Uvh` met à jour, `-e` supprime ; `rpm -V` vérifie l'intégrité. `rpm2cpio` extrait le contenu d'un paquet.

## dnf-zypper · single
Quel gestionnaire de paquets de haut niveau est associé à openSUSE ?

- [x] `zypper`
- [ ] `dnf`
- [ ] `pacman`
- [ ] `yum`

> Fedora et RHEL utilisent `dnf` (successeur de `yum`, toujours accepté comme alias) ; openSUSE et SUSE utilisent `zypper` ; tous gèrent des paquets RPM et résolvent les dépendances, contrairement à `rpm`. `pacman` est celui d'Arch, hors programme LPIC-1. Dépôts : `/etc/yum.repos.d/` pour dnf, `/etc/zypp/repos.d/` pour zypper.

## dnf-provides · single
Avec `dnf`, comment trouver quel paquet fournit la commande `semanage`, absente du système ?

- [x] `dnf provides semanage`
- [ ] `dnf search --file semanage`
- [ ] `dnf info --owner semanage`
- [ ] `dnf list semanage --all`

> `dnf provides` (alias `whatprovides`) cherche aussi dans les paquets non installés ; `zypper what-provides` fait de même. `dnf info paquet` décrit un paquet, `dnf search mot` cherche dans noms et descriptions, `dnf history` montre les transactions passées et permet d'en annuler une.

## invite · multiple
Quelles affirmations sur Linux en machine virtuelle ou en conteneur sont exactes ?

- [x] Un conteneur partage le noyau de l'hôte, alors qu'une machine virtuelle a son propre noyau
- [x] Un clone de machine virtuelle doit recevoir un nouvel identifiant de machine, comme `/etc/machine-id`
- [x] cloud-init configure une instance au premier démarrage dans le cloud : nom, utilisateurs, clés SSH
- [ ] Un conteneur Linux peut faire tourner un noyau Windows à côté de celui de l'hôte
- [ ] Les pilotes « invités » ne servent qu'à afficher le logo de l'hyperviseur au démarrage

> Lors d'un clonage, il faut aussi régénérer les clés d'hôte SSH, et vérifier adresses MAC et noms d'hôte. Les « additions invité » (pilotes virtio, outils de VirtualBox ou VMware) améliorent disque, réseau, affichage et presse-papiers. Les images cloud sont génériques : cloud-init les personnalise à partir de données fournies par le fournisseur.

## deb-rpm · cloze
Complétez.

= Un paquet Debian a l'extension {`.deb` ~`.rpm` ~`.pkg`}, installé localement par {`dpkg -i` ~`rpm -i` ~`apt-cache -i`}. Pour lister les fichiers d'un paquet RPM installé, on tape {`rpm -ql` ~`rpm -qf` ~`dpkg -L`} suivi de son nom.

> `apt install ./fichier.deb` et `dnf install ./fichier.rpm` installent un paquet local en résolvant ses dépendances depuis les dépôts : c'est souvent préférable à `dpkg -i` ou `rpm -i`.

## swap · single
Quelle suite de commandes prépare et active une partition d'échange `/dev/sdb2` ?

- [x] `mkswap /dev/sdb2` puis `swapon /dev/sdb2`
- [ ] `mkfs.ext4 /dev/sdb2` puis `mount /dev/sdb2 /swap`
- [ ] `swapon /dev/sdb2` puis `mkswap /dev/sdb2`
- [ ] `fdisk -s /dev/sdb2` puis `swap --enable`

> Pour qu'elle soit activée à chaque démarrage, on ajoute une ligne dans `/etc/fstab` avec le type `swap`. `swapon --show` ou `free -h` montrent le swap utilisé ; `swapoff` le désactive. Un fichier d'échange se prépare de la même façon, après l'avoir créé (avec `fallocate` ou `dd`) et protégé par `chmod 600`.

## grub-legacy · single
Lequel de ces fichiers appartient à GRUB 2, et non à l'ancien GRUB Legacy ?

- [x] `/boot/grub/grub.cfg`
- [ ] `/boot/grub/menu.lst`
- [ ] `/etc/lilo.conf`
- [ ] `/boot/grub/grub.conf`

> GRUB Legacy utilisait `menu.lst` (ou `grub.conf` sur Red Hat), modifiable à la main. LILO, encore plus ancien, se configurait dans `/etc/lilo.conf`. L'examen 101-500 attend surtout GRUB 2 et cite GRUB Legacy pour la culture. Au menu de GRUB 2, `e` modifie une entrée pour un seul démarrage, `c` ouvre une console.
