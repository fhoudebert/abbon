---
id: lpic1-108
title: { fr: "LPIC-1 108 : services essentiels du système" }
description: { fr: "Thème 108 de l'examen 102-500 : heure système et matérielle, NTP et chrony ; journalisation avec rsyslog, logrotate et journald ; bases des serveurs de messagerie (MTA) ; impression avec CUPS" }
level: expert
tags: [linux, LPIC-1, "v:lpic1-5.0"]
---

## hwclock · single
Quelle commande copie l'heure du système dans l'horloge matérielle (RTC) de la carte mère ?

- [x] `hwclock --systohc`
- [ ] `hwclock --hctosys`
- [ ] `date --set-rtc`
- [ ] `timedatectl --rtc`

> `--hctosys` fait l'inverse : il règle l'horloge système d'après l'horloge matérielle. `hwclock` seul affiche l'heure matérielle. On garde en général l'horloge matérielle en UTC ; Windows, lui, la suppose à l'heure locale, source de décalage en double démarrage. `date` affiche ou règle l'heure du système.

## ntp · single
Quel est le rôle d'un client NTP comme `chronyd` ou `systemd-timesyncd` ?

- [x] Synchroniser l'horloge du système sur des serveurs de temps, en corrigeant doucement la dérive
- [ ] Afficher l'heure dans la barre du bureau, avec le fuseau horaire choisi par l'utilisateur
- [ ] Envoyer chaque nuit les journaux du système vers un serveur central de sauvegarde
- [ ] Programmer les tâches de `cron` en tenant compte des passages à l'heure d'été et d'hiver

> Le protocole NTP utilise le port UDP 123. Des groupes de serveurs publics comme `pool.ntp.org` répartissent la charge. `chronyc sources` et `chronyc tracking` montrent l'état de chrony ; `timedatectl` indique si la synchronisation est active. L'ancien démon `ntpd` se pilotait avec `ntpq -p` ; `ntpdate` faisait une mise à l'heure ponctuelle.

## rsyslog · single
Dans `/etc/rsyslog.conf`, que fait la règle `mail.err /var/log/mail.err` ?

- [x] Écrit dans ce fichier les messages de la catégorie « mail » de gravité `err` ou plus grave
- [ ] Envoie par courriel à l'administrateur toutes les erreurs du système, quelle que soit leur origine
- [ ] Supprime du journal les messages d'erreur liés au courrier, pour ne garder que les autres
- [ ] Écrit dans ce fichier uniquement les messages de gravité `err`, à l'exclusion des plus graves

> Une règle associe catégorie (`facility` : `auth`, `cron`, `kern`, `mail`, `user`, `local0` à `local7`…) et gravité (de `debug` à `emerg`), puis une destination. `mail.=err` ne retiendrait que `err`, `mail.*` tout, `*.none` rien. `@serveur` envoie en UDP, `@@serveur` en TCP. `logger "texte"` écrit un message de test.

## logrotate · single
À quoi sert `logrotate` ?

- [x] À archiver, compresser puis supprimer les anciens journaux, pour qu'ils ne remplissent pas le disque
- [ ] À faire tourner l'affichage des journaux à l'écran, en boucle, pour surveiller le serveur en direct
- [ ] À traduire les journaux du système dans la langue de l'utilisateur, après chaque redémarrage
- [ ] À répartir les journaux entre plusieurs serveurs, à tour de rôle, pour équilibrer la charge

> Réglages dans `/etc/logrotate.conf` et `/etc/logrotate.d/` : fréquence (`daily`, `weekly`), nombre d'archives (`rotate 4`), `compress`, `missingok`, commandes après rotation. Il est lancé chaque jour par cron ou un timer systemd. Les archives prennent les noms `syslog.1`, `syslog.2.gz`…

## journalctl · multiple
Quelles commandes `journalctl` sont correctes ?

- [x] `journalctl -u ssh` affiche les messages du service `ssh`
- [x] `journalctl -p err -b` affiche les erreurs depuis le dernier démarrage
- [x] `journalctl --since "1 hour ago"` affiche la dernière heure
- [ ] `journalctl -r ssh` redémarre le service `ssh` et affiche ses messages
- [ ] `journalctl --delete` vide le journal de tous les messages déjà lus

> `-r` inverse l'ordre (plus récents d'abord), `-f` suit en direct, `-k` le noyau. Le journal est persistant si `/var/log/journal` existe (ou `Storage=persistent` dans `/etc/systemd/journald.conf`), sinon en mémoire dans `/run/log/journal`. `journalctl --vacuum-size=500M` réduit sa taille, `systemd-cat` y écrit depuis un script.

## mta · single
Lequel de ces logiciels est un MTA (agent de transfert de courrier), qui achemine les courriels entre serveurs ?

- [x] Postfix
- [ ] Thunderbird
- [ ] Dovecot
- [ ] CUPS

> Les MTA du programme sont Postfix, Exim et Sendmail, qui parlent SMTP (port 25). Thunderbird est un client de messagerie (MUA) ; Dovecot sert les boîtes aux lettres en IMAP et POP3. Le fichier `/etc/aliases` redirige des adresses locales (après modification : `newaliases`) ; `~/.forward` fait suivre le courrier d'un utilisateur ; `mailq` montre la file d'attente.

## cups · single
Avec CUPS, quelle commande imprime le fichier `rapport.pdf` en deux exemplaires sur l'imprimante `bureau` ?

- [x] `lp -d bureau -n 2 rapport.pdf`
- [ ] `lpq -d bureau -n 2 rapport.pdf`
- [ ] `lprm -P bureau -2 rapport.pdf`
- [ ] `cupsd --print bureau rapport.pdf`

> `lpr -P bureau -# 2` fait de même dans la syntaxe BSD. `lpq` affiche la file d'attente, `lprm` ou `cancel` suppriment un travail, `lpstat -p` montre l'état des imprimantes, `lpadmin` les configure. CUPS s'administre aussi par le navigateur, sur le port 631 (`http://localhost:631`) ; sa configuration est dans `/etc/cups/`.

## gravites · single
Parmi ces niveaux de gravité de syslog, lequel est le plus grave ?

- [x] `emerg`
- [ ] `crit`
- [ ] `err`
- [ ] `warning`

> De la plus grave à la moins grave : `emerg` (0), `alert` (1), `crit` (2), `err` (3), `warning` (4), `notice` (5), `info` (6), `debug` (7). Ces numéros servent aussi dans `journalctl -p 3`, équivalent de `-p err`.

## services-cloze · cloze
Complétez.

= Le protocole de synchronisation de l'heure est {NTP ~SMTP ~IPP}. CUPS repose sur le protocole d'impression {IPP ~NTP ~SSH}, sur le port {631 ~123 ~25}. Le courrier circule entre serveurs grâce au protocole {SMTP ~IPP ~NTP}.

> IPP (Internet Printing Protocol) fonctionne au-dessus de HTTP. Beaucoup d'imprimantes récentes sont reconnues sans pilote grâce à IPP Everywhere et à la découverte automatique sur le réseau local (Avahi, mDNS).

## heure-ete · single
Pourquoi recommande-t-on de garder l'horloge matérielle d'un serveur Linux en UTC ?

- [x] UTC ne connaît pas d'heure d'été : pas de saut d'heure, ni de confusion entre fuseaux horaires
- [ ] Parce que les cartes mères vendues en Europe ne savent afficher que l'heure de Greenwich
- [ ] Parce que NTP refuse de synchroniser une machine dont l'horloge est à l'heure locale
- [ ] Parce que les journaux en heure locale sont effacés à chaque changement d'heure saisonnier

> Le système convertit ensuite l'heure UTC selon le fuseau choisi, pour l'affichage. `timedatectl` indique si l'horloge matérielle est en UTC (`RTC in local TZ: no`). Sur un PC en double démarrage avec Windows, on peut demander à l'un des deux systèmes de s'aligner sur l'autre.
