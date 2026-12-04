---
id: lpic1-101
title: { fr: "LPIC-1 101 : architecture du système et démarrage" }
description: { fr: "Thème 101 de l'examen 101-500 : matériel, modules du noyau, /proc, /sys, /dev et udev ; BIOS, UEFI, chargeur et init ; journaux du démarrage ; cibles systemd, arrêt et redémarrage" }
level: expert
tags: [linux, LPIC-1, "v:lpic1-5.0"]
---

## lspci-lsusb · single
Quelle commande liste les périphériques connectés au bus PCI, comme la carte graphique ou la carte réseau ?

- [x] `lspci`
- [ ] `lsusb`
- [ ] `lsmod`
- [ ] `lsblk`

> `lsusb` liste les périphériques USB, `lsmod` les modules chargés dans le noyau, `lsblk` les périphériques de type bloc (disques, partitions). `lspci -k` indique en plus le pilote (module) utilisé par chaque périphérique, très utile pour diagnostiquer un matériel non reconnu.

## modprobe · single
Quelle commande charge le module `snd-usb-audio` en tenant compte de ses dépendances ?

- [x] `modprobe snd-usb-audio`
- [ ] `insmod snd-usb-audio`
- [ ] `lsmod snd-usb-audio`
- [ ] `depmod snd-usb-audio`

> `modprobe` lit les dépendances calculées par `depmod` (fichier `modules.dep`) et charge d'abord les modules nécessaires ; `modprobe -r` décharge. `insmod` charge un seul fichier `.ko` donné par son chemin, sans dépendances. `modinfo` décrit un module. Un module se bloque par une ligne `blacklist` dans `/etc/modprobe.d/`.

## proc-sys · multiple
Quelles affirmations sur les systèmes de fichiers virtuels sont exactes ?

- [x] `/proc` expose des informations sur les processus et le noyau, comme `/proc/cpuinfo`
- [x] `/sys` (sysfs) présente les périphériques et pilotes vus par le noyau, en arborescence
- [x] `/dev` contient les fichiers de périphériques, créés dynamiquement par udev
- [ ] `/proc` est stocké sur le disque et conserve son contenu après redémarrage
- [ ] `/sys` contient les binaires indispensables au démarrage du système

> Ces fichiers sont produits à la volée par le noyau, en mémoire. `/proc/interrupts`, `/proc/ioports` et `/proc/dma` décrivent les ressources matérielles ; `/proc/sys` permet de régler le noyau (outil `sysctl`). udev crée les nœuds de `/dev` selon des règles placées dans `/etc/udev/rules.d/`.

## demarrage · single
Dans quel ordre se déroule le démarrage d'un système Linux ?

- [x] Micrologiciel (BIOS ou UEFI), chargeur (GRUB), noyau et initramfs, puis init (systemd)
- [ ] Chargeur (GRUB), micrologiciel (BIOS ou UEFI), init (systemd), puis noyau et initramfs
- [ ] Noyau et initramfs, micrologiciel (BIOS ou UEFI), chargeur (GRUB), puis init (systemd)
- [ ] Init (systemd), noyau et initramfs, chargeur (GRUB), puis micrologiciel (BIOS ou UEFI)

> Le micrologiciel teste le matériel et lance le chargeur : depuis le MBR en BIOS, depuis la partition système EFI (ESP, en FAT) en UEFI. Le chargeur charge le noyau et l'initramfs, petit système temporaire qui donne accès au vrai système de fichiers racine. Le noyau lance ensuite le premier processus, PID 1 : systemd, ou SysVinit sur les anciens systèmes.

## dmesg · single
Quelle commande affiche le tampon de messages du noyau, utile pour voir la détection du matériel au démarrage ?

- [x] `dmesg`
- [ ] `uname -a`
- [ ] `last -x`
- [ ] `lsmod -v`

> Sur un système avec systemd, `journalctl -k` montre les mêmes messages ; `journalctl -b` montre tout le journal du démarrage en cours, `journalctl -b -1` celui du précédent (si le journal est conservé sur disque). Sur les anciens systèmes, on consultait `/var/log/messages` ou `/var/log/syslog`.

## parametres-noyau · single
Où passe-t-on un paramètre au noyau au démarrage, par exemple pour démarrer sans l'interface graphique ?

- [x] Sur la ligne de commande du noyau, dans le chargeur (touche `e` dans le menu GRUB)
- [ ] Dans le fichier `/etc/fstab`, sur la ligne de la partition racine du système
- [ ] Dans le fichier `/proc/cmdline`, en le modifiant avec un éditeur de texte
- [ ] Dans les réglages du BIOS, à la rubrique consacrée aux systèmes d'exploitation

> On ajoute par exemple `systemd.unit=multi-user.target`, ou `single` pour le mode de secours. `/proc/cmdline` montre, en lecture seule, les paramètres reçus. Pour un réglage durable, on modifie `GRUB_CMDLINE_LINUX` dans `/etc/default/grub`, puis on régénère la configuration de GRUB.

## cibles · single
Sous systemd, quelle cible correspond à l'ancien niveau d'exécution 3 (multi-utilisateur, réseau, sans interface graphique) ?

- [x] `multi-user.target`
- [ ] `graphical.target`
- [ ] `rescue.target`
- [ ] `default.target`

> Correspondances : 0 → `poweroff.target`, 1 → `rescue.target`, 3 → `multi-user.target`, 5 → `graphical.target`, 6 → `reboot.target`. `default.target` est un lien vers la cible de démarrage choisie. Sous SysVinit, le niveau par défaut se lisait dans `/etc/inittab`, et `runlevel` affichait le niveau courant.

## get-default · single
Comment faire démarrer durablement le système en mode texte, sans interface graphique ?

- [x] `systemctl set-default multi-user.target`
- [ ] `systemctl isolate multi-user.target`
- [ ] `systemctl enable multi-user.target`
- [ ] `systemctl start text-mode.target`

> `set-default` change le lien `default.target` ; `get-default` affiche la cible par défaut. `isolate` bascule tout de suite vers une cible, sans rien changer au démarrage suivant. Sous SysVinit, l'équivalent immédiat était `telinit 3` (ou `init 3`).

## shutdown · single
Quelle commande arrête le système dans dix minutes en prévenant les utilisateurs connectés ?

- [x] `shutdown -h +10 "Maintenance"`
- [ ] `shutdown -r now "Maintenance"`
- [ ] `halt --delay 10 "Maintenance"`
- [ ] `reboot -t 600 "Maintenance"`

> `-h` arrête (halt ou poweroff), `-r` redémarre ; le délai s'écrit `+minutes`, `now` ou une heure `hh:mm`. `shutdown -c` annule un arrêt programmé. `wall` envoie un message à tous les terminaux connectés. Avec systemd, `systemctl poweroff` et `systemctl reboot` agissent tout de suite.

## acpi · single
Quel service traite les événements matériels de gestion d'énergie, comme l'appui sur le bouton d'alimentation ou la fermeture du couvercle d'un portable ?

- [x] `acpid`, ou `systemd-logind` sur les systèmes récents
- [ ] `cron`, qui surveille les boutons toutes les minutes
- [ ] `udev`, qui éteint seul la machine à chaque appui
- [ ] `sshd`, qui reçoit les événements par le réseau

> ACPI (Advanced Configuration and Power Interface) est l'interface standard entre le micrologiciel et le système pour l'énergie. Sous systemd, `logind` applique les réglages de `/etc/systemd/logind.conf` (`HandlePowerKey`, `HandleLidSwitch`). Le programme d'examen cite `acpid` comme démon classique.

## cible-unite · cloze
Complétez avec la bonne commande ou le bon nom.

= Pour lister les unités de service actives, on tape {`systemctl list-units --type=service` ~`systemctl show services` ~`service --all`}. Le noyau est lancé avec un petit système de fichiers temporaire nommé {initramfs ~fstab ~swap}. En UEFI, le chargeur est lu sur une partition formatée en {FAT ~ext4 ~NTFS}.

> La partition système EFI (ESP), montée en général sur `/boot/efi`, contient les fichiers `.efi` des chargeurs. `systemctl list-unit-files` montre en plus si chaque unité est activée au démarrage (`enabled`) ou non (`disabled`).

## pid1 · short
Quel est le numéro de processus (PID) du premier programme lancé par le noyau, systemd ou init ?

= 1

> Le PID 1 est l'ancêtre de tous les processus ; s'il s'arrête, le noyau panique. `ps -p 1` ou `ls -l /sbin/init` (souvent un lien vers systemd) permettent de savoir quel système d'init est utilisé.
