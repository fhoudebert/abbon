---
id: rhcsa-01
title: { fr: "RHCSA : les gestes de l'administrateur Red Hat" }
description: { fr: "Compléments pour l'examen pratique EX200 (RHEL 10) : SELinux, contextes et ports ; firewalld ; LVM ; NetworkManager ; mot de passe root oublié ; conteneurs Podman en services avec Quadlet ; tuned ; chrony" }
level: expert
tags: [linux, RHCSA, "Red Hat", "v:rhel-10"]
---

## examen · single
En quoi l'examen RHCSA (EX200) diffère-t-il de la LPIC-1 ?

- [x] Il est entièrement pratique : on configure de vrais systèmes RHEL, et la note dépend de leur état final
- [ ] Il ne contient que des questions à choix multiples sur l'histoire de Red Hat et de ses produits
- [ ] Il se passe en deux examens écrits, l'un sur Debian, l'autre sur Red Hat Enterprise Linux
- [ ] Il est réservé aux salariés de Red Hat et ne peut pas être passé par les autres candidats

> Il faut donc savoir faire vite, sans aide extérieure : les pages `man` et la documentation installée sont les seules ressources. Une configuration qui ne survit pas au redémarrage ne compte pas : chaque réglage doit être persistant. Le RHCSA est souvent suivi du RHCE, centré sur Ansible.

## selinux-modes · single
Quelle commande passe SELinux en mode permissif jusqu'au prochain redémarrage, pour tester si un blocage vient de lui ?

- [x] `setenforce 0`
- [ ] `getenforce 0`
- [ ] `selinux --off`
- [ ] `chcon -R off /`

> `getenforce` affiche le mode : `Enforcing` (règles appliquées), `Permissive` (violations seulement journalisées) ou `Disabled`. Le mode durable se règle dans `/etc/selinux/config`. On remet `setenforce 1` après le test : désactiver SELinux n'est jamais la solution.

## restorecon · single
Des pages web copiées dans `/var/www/html` donnent une erreur « Permission denied » malgré des droits Unix corrects. Quelle commande est la plus probablement utile ?

- [x] `restorecon -Rv /var/www/html`, qui rend aux fichiers le contexte SELinux attendu
- [ ] `chmod -R 777 /var/www/html`, qui ouvre tous les droits à tous les utilisateurs
- [ ] `chown -R root /var/www/html`, car Apache ne lit que les fichiers de root
- [ ] `setenforce 1`, qui accorde au serveur web l'accès à tous les dossiers

> Un fichier déplacé avec `mv` garde le contexte de son dossier d'origine. `ls -Z` affiche les contextes. Pour un dossier non standard, on déclare la règle de façon durable avec `semanage fcontext -a -t httpd_sys_content_t "/site(/.*)?"`, puis `restorecon`. Les refus se lisent dans `/var/log/audit/audit.log`.

## selinux-port · single
On veut faire écouter le serveur web sur le port 8090. Que faut-il déclarer à SELinux ?

- [x] `semanage port -a -t http_port_t -p tcp 8090`
- [ ] `setsebool -P httpd_port_t tcp 8090 on`
- [ ] `restorecon -R -t http_port_t -p 8090`
- [ ] `chcon -t http_port_t /proc/net/tcp/8090`

> SELinux associe aussi un type aux ports ; `semanage port -l` les liste. Les booléens activent des comportements prévus : `setsebool -P httpd_can_network_connect on` (`-P` rend le réglage permanent) ; `getsebool -a` les liste. Il faut aussi ouvrir le port dans le pare-feu.

## firewalld · single
Comment autoriser durablement le service HTTP dans firewalld ?

- [x] `firewall-cmd --permanent --add-service=http` puis `firewall-cmd --reload`
- [ ] `firewall-cmd --add-service=http`, qui est automatiquement enregistré au redémarrage
- [ ] `systemctl enable http.firewall` puis `systemctl start http.firewall`
- [ ] `iptables --save http` puis `firewall-cmd --restart --all`

> Sans `--permanent`, la règle ne vaut que jusqu'au rechargement ; avec, elle n'est appliquée qu'après `--reload`. `--add-port=8090/tcp` ouvre un port. `firewall-cmd --list-all` montre la zone active. Les zones (`public`, `internal`…) regroupent règles et interfaces.

## lvm · single
Dans quel ordre crée-t-on un volume logique LVM à partir d'une partition `/dev/vdb1` ?

- [x] `pvcreate`, puis `vgcreate`, puis `lvcreate`, puis `mkfs`
- [ ] `lvcreate`, puis `vgcreate`, puis `pvcreate`, puis `mkfs`
- [ ] `mkfs`, puis `pvcreate`, puis `lvcreate`, puis `vgcreate`
- [ ] `vgcreate`, puis `mkfs`, puis `lvcreate`, puis `pvcreate`

> Volume physique (PV), groupe de volumes (VG) qui réunit les PV, volume logique (LV) découpé dans le VG, puis système de fichiers. `pvs`, `vgs` et `lvs` les résument. `lvextend -r -L +2G /dev/vg/lv` agrandit le volume et son système de fichiers en une seule commande.

## nmcli-ip · single
Quelle commande donne durablement l'adresse fixe `192.168.1.50/24` à la connexion `eth0` ?

- [x] `nmcli con mod eth0 ipv4.addresses 192.168.1.50/24 ipv4.method manual`
- [ ] `ip addr add 192.168.1.50/24 dev eth0`, enregistrée au prochain démarrage
- [ ] `echo 192.168.1.50 > /etc/hostname`, puis un redémarrage du serveur
- [ ] `hostnamectl set-ip eth0 192.168.1.50/24 --static --permanent`

> On ajoute passerelle et DNS (`ipv4.gateway`, `ipv4.dns`), puis `nmcli con up eth0` applique. `ip addr add` agit tout de suite mais ne survit pas au redémarrage. Sur RHEL 10, les connexions sont enregistrées au format keyfile dans `/etc/NetworkManager/system-connections/`.

## root-perdu · single
Le mot de passe root est perdu. Quelle méthode Red Hat permet de le réinitialiser au démarrage ?

- [x] Ajouter `rd.break` au noyau dans GRUB, remonter `/sysroot` en écriture, `chroot`, `passwd`, puis demander un réétiquetage SELinux
- [ ] Démarrer normalement et taper `passwd root` sans être connecté : le système accepte toujours la première tentative
- [ ] Supprimer le fichier `/etc/shadow` depuis le menu du BIOS, ce qui retire le mot de passe de tous les comptes
- [ ] Réinstaller entièrement le système : Red Hat ne prévoit aucune procédure de récupération du compte root

> Étapes : `e` dans GRUB, ajouter `rd.break`, Ctrl+X ; `mount -o remount,rw /sysroot` ; `chroot /sysroot` ; `passwd` ; `touch /.autorelabel` (le fichier shadow modifié doit retrouver son contexte SELinux) ; sortir deux fois. D'où l'intérêt de protéger GRUB par un mot de passe et de chiffrer les disques.

## quadlet · single
Comment faire démarrer un conteneur Podman automatiquement avec le système, selon la méthode actuelle de RHEL ?

- [x] Écrire un fichier `.container` (Quadlet) que systemd transforme en service
- [ ] Ajouter `podman run` dans `/etc/fstab`, lu à chaque démarrage du système
- [ ] Lancer le conteneur avec `--restart=forever`, qui crée lui-même le service
- [ ] Copier l'image dans `/boot`, pour que le noyau la lance juste après init

> Le fichier se place dans `/etc/containers/systemd/`, ou `~/.config/containers/systemd/` pour un utilisateur ; après `systemctl daemon-reload`, le service apparaît. `podman generate systemd`, l'ancienne méthode, est dépréciée. Pour un service utilisateur qui tourne sans session ouverte : `loginctl enable-linger`.

## tuned · single
À quoi sert `tuned-adm profile virtual-guest` ?

- [x] À appliquer un profil de réglages du système adapté à une machine virtuelle
- [ ] À installer les pilotes invités de VirtualBox depuis les dépôts de Red Hat
- [ ] À créer une machine virtuelle nommée `virtual-guest` avec des réglages par défaut
- [ ] À bloquer l'accès réseau des invités tant qu'ils n'ont pas été authentifiés

> `tuned` règle processeur, disques et réseau selon un profil (`balanced`, `throughput-performance`, `powersave`…). `tuned-adm recommend` propose le profil adapté, `tuned-adm active` affiche le profil courant. La priorité des processus (`nice`, `renice`) fait aussi partie du programme.

## rhcsa-cloze · cloze
Complétez.

= Pour que chrony se synchronise sur un serveur précis, on ajoute une ligne `server` dans {`/etc/chrony.conf` ~`/etc/ntp.servers` ~`/etc/hosts`}. Pour rendre le journal systemd persistant, on crée le dossier {`/var/log/journal` ~`/etc/journal` ~`/tmp/journal`}. Pour qu'un service démarre au boot et tout de suite, on tape `systemctl` {enable --now ~start --boot ~isolate}.

> Autres gestes attendus : planifier avec `cron` et les timers, gérer utilisateurs, groupes et droits (dont les ACL avec `setfacl` et `getfacl`), monter des partitions et du swap par l'UUID dans `/etc/fstab`, configurer `sudo`, utiliser `ssh` avec des clés, et trouver l'aide dans `man` et `/usr/share/doc`.
