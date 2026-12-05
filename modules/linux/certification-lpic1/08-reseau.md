---
id: lpic1-109
title: { fr: "LPIC-1 109 : bases du réseau" }
description: { fr: "Thème 109 de l'examen 102-500 : IPv4 et IPv6, masques et adresses privées, ports courants ; configuration avec ip et NetworkManager ; dépannage avec ping, traceroute et ss ; résolution de noms : /etc/hosts, resolv.conf, nsswitch.conf, dig et host" }
level: expert
tags: [linux, LPIC-1, réseau, "v:lpic1-5.0"]
---

## masque · single
Combien d'adresses d'hôtes utilisables contient le réseau `192.168.1.0/24` ?

- [x] 254
- [ ] 256
- [ ] 255
- [ ] 24

> `/24` laisse 8 bits pour les hôtes : 2⁸ = 256 adresses, moins l'adresse du réseau (`.0`) et celle de diffusion (`.255`). Le masque correspondant s'écrit `255.255.255.0`. Un `/26` donnerait 64 adresses, dont 62 utilisables.

## privees · multiple
Lesquelles de ces adresses IPv4 appartiennent à des plages privées, non routées sur Internet ?

- [x] `10.12.0.5`
- [x] `172.20.3.1`
- [x] `192.168.0.10`
- [ ] `8.8.8.8`
- [ ] `172.40.1.1`

> Plages privées (RFC 1918) : `10.0.0.0/8`, `172.16.0.0/12` (de `172.16` à `172.31`), `192.168.0.0/16`. `127.0.0.0/8` est le bouclage local (`localhost`) ; `169.254.0.0/16` les adresses autoconfigurées quand aucun serveur DHCP ne répond. Le NAT de la box traduit les adresses privées en une adresse publique.

## ports · single
Lequel de ces couples service et port est correct ?

- [x] SSH : 22 ; HTTPS : 443 ; DNS : 53
- [ ] SSH : 23 ; HTTPS : 80 ; DNS : 25
- [ ] SSH : 21 ; HTTPS : 8080 ; DNS : 110
- [ ] SSH : 443 ; HTTPS : 22 ; DNS : 123

> À connaître : 20 et 21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 123 NTP, 139 NetBIOS, 143 IMAP, 161 et 162 SNMP, 389 LDAP, 443 HTTPS, 465 SMTPS, 514 syslog, 636 LDAPS, 993 IMAPS, 995 POP3S. Le fichier `/etc/services` donne la correspondance. Seul root peut ouvrir en écoute un port inférieur à 1024.

## ipv6 · single
Quelle affirmation sur IPv6 est exacte ?

- [x] Les adresses font 128 bits, écrites en hexadécimal ; `::1` est l'adresse de bouclage
- [ ] Les adresses font 64 bits, écrites en décimal ; `127.0.0.1` est l'adresse de bouclage
- [ ] IPv6 utilise la diffusion (broadcast) partout, à la place de la multidiffusion
- [ ] IPv6 impose le NAT sur toutes les box, faute d'adresses en nombre suffisant

> On abrège les zéros : `2001:db8::1`. IPv6 n'a pas de diffusion : il utilise la multidiffusion (multicast) et l'anycast. Les adresses `fe80::/10` sont locales au lien. La plupart des systèmes ont aujourd'hui une double pile, IPv4 et IPv6.

## ip · single
Quelle commande moderne affiche les adresses IP des interfaces réseau ?

- [x] `ip addr show`
- [ ] `ip route add`
- [ ] `ifdown -a -v`
- [ ] `netstat -r -n`

> Forme courte : `ip a`. `ip` (paquet iproute2) remplace `ifconfig`, `route` et `arp` (net-tools). `ip route` affiche la table de routage, dont la passerelle par défaut ; `ip link` les interfaces ; `ip addr add 192.168.1.10/24 dev eth0` ajoute une adresse, de façon non persistante. `ifup` et `ifdown` utilisent `/etc/network/interfaces` sur Debian.

## nmcli · single
Sur un système géré par NetworkManager, quelle commande liste les connexions configurées ?

- [x] `nmcli connection show`
- [ ] `nmcli wifi --list-all`
- [ ] `ip connection list`
- [ ] `hostnamectl network`

> `nmcli device` montre l'état des interfaces, `nmcli device wifi list` les réseaux Wi-Fi, `nmcli connection up nom` active une connexion. `nmtui` offre une interface en mode texte. Sur d'autres systèmes, systemd-networkd s'en charge. `hostnamectl set-hostname` change le nom de la machine, enregistré dans `/etc/hostname`.

## depannage · single
Quelle commande montre les routeurs traversés pour atteindre une machine distante ?

- [x] `traceroute`
- [ ] `ping -c 4`
- [ ] `ss -tulpn`
- [ ] `hostname -I`

> `tracepath` en est une variante, qui mesure aussi la taille maximale des paquets (MTU). `ping` teste seulement si la machine répond (ICMP) et mesure le délai ; `ping6` ou `ping -6` en IPv6. `ss -tulpn` liste les ports TCP et UDP en écoute avec les programmes associés (remplace `netstat`). `nc` (netcat) ouvre une connexion à la main pour tester un port. `mtr` combine ping et traceroute.

## resolution · single
Une machine joint `8.8.8.8` par `ping`, mais pas `debian.org`. Quel fichier vérifier en premier ?

- [x] `/etc/resolv.conf`, qui désigne les serveurs DNS à interroger
- [ ] `/etc/fstab`, qui contient les adresses des sites de confiance
- [ ] `/etc/services`, qui autorise la connexion aux sites web
- [ ] `/etc/shadow`, qui bloque les noms de domaine inconnus

> Le réseau marche, c'est la résolution de noms qui échoue. `/etc/hosts` associe des noms à des adresses en local ; `/etc/nsswitch.conf` (ligne `hosts: files dns`) fixe l'ordre de consultation. Avec systemd-resolved, `resolv.conf` pointe souvent vers `127.0.0.53` et `resolvectl status` montre les vrais serveurs.

## dig · single
Quelle commande interroge directement un serveur DNS et affiche la réponse détaillée, enregistrements compris ?

- [x] `dig debian.org`
- [ ] `getent debian.org`
- [ ] `ping -n debian.org`
- [ ] `ss -d debian.org`

> `dig @9.9.9.9 debian.org MX` interroge un serveur précis pour un type d'enregistrement (A, AAAA, MX, NS, TXT…). `host` donne une réponse plus brève. `getent hosts nom`, lui, suit l'ordre de `nsswitch.conf` : `/etc/hosts` puis DNS, comme les applications.

## reseau-cloze · cloze
Complétez.

= La passerelle par défaut s'affiche avec {`ip route` ~`ip link` ~`ip neigh`}. En `/16`, le masque s'écrit {255.255.0.0 ~255.255.255.0 ~255.0.0.0}. Le protocole qui attribue automatiquement une adresse IP s'appelle {DHCP ~DNS ~ICMP}.

> `ip neigh` montre la table ARP (correspondance IP-MAC). TCP est un protocole avec connexion et accusés de réception ; UDP envoie sans garantie, plus léger (DNS, NTP) ; ICMP transporte les messages de contrôle, comme ceux de `ping`.

## hosts · single
Où ajouter la ligne `192.168.1.20 nas` pour que `ping nas` fonctionne sur cette seule machine, sans serveur DNS ?

- [x] Dans `/etc/hosts`
- [ ] Dans `/etc/hostname`
- [ ] Dans `/etc/networks`
- [ ] Dans `/etc/services`

> `/etc/hostname` contient le nom de la machine elle-même, `/etc/networks` des noms de réseaux, `/etc/services` des noms de ports. `/etc/hosts` est consulté avant le DNS si `nsswitch.conf` indique `files` en premier.
