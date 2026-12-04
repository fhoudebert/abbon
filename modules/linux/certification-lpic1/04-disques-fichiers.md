---
id: lpic1-104
title: { fr: "LPIC-1 104 : disques, systèmes de fichiers et FHS" }
description: { fr: "Thème 104 de l'examen 101-500 : partitions MBR et GPT, création de systèmes de fichiers, vérification et réparation, montage et /etc/fstab, droits et umask, SUID, SGID et sticky bit, liens, arborescence FHS et recherche de fichiers" }
level: expert
tags: [linux, LPIC-1, "v:lpic1-5.0"]
---

## mbr-gpt · single
Quelle affirmation sur les tables de partitions est exacte ?

- [x] GPT accepte plus de quatre partitions principales et des disques de plus de 2 Tio, contrairement au MBR
- [ ] MBR est la table moderne associée à l'UEFI ; GPT est l'ancien format des disques de l'époque du BIOS
- [ ] MBR et GPT sont des systèmes de fichiers, au même titre qu'ext4, XFS ou le FAT des clés USB
- [ ] Un disque GPT ne peut contenir qu'une seule partition, qui occupe obligatoirement tout le disque

> Le MBR limite à quatre partitions principales (dont une peut être étendue, contenant des partitions logiques) et à 2 Tio. GPT est associé à l'UEFI. Outils : `fdisk` (MBR et GPT dans ses versions récentes), `gdisk` pour GPT, `parted` pour les deux, en ligne de commande.

## mkfs · single
Quelle commande crée un système de fichiers ext4 sur la partition `/dev/sdb1` ?

- [x] `mkfs.ext4 /dev/sdb1` (ou `mkfs -t ext4 /dev/sdb1`)
- [ ] `fdisk -t ext4 /dev/sdb1`, qui formate la partition
- [ ] `mount -t ext4 /dev/sdb1`, qui la formate et la monte
- [ ] `fsck.ext4 /dev/sdb1`, qui crée un système de fichiers vide

> `mkfs.xfs`, `mkfs.vfat` (FAT), `mkfs.exfat` et `mkfs.btrfs` existent sur le même modèle. Btrfs offre instantanés et sous-volumes. `fdisk` crée les partitions, `mkfs` les systèmes de fichiers, `mount` les rend accessibles : trois étapes distinctes.

## fsck · single
Quelle précaution prendre avant de lancer `fsck` sur une partition ext4 ?

- [x] La démonter d'abord : vérifier un système de fichiers monté en écriture risque de l'abîmer
- [ ] La formater d'abord, pour que `fsck` puisse vérifier un système de fichiers tout neuf
- [ ] La monter en écriture, car `fsck` ne lit que les systèmes de fichiers déjà montés
- [ ] Aucune : `fsck` peut toujours être lancé sans risque sur une partition en cours d'usage

> `e2fsck` est le vérificateur d'ext2, ext3 et ext4 ; `tune2fs` règle leurs paramètres (fréquence des vérifications, étiquette) ; `dumpe2fs` les affiche. Pour XFS : `xfs_repair`, et `xfs_db` pour l'examen. La racine se vérifie au démarrage, avant d'être montée en écriture.

## fstab · single
Dans `/etc/fstab`, que signifie la ligne `UUID=3f2a… /data ext4 defaults 0 2` ?

- [x] Monter au démarrage la partition d'UUID donné sur `/data` en ext4, vérifiée par `fsck` après la racine
- [ ] Formater au démarrage la partition d'UUID donné en ext4, puis la copier dans le dossier `/data`
- [ ] Monter la partition sur `/data` en lecture seule, et la sauvegarder deux fois par jour avec `dump`
- [ ] Monter la partition seulement quand l'utilisateur numéro 2 ouvre une session sur la machine

> Champs : périphérique, point de montage, type, options, `dump` (0 = non), ordre de `fsck` (1 pour la racine, 2 pour les autres, 0 = jamais). L'UUID, donné par `blkid` ou `lsblk -f`, ne change pas si l'ordre des disques change, contrairement à `/dev/sdb1`. `mount -a` monte tout ce qui est listé, pratique pour tester.

## mount · single
Quelle commande monte la clé USB `/dev/sdc1` sur le dossier `/mnt/cle` ?

- [x] `mount /dev/sdc1 /mnt/cle`
- [ ] `mount /mnt/cle /dev/sdc1`
- [ ] `mkdir /dev/sdc1 /mnt/cle`
- [ ] `ln -s /dev/sdc1 /mnt/cle`

> On indique le périphérique, puis le point de montage, un dossier qui doit exister. `umount /mnt/cle` démonte (sans « n »), échoue si un processus utilise le dossier : `lsof` ou `fuser` le trouvent. `mount` seul liste les montages. systemd peut aussi monter avec des unités `.mount`.

## umask · short
Avec un `umask` de `027`, quels droits, en octal, reçoit un fichier ordinaire nouvellement créé ?

= 640
= 0640

> Un fichier est créé au plus avec `666` (pas d'exécution), un dossier avec `777` ; le masque retire des droits : `666` moins `027` donne `640` (`rw-r-----`), un dossier aurait `750`. `umask` affiche le masque courant, souvent `022` ; on le règle dans `~/.bashrc` ou `/etc/profile`.

## suid-sgid-sticky · multiple
Quelles affirmations sur les droits spéciaux sont exactes ?

- [x] Le SUID (`chmod u+s`, 4000) fait s'exécuter un programme avec les droits de son propriétaire, comme `passwd`
- [x] Le sticky bit (`chmod +t`, 1000) sur `/tmp` empêche de supprimer les fichiers des autres utilisateurs
- [x] Le SGID (`chmod g+s`, 2000) sur un dossier fait hériter aux nouveaux fichiers le groupe du dossier
- [ ] Le sticky bit sur un fichier le rend impossible à supprimer, même par l'administrateur `root`
- [ ] Le SUID se place sur les dossiers pour que leurs fichiers deviennent la propriété de `root`

> Dans `ls -l`, le SUID apparaît comme `s` à la place du `x` du propriétaire (`-rwsr-xr-x`), le SGID sur le `x` du groupe, le sticky bit comme `t` sur celui des autres (`drwxrwxrwt`). Une majuscule (`S`, `T`) signale le droit spécial sans le droit d'exécution. `chown` change le propriétaire, `chgrp` le groupe.

## liens-durs · single
On crée un lien physique `b` vers le fichier `a`, puis on supprime `a`. Que se passe-t-il ?

- [x] `b` reste lisible : les deux noms désignaient le même inode, qui survit tant qu'un nom existe
- [ ] `b` devient un lien cassé, car il pointait vers le nom `a`, qui n'existe plus du tout
- [ ] `b` est supprimé lui aussi, automatiquement, en même temps que le fichier d'origine `a`
- [ ] La suppression est refusée tant que le lien physique `b` existe sur le même disque

> `ls -li` montre le même numéro d'inode et un compteur de liens à 2. Un lien symbolique (`ln -s`), lui, contient un chemin et se casse si la cible disparaît. Les liens physiques ne traversent pas les systèmes de fichiers et ne visent pas les dossiers ; les liens symboliques le peuvent.

## fhs · single
Selon la norme FHS (Filesystem Hierarchy Standard), où doivent se trouver les données variables, comme les journaux, les files d'attente et les caches ?

- [x] `/var`
- [ ] `/usr`
- [ ] `/opt`
- [ ] `/srv`

> Repères : `/etc` configuration ; `/usr` programmes et données partagées, en lecture ; `/opt` logiciels additionnels autonomes ; `/srv` données servies (web, FTP) ; `/tmp` fichiers temporaires ; `/boot` noyau et chargeur ; `/root` dossier de l'administrateur ; `/media` et `/mnt` points de montage.

## locate · single
`locate rapport.odt` ne trouve pas un fichier créé il y a cinq minutes. Pourquoi ?

- [x] `locate` interroge une base mise à jour périodiquement ; `updatedb` la rafraîchit
- [ ] `locate` ne cherche que dans les dossiers système, jamais dans `/home`
- [ ] `locate` ne trouve que les programmes exécutables, comme `which`
- [ ] `locate` exige le chemin complet du fichier pour pouvoir le trouver

> `locate` est rapide car il ne parcourt pas le disque ; `find` parcourt réellement l'arborescence, toujours à jour mais plus lent. `whereis` trouve binaire, sources et page de manuel d'une commande ; `which` et `type` montrent ce qui sera exécuté. Sur certaines distributions, `plocate` a remplacé `mlocate`.

## df-du-inodes · single
`df -h` montre de la place libre, mais impossible de créer un fichier : « No space left on device ». Quelle commande vérifier ?

- [x] `df -i`, car le système de fichiers peut avoir épuisé ses inodes
- [ ] `du -h`, car le disque est sûrement plein de fichiers cachés
- [ ] `free -h`, car il manque de la mémoire vive pour écrire
- [ ] `lsblk -i`, car la partition n'est sûrement pas montée

> Sur ext4, le nombre d'inodes (un par fichier) est fixé à la création : des millions de petits fichiers peuvent l'épuiser alors que la place reste. `df -i` affiche l'usage des inodes. `du` mesure la place occupée par des fichiers et des dossiers, `df` celle de chaque système de fichiers monté.

## chmod-sym · cloze
Complétez.

= Pour ajouter le droit d'exécution au seul propriétaire, on tape `chmod` {u+x ~a+x ~o+x} `script.sh`. Pour retirer tout droit aux « autres », on tape `chmod` {o-rwx ~a-rwx ~g-rwx} `fichier`. Pour changer à la fois le propriétaire et le groupe, on tape {`chown alice:compta` ~`chgrp alice:compta` ~`chmod alice:compta`} `fichier`.

> `u` propriétaire, `g` groupe, `o` autres, `a` tous ; `+` ajoute, `-` retire, `=` fixe exactement. `chmod -R` agit récursivement. Seul root peut changer le propriétaire d'un fichier ; un utilisateur peut changer le groupe pour l'un de ses propres groupes.
