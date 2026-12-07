---
id: projets-03
title: { fr: "Pépites : web indépendant, communs numériques et IA locale" }
description: { fr: "Un projet, une idée : Ladybird, La Suite numérique, Grist, PeerTube, Kiwix, CoMaps, YunoHost, llama.cpp et Ollama, whisper.cpp, LocalSend, Ente, Graphite, Ghostty, Radicle" }
level: approfondissement
tags: [logiciel libre, pépites, souveraineté numérique, "v:2026-12"]
---

## ladybird · single
Qu'est-ce qui rend le navigateur Ladybird (BSD) remarquable ?

- [x] Son moteur est écrit de zéro, sans Chromium, Gecko ni WebKit ; il vit de dons à une fondation
- [ ] C'est une version de Chrome sans publicité, éditée par Google pour les utilisateurs de Linux
- [ ] C'est un navigateur en mode texte, qui n'affiche ni images ni vidéos, pour les vieux ordinateurs
- [ ] C'est une extension de Firefox qui bloque les traqueurs, développée par la fondation Mozilla

> Presque tous les navigateurs reposent aujourd'hui sur trois moteurs, dont Blink (Chrome, Edge) très largement dominant. Ladybird, porté par une association à but non lucratif sans siège vendu aux sponsors, propose une première version alpha sous Linux et macOS. Écrit en C++, il passe peu à peu des parties en Rust. Servo (MPL), autre moteur indépendant, est écrit en Rust.

## suite-numerique · single
Qu'est-ce que La Suite numérique ?

- [x] Les outils collaboratifs libres de l'État pour ses agents (Tchap, Visio, Docs…), par la DINUM
- [ ] Une offre d'abonnement de Microsoft réservée aux administrations françaises, hébergée aux États-Unis
- [ ] Un ensemble de jeux éducatifs distribués dans les écoles pour apprendre le code informatique
- [ ] Une chaîne de télévision publique consacrée à l'actualité du numérique et des nouvelles technologies

> Plus de 500 000 agents l'utilisent chaque mois. Les outils reposent sur des standards ouverts (Matrix, LiveKit, Grist) et leur code est publié sur GitHub (`suitenumerique`, sous licence MIT). L'enjeu est la souveraineté : données hébergées en France, et pas de dépendance à un éditeur étranger.

## grist · single
Grist (Apache 2.0), utilisé par de nombreuses administrations françaises, est un tableur d'un genre particulier. Lequel ?

- [x] Un tableur qui fonctionne comme une base de données : colonnes typées, tables reliées, formules en Python
- [ ] Un tableur qui ne calcule rien : il sert seulement à dessiner des tableaux décoratifs pour l'impression
- [ ] Un tableur réservé aux téléphones, qui remplace les cellules par des messages vocaux enregistrés
- [ ] Un tableur qui envoie automatiquement chaque fichier au service des impôts, pour la comptabilité

> Entre le tableur et l'application de base de données, il évite les feuilles de calcul fragiles copiées de main en main. Sa version libre, `grist-core`, peut être hébergée par chacun ; l'État la propose à ses agents. Grist Labs, son éditeur, vend aussi une offre hébergée.

## peertube · single
PeerTube (AGPL), développé par l'association française Framasoft, est une alternative à YouTube. Sur quel principe repose-t-il ?

- [x] La fédération : des milliers de serveurs indépendants, qui communiquent entre eux par le protocole ActivityPub
- [ ] La centralisation : toutes les vidéos sont stockées sur un unique serveur, installé à Paris par l'État
- [ ] Le paiement : chaque vidéo regardée coûte quelques centimes, reversés directement au vidéaste
- [ ] La télévision : les vidéos ne sont diffusées qu'aux heures fixées, comme sur une chaîne classique

> Chacun peut ouvrir son « instance » (une école, un média, une collectivité) et s'abonner à des chaînes hébergées ailleurs, comme on écrit à n'importe quelle adresse de courriel. Les vidéos peuvent être partagées de pair à pair. Mastodon utilise le même protocole : c'est le « fédivers ». Versions 8.x en 2026.

## kiwix · single
Kiwix (GPL), projet franco-suisse, permet de consulter Wikipédia sans connexion. Comment ?

- [x] Il lit des fichiers ZIM, un format ouvert qui compresse tout un site web, avec son moteur de recherche
- [ ] Il imprime Wikipédia en plusieurs milliers de volumes, livrés par la poste dans les écoles
- [ ] Il garde en mémoire les seules pages déjà consultées, et efface les autres chaque nuit
- [ ] Il capte Wikipédia par la radio, grâce à une antenne spéciale vendue avec le logiciel

> Wikipédia en français entier tient dans un seul fichier de quelques dizaines de gigaoctets, consultable comme dans un navigateur. Kiwix sert dans des écoles sans Internet, en zones isolées, et même dans des prisons. D'autres contenus existent en ZIM : Wikisource, Stack Exchange, conférences, documentation technique.

## comaps · single
CoMaps, application de navigation hors ligne fondée sur OpenStreetMap, est née en 2025. Comment ?

- [x] D'un « fork » d'Organic Maps par des contributeurs inquiets de sa gouvernance commerciale
- [ ] D'un rachat d'Organic Maps par une grande entreprise, qui a fermé son code source pour le revendre
- [ ] D'une décision de justice, qui a obligé Google à publier le code de Google Maps sous licence libre
- [ ] D'un concours organisé par OpenStreetMap, gagné par une équipe d'étudiants de plusieurs pays

> Après une lettre ouverte restée sans réponse satisfaisante, la communauté a copié le code sur Codeberg et choisi le nom par un vote public. Organic Maps était lui-même issu de Maps.me : le droit de « forker », garanti par la licence libre, protège les utilisateurs quand un projet change de cap.

## comaps-principes · single
Quels engagements CoMaps met-il en avant, depuis sa création ?

- [x] Transparence des décisions et des finances, ni traqueur ni publicité, financement par des dons
- [ ] Publicité ciblée en échange de la gratuité, avec un partage des données de position aux partenaires
- [ ] Abonnement obligatoire pour télécharger les cartes, afin de rémunérer les actionnaires du projet
- [ ] Code source fermé, pour éviter que d'autres équipes ne copient l'application et la concurrencent

> Le projet a retiré les liens d'affiliation (réservation d'hôtels) et des composants de Google présents dans Organic Maps. Sans investisseurs, il est disponible sur F-Droid, Google Play et l'App Store depuis juillet 2025. Sa gouvernance est documentée publiquement : c'est autant un projet social que technique.

## yunohost · single
YunoHost (AGPL), projet né en France, veut rendre l'auto-hébergement accessible. Comment ?

- [x] Un système basé sur Debian qui installe en quelques clics des applications libres sur son serveur
- [ ] Un fournisseur d'accès à Internet associatif, qui prête gratuitement une box et un serveur à ses abonnés
- [ ] Un service en ligne qui héberge vos données chez Google, en les chiffrant pour qu'il ne puisse pas les lire
- [ ] Un logiciel qui transforme un téléphone en serveur web, sans connexion Internet ni électricité

> Nextcloud, messagerie, blog, PeerTube, Grist… s'installent depuis une interface web, avec la gestion des noms de domaine et des certificats. Un vieux PC ou un petit ordinateur suffit. L'idée : reprendre la maîtrise de ses services numériques, en assumant soi-même sauvegardes et mises à jour.

## llama-cpp · single
llama.cpp et Ollama (licence MIT) sont devenus des piliers de l'IA locale. Qu'apportent-ils ?

- [x] Ils font tourner des modèles de langage ouverts sur son propre ordinateur, sans envoyer ses données à un service en ligne
- [ ] Ils entraînent un nouveau modèle de langage en quelques minutes, à partir des fichiers de l'utilisateur
- [ ] Ils donnent un accès gratuit et illimité aux modèles commerciaux les plus puissants, hébergés en ligne
- [ ] Ils remplacent la carte graphique par un logiciel, ce qui permet de jouer aux jeux récents sur tout PC

> La « quantification » réduit la précision des poids du modèle pour qu'il tienne dans la mémoire d'un PC, au prix d'une petite perte de qualité. Ollama simplifie le téléchargement et l'usage des modèles ; Jan (Apache 2.0) offre une interface de discussion. Les licences des modèles eux-mêmes varient : on les vérifie.

## whisper-cpp · single
whisper.cpp (licence MIT), de la même famille que llama.cpp, sert à quoi ?

- [x] À transcrire de la parole en texte sur son ordinateur, dans de nombreuses langues, sans service en ligne
- [ ] À composer de la musique à partir d'un sifflement enregistré avec le micro de l'ordinateur
- [ ] À réduire le bruit des ventilateurs d'un ordinateur, en ajustant la vitesse des processeurs
- [ ] À chuchoter les réponses d'un assistant vocal, pour ne pas déranger les autres personnes présentes

> Il fait tourner localement Whisper, modèle de reconnaissance vocale publié sous licence libre. Usages : sous-titrer une vidéo, transcrire un entretien ou un cours, sans confier l'enregistrement à un tiers. C'est la même logique que la transcription proposée dans Visio, côté État, mais sur sa propre machine.

## localsend-ente · single
Lequel de ces couples projet et usage est exact ?

- [x] LocalSend (Apache 2.0) : fichiers entre appareils proches, sans Internet ; Ente (AGPL) : photos chiffrées
- [ ] LocalSend : réseau social réservé aux habitants d'une même ville ; Ente : agenda partagé pour les associations
- [ ] LocalSend : livraison de colis par drone dans un quartier ; Ente : logiciel de comptabilité pour les artisans
- [ ] LocalSend : messagerie par satellite pour les randonneurs ; Ente : navigateur web pour les enfants

> LocalSend fonctionne entre Windows, macOS, Linux, Android et iOS, sur le réseau local : une alternative ouverte à AirDrop. Ente stocke les photos chiffrées sur ses serveurs, qui ne peuvent pas les voir ; son code, serveur compris, est publié et peut être auto-hébergé. Une alternative à Google Photos qui protège la vie privée.

## graphite · single
Graphite (MIT et Apache 2.0), éditeur graphique 2D écrit en Rust, encore en alpha, porte quelle idée ?

- [x] Chaque calque est un nœud d'un graphe : on peut revenir sur toute étape, et même générer des formes
- [ ] Chaque image est envoyée à un serveur, qui la redessine et renvoie une version plus nette
- [ ] Chaque dessin est imprimé puis scanné, pour garder un rendu fait main sur le papier
- [ ] Chaque trait est enregistré dans une chaîne de blocs, pour prouver l'auteur de l'œuvre

> C'est l'édition non destructive : les calques que l'on manipule cachent un graphe de nœuds, que l'on peut ouvrir et modifier, comme dans Blender, dont Graphite veut être l'équivalent en 2D (vectoriel, matriciel, puis animation et mise en page). Il tourne hors ligne dans le navigateur, en WebAssembly ; des versions de bureau étaient en préparation fin 2026.

## ghostty · single
Le terminal Ghostty (MIT), lancé en 2023 par Mitchell Hashimoto, cofondateur de HashiCorp, a pris en décembre 2025 une décision rare. Laquelle ?

- [x] Passer sous un parrainage à but non lucratif (Hack Club), qui reçoit ses dons et détient son nom
- [ ] Fermer son code et vendre une licence annuelle, réservée aux entreprises clientes de HashiCorp
- [ ] Interdire son usage aux développeurs qui travaillent avec une intelligence artificielle générative
- [ ] Fusionner avec le terminal de Windows, dont il devient le moteur pour tous les ordinateurs

> L'auteur, aussi principal donateur, voulait écarter tout « rachat » futur : la mission ne peut plus changer, les fonds ne peuvent pas lui profiter. Ghostty, écrit en Zig, utilise la carte graphique et l'interface propre à chaque système (GTK sous Linux, SwiftUI sous macOS) ; sa bibliothèque `libghostty` sert à d'autres programmes. HashiCorp avait, lui, quitté une licence libre pour la BSL en 2023.

## radicle · single
Radicle (MIT et Apache 2.0) est une forge de code. En quoi diffère-t-elle de GitHub ou de GitLab ?

- [x] Elle est pair à pair : chaque nœud garde les dépôts, et tickets et revues sont stockés dans Git, signés
- [ ] Elle est réservée aux projets d'État : seuls les agents publics peuvent y publier du code
- [ ] Elle n'accepte que du code écrit par une IA, vérifié ensuite par des relecteurs humains
- [ ] Elle remplace Git par un nouveau format de fichiers, incompatible avec les outils existants

> Aucune entreprise ne contrôle le réseau : les nœuds échangent les nouveautés par un protocole de « bavardage » (gossip) et chaque contribution est signée par une identité cryptographique. Les tickets, discussions et propositions de modification sont des objets Git, qui fonctionnent aussi hors ligne (local-first). Version 1.10 en septembre 2026.

## communs-cloze · cloze
Complétez.

= Le protocole qui relie les instances PeerTube et Mastodon s'appelle {ActivityPub ~HTTP/3 ~Bluetooth}. Le format de fichier de Kiwix s'appelle {ZIM ~ZIP ~PDF}. La messagerie instantanée des agents de l'État, dans La Suite numérique, s'appelle {Tchap ~Grist ~Docs} ; elle repose sur le protocole ouvert {Matrix ~ActivityPub ~SMTP}.

> Ces protocoles et formats ouverts sont la clé de l'interopérabilité : un serveur Matrix peut parler à un autre serveur Matrix, une instance PeerTube à une autre. On peut changer d'hébergeur ou de logiciel sans perdre ses contacts ni ses contenus.
