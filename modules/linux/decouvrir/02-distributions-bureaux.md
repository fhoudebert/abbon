---
id: decouvrir-02
title: { fr: "Choisir sa distribution et son bureau" }
description: { fr: "Familles Debian, Fedora et Arch, Linux Mint, environnements de bureau (GNOME, KDE Plasma, Cinnamon, Xfce, COSMIC), distributions proches de Windows, légères, pour le jeu, immuables, rolling release, Omarchy" }
level: bases
tags: [linux, débutant, distributions]
---

## familles · single
Les distributions se rangent en grandes familles. Laquelle de ces filiations est exacte ?

- [x] Debian a donné Ubuntu, sur laquelle reposent Linux Mint, Pop!_OS et Zorin OS
- [ ] Ubuntu a donné Debian, qui a ensuite donné Fedora et Arch Linux
- [ ] Fedora a donné Ubuntu, dont dérivent Manjaro et CachyOS
- [ ] Arch Linux a donné Debian, qui en est la version simplifiée pour débutants

> Trois grandes familles dominent : Debian (paquets `.deb`, commande `apt`), Red Hat avec Fedora (paquets `.rpm`, `dnf`) et Arch (`pacman`), d'où viennent Manjaro, EndeavourOS et CachyOS. Une même famille partage outils et formats : ce qu'on apprend sur Mint sert sur Ubuntu ou Debian.

## mint · single
Pourquoi Linux Mint est-elle souvent conseillée aux débutants venant de Windows ?

- [x] Son bureau Cinnamon reprend la disposition de Windows, sur une base Ubuntu LTS stable
- [ ] Elle est la seule distribution qui fait tourner tous les logiciels Windows sans modification
- [ ] Elle est éditée par Microsoft, ce qui garantit une compatibilité parfaite avec Windows
- [ ] Elle n'a jamais besoin de mises à jour, ce qui évite toute manipulation à l'utilisateur

> On y trouve un gestionnaire de pilotes, des mises à jour claires et Timeshift, qui fait des instantanés du système pour revenir en arrière. Elle existe en trois éditions : Cinnamon, MATE et Xfce (plus légère). Une variante, LMDE, repose directement sur Debian. La prochaine version, Mint 27, est attendue pour la fin 2026.

## bureau · single
Qu'est-ce qu'un « environnement de bureau » sous Linux ?

- [x] L'interface graphique (fenêtres, menus, barre, réglages) ; on peut souvent en changer
- [ ] Le fond d'écran et les icônes, seule partie de l'interface qu'on peut modifier sous Linux
- [ ] Le noyau du système, qui change complètement d'une distribution à l'autre et du matériel
- [ ] Un logiciel de bureautique, comme LibreOffice, installé par défaut avec la distribution

> Les principaux sont GNOME, KDE Plasma, Cinnamon, Xfce, MATE, et COSMIC, nouveau bureau de Pop!_OS. Une même distribution existe souvent avec plusieurs bureaux : Fedora Workstation (GNOME) et Fedora KDE, Ubuntu et Kubuntu. Choisir un bureau compte autant que choisir une distribution.

## gnome · single
Quelle est la philosophie du bureau GNOME, utilisé par défaut par Ubuntu et Fedora Workstation ?

- [x] Une interface épurée et cohérente, avec peu de réglages visibles et une vue « Activités »
- [ ] Le plus de réglages possible, pour que chaque élément de l'écran soit modifiable à volonté
- [ ] La copie exacte de Windows 7, pour ne pas dépayser les nouveaux venus habitués à Microsoft
- [ ] Un bureau en mode texte, sans souris ni fenêtres, pour économiser au maximum la mémoire

> GNOME mise sur la simplicité et le clavier ; il déroute parfois ceux qui viennent de Windows, faute de barre des tâches classique. Des extensions permettent de l'adapter. Ubuntu le modifie un peu (dock à gauche). C'est le bureau de référence de Fedora, qui suit de près ses nouvelles versions.

## kde · single
Qu'est-ce qui distingue le bureau KDE Plasma ?

- [x] Il est très paramétrable, « simple par défaut, puissant au besoin », et rappelle Windows
- [ ] Il interdit toute personnalisation pour garantir une interface identique sur tous les PC
- [ ] Il ne fonctionne que sur Fedora, dont l'équipe est l'unique développeur de ce bureau
- [ ] C'est un bureau réservé aux serveurs, sans gestion des fenêtres ni lanceur d'applications

> On peut tout y changer : panneaux, widgets, thèmes, raccourcis, comportement des fenêtres. On le trouve dans Kubuntu, Fedora KDE, KDE neon, et par défaut dans CachyOS ou Bazzite. Longtemps jugé lourd, il est aujourd'hui sobre en mémoire. Le risque : se perdre dans les réglages.

## proche-windows · single
Un débutant veut un Linux qui ressemble le plus possible à Windows. Quelle distribution en a fait sa spécialité ?

- [x] Zorin OS, qui propose des dispositions de bureau imitant Windows ou macOS
- [ ] Arch Linux, livrée sans interface graphique et installée en ligne de commande
- [ ] Debian, connue pour copier exactement l'apparence de Windows 11
- [ ] Omarchy, qui reproduit le menu Démarrer et la barre des tâches de Windows

> Zorin OS, basée sur Ubuntu, vise les personnes qui quittent Windows. Linux Mint Cinnamon et KDE Plasma sont aussi de bons choix pour ne pas être dépaysé. Mais il vaut la peine d'essayer d'autres façons de travailler : beaucoup adoptent GNOME après quelques jours.

## leger · single
Pour un vieux portable avec 4 Go de mémoire, que conseiller ?

- [x] Une distribution au bureau léger, comme Xfce : Linux Mint Xfce, ou MX Linux
- [ ] La distribution la plus récente, avec le bureau le plus riche en effets graphiques
- [ ] Aucune : Linux demande au minimum 32 Go de mémoire vive pour démarrer son bureau
- [ ] Une ancienne version de Windows 7, plus légère que n'importe quel système Linux

> MX Linux, en tête des classements de popularité depuis des années, est appréciée pour sa légèreté et ses outils maison. Le navigateur web reste souvent ce qui consomme le plus de mémoire : quelques onglets de moins valent parfois mieux qu'un changement de système.

## jeux-distros · single
Quelle distribution, inspirée de SteamOS, a été pensée pour le jeu sur PC, avec un système « immuable » ?

- [x] Bazzite, basée sur Fedora, livrée avec Steam, les pilotes et des réglages pour le jeu
- [ ] Debian, dont la version stable intègre les tout derniers pilotes graphiques dès leur sortie
- [ ] MX Linux, conçue à l'origine pour héberger des serveurs de jeux en ligne massivement multijoueurs
- [ ] Linux Mint Xfce, dont l'édition « Gaming » est livrée avec une manette et un catalogue de jeux

> CachyOS, basée sur Arch et optimisée pour la performance, est aussi très prisée des joueurs : en 2026, c'est l'une des distributions les plus utilisées sur Steam, avec SteamOS. Pop!_OS propose une image avec les pilotes NVIDIA. Mais tout Linux récent peut faire tourner Steam.

## immuable · single
Que veut dire qu'une distribution comme Bazzite ou Fedora Silverblue est « immuable » (ou atomique) ?

- [x] Le système de base est en lecture seule et se met à jour d'un bloc, avec retour arrière possible
- [ ] On ne peut jamais la mettre à jour : elle reste figée telle qu'elle était au jour de l'installation
- [ ] Elle ne peut installer ni logiciels, ni applications, ni jeux, en dehors de ceux livrés au départ
- [ ] Elle ne fonctionne que depuis une clé USB, sans jamais pouvoir s'installer sur le disque interne

> Les applications s'installent surtout en Flatpak, à côté du système. On ne casse pas le système par erreur, et une mise à jour ratée se répare au redémarrage. C'est très sûr pour un débutant ; en contrepartie, bricoler le système demande d'autres méthodes.

## rolling · single
Arch Linux et ses dérivées sont des distributions en « rolling release ». Qu'est-ce que cela signifie ?

- [x] Pas de grandes versions : les logiciels sont mis à jour en continu, dès leur sortie
- [ ] Le système se réinstalle seul chaque mois, en effaçant les données de l'utilisateur
- [ ] Les mises à jour sont publiées une fois par an, toutes en même temps, au printemps
- [ ] Le bureau change de thème chaque jour, en tournant en boucle sur une liste de styles

> Debian et les versions LTS d'Ubuntu, au contraire, figent les versions pour la stabilité. Avantage du rolling : toujours les dernières versions, appréciées pour le matériel récent et le jeu. Inconvénient : il faut suivre les nouvelles et lire avant de mettre à jour. Fedora est entre les deux, avec une version tous les six mois. Manjaro retarde un peu les paquets d'Arch pour les tester.

## arch · single
Arch Linux a la réputation d'être réservée aux connaisseurs. Comment des distributions comme EndeavourOS ou CachyOS la rendent-elles plus accessible ?

- [x] Elles ajoutent un installateur graphique et des réglages prêts à l'emploi, en gardant les dépôts d'Arch
- [ ] Elles remplacent les paquets d'Arch par ceux de Debian, plus anciens mais réputés bien plus stables
- [ ] Elles suppriment le terminal, devenu inutile grâce à un assistant d'intelligence artificielle intégré
- [ ] Elles transforment Arch en système payant, avec un abonnement mensuel et un support téléphonique

> Arch s'installe traditionnellement à la main, en suivant le wiki : on choisit chaque élément. L'AUR, dépôt communautaire, contient presque tout logiciel imaginable, mais ses recettes doivent être vérifiées. L'ArchWiki est l'une des meilleures documentations Linux. « I use Arch, btw » est devenu une plaisanterie de la communauté.

## omarchy · single
Omarchy, apparue en 2025, s'est hissée parmi les distributions les plus consultées. Qu'est-ce que c'est ?

- [x] Une configuration d'Arch Linux, conçue par le créateur de Ruby on Rails, autour du gestionnaire Hyprland
- [ ] Une distribution pour débutants qui imite fidèlement Windows 11, éditée par une entreprise française
- [ ] La version de Linux installée sur les consoles de jeu de Nintendo, ouverte au public depuis 2025
- [ ] Un système immuable basé sur Debian, destiné aux serveurs d'entreprise et aux centres de données

> Son auteur, David Heinemeier Hansson, l'a pensée autour de Hyprland, gestionnaire de fenêtres en mosaïque piloté au clavier : les fenêtres se placent côte à côte automatiquement, sans chevauchement. Omarchy vise les développeurs qui veulent un poste efficace et esthétique, prêt à l'emploi. Elle illustre une tendance : des « distributions » qui sont surtout des choix de configuration au-dessus d'Arch.

## debian · single
Quelle est la place de Debian dans le monde Linux ?

- [x] L'une des plus anciennes distributions (1993), communautaire, stable, base d'Ubuntu
- [ ] Une distribution commerciale, éditée par Red Hat et réservée aux grandes entreprises
- [ ] Une distribution récente, apparue en 2020 et conçue d'abord pour les jeux vidéo sur PC
- [ ] Un environnement de bureau graphique, concurrent direct de GNOME et de KDE Plasma

> Debian est développée par des bénévoles, selon un « contrat social ». Sa version stable sort environ tous les deux ans, très testée : idéale pour les serveurs et pour ceux qui veulent la tranquillité. Linux Mint propose LMDE, sa version basée directement sur Debian.
