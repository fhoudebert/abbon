---
id: artcraft-01
title: { fr: "La suite ArtCraft" }
description: { fr: "Une suite créative et bureautique libre écrite en Rust : ce que fait chaque application, licences et marque, « salle blanche », WebAssembly, pilotage par des agents, Craft Anything, applications communautaires, maturité et esprit critique" }
level: approfondissement
tags: [logiciel libre, ArtCraft, Rust, "v:2026-12"]
---

## quoi · single
Qu'est-ce que la suite ArtCraft, dévoilée en octobre 2026 ?

- [x] Une suite d'applications libres et gratuites de création et de bureautique, natives, écrites en Rust
- [ ] Une offre d'abonnement d'Adobe donnant accès à Photoshop et Premiere depuis un navigateur web
- [ ] Une distribution Linux pour graphistes, livrée avec GIMP, Inkscape et Kdenlive préinstallés
- [ ] Un ensemble de modèles d'IA qui génèrent des images à partir d'un texte, sans aucun logiciel

> L'équipe ArtCraft publie ses dépôts sous le nom `storytold` sur GitHub. La suite a démarré avec sept applications pensées comme alternatives aux outils d'Adobe, puis s'est étendue à la bureautique, à la CAO et au son. Elle tourne sous Windows, macOS, Linux et FreeBSD, et dans le navigateur. Un lanceur installe et met à jour l'ensemble.

## creation · cloze
Associez chaque application créative ArtCraft à l'usage qu'elle vise.

= PhotoCraft : {retouche d'images ~développement photo ~mise en page}. LightCraft : {photothèque et développement des fichiers RAW ~effets visuels ~illustration vectorielle}. FilmCraft : {montage vidéo ~animation 2D ~retouche d'images}. EffectCraft : {animation graphique et effets visuels ~montage vidéo ~son}. VectorCraft : {illustration vectorielle ~retouche d'images ~tableur}. DesignCraft : {mise en page et publication ~montage vidéo ~CAO}.

> Ces applications reprennent volontairement l'organisation des logiciels d'Adobe (Photoshop, Lightroom, Premiere, After Effects, Illustrator, InDesign) pour que les habitués s'y retrouvent. Les équivalents libres établis sont GIMP ou Krita, darktable, Kdenlive, Natron, Inkscape et Scribus.

## bureautique · cloze
Complétez avec la bonne application de la suite.

= Pour un traitement de texte qui lit et écrit les `.docx` : {WordCraft ~DeckCraft ~GridCraft}. Pour un tableur : {GridCraft ~WordCraft ~CADCraft}. Pour des présentations `.pptx` : {DeckCraft ~DesignCraft ~FigCraft}. Pour du dessin technique en DXF, avec ligne de commande et accrochages : {CADCraft ~VectorCraft ~TextureCraft}. Pour enregistrer et mixer du son : {SoundCraft ~FilmCraft ~AniCraft}. Pour concevoir des interfaces d'applications : {FigCraft ~DeckCraft ~PdfCraft}.

> S'y ajoutent AniCraft (animation 2D), PdfCraft (lire, organiser, sécuriser des PDF), TextureCraft (peinture de textures sur des modèles 3D) et MaterialCraft (matériaux procéduraux par nœuds). Face à LibreOffice, solide et éprouvé, ces outils sont tout jeunes : leur intérêt est ailleurs (natif, pilotable par des agents).

## licence · single
Les dépôts ArtCraft sont publiés sous double licence MIT et Apache 2.0. Qu'est-ce que cela permet ?

- [x] Au choix l'une ou l'autre ; toutes deux permissives : usage, modification, revente, en citant l'origine
- [ ] Il faut respecter les deux à la fois, ce qui interdit toute utilisation dans un cadre commercial
- [ ] Le code est gratuit pendant deux ans, puis il passe automatiquement sous une licence payante
- [ ] Toute version modifiée doit obligatoirement être publiée sous licence GPL, avec toutes ses sources

> Ce double choix est courant dans le monde Rust. Apache 2.0 ajoute une clause sur les brevets. Contrairement à la GPL, ces licences permissives n'obligent pas à publier les sources d'une version modifiée : une entreprise peut en tirer un produit fermé.

## marque · single
Le code est libre, mais le nom ArtCraft et ses logos sont protégés comme marques. Qu'est-ce que cela implique ?

- [x] Une version modifiée (un « fork ») peut reprendre le code, mais doit retirer le nom et les logos
- [ ] Le code n'est pas vraiment libre : personne n'a le droit de le modifier sans l'accord de l'équipe
- [ ] Les logos sont libres, mais le code reste la propriété exclusive de l'équipe ArtCraft
- [ ] Il est interdit de citer le nom ArtCraft dans un article, un cours ou une comparaison

> Distinguer code et marque est une pratique courante : Firefox ou Rust font de même. Cela évite qu'une version modifiée, peut-être de moindre qualité ou piégée, se fasse passer pour l'officielle. Les règles d'usage de la marque sont dans un fichier à part du dépôt.

## salle-blanche · single
Les applications ArtCraft se disent conçues en « salle blanche » (clean-room). Qu'est-ce que cela signifie ?

- [x] Elles sont écrites d'après des documentations publiques et l'observation, sans code ni images propriétaires
- [ ] Elles ont été programmées dans des locaux stériles, sur des ordinateurs jamais reliés à Internet
- [ ] Elles reprennent le code d'Adobe et de Microsoft, en le nettoyant seulement de ses commentaires
- [ ] Elles n'ont aucune couleur : l'interface est entièrement blanche, pour reposer les yeux des artistes

> La méthode, ancienne, a servi à recréer légalement le BIOS du PC d'IBM dans les années 1980. Imiter les menus et les raccourcis d'un logiciel n'est pas copier son code. Les fichiers comme `.docx` ou `.pptx` suivent des formats documentés publiquement, ce qui rend la compatibilité possible.

## rust · single
Pourquoi l'usage du langage Rust est-il mis en avant ?

- [x] Il produit des programmes rapides tout en évitant, dès la compilation, bien des erreurs de mémoire
- [ ] C'est le seul langage capable de lire les fichiers d'Adobe et de Microsoft, dont il a les droits
- [ ] Il permet d'écrire un programme sans le tester, puisque le compilateur corrige lui-même les erreurs
- [ ] Il est interprété dans le navigateur, ce qui évite de compiler l'application pour chaque système

> Rust, né chez Mozilla et stable depuis 2015, gagne du terrain jusque dans le noyau Linux. Ses garanties ne suppriment pas les bugs de logique. Les applications ArtCraft sont aussi compilées en WebAssembly, ce qui leur permet de tourner dans un navigateur sans installation.

## webassembly · single
La plupart des applications ArtCraft fonctionnent aussi « dans le navigateur, via WebAssembly ». Qu'est-ce que WebAssembly ?

- [x] Un format de code compilé que les navigateurs exécutent presque à la vitesse d'un programme natif
- [ ] Un service en ligne qui exécute l'application sur un serveur et en envoie une vidéo au navigateur
- [ ] Une extension payante du navigateur Chrome, obligatoire pour lancer des logiciels de création
- [ ] Un langage de mise en page qui remplace le HTML et le CSS pour décrire les pages des sites web

> WebAssembly (Wasm), standard du W3C depuis 2019, permet de compiler du Rust, du C ou du C++ pour le web. Le calcul se fait sur l'ordinateur de l'utilisateur, pas sur un serveur. C'est ainsi qu'une même base de code donne une application de bureau et une version web.

## agents · single
Quelle idée commune aux applications ArtCraft annonce un usage nouveau ?

- [x] Chaque action de l'interface est une commande, accessible aussi en ligne de commande et à un agent d'IA par MCP
- [ ] Les applications refusent tout usage de l'IA, pour garantir que chaque œuvre est faite à la main
- [ ] Les applications ne fonctionnent qu'avec un compte en ligne relié à un service d'IA payant
- [ ] Chaque application contient son propre modèle d'IA, qui crée les documents sans l'utilisateur

> L'interface, la ligne de commande, un canal JSON et un serveur MCP envoient les mêmes commandes : un agent peut couper une vidéo, étalonner ou mixer comme le ferait une personne. Les fichiers restent sur l'ordinateur. C'est la tendance des « applications pilotables par IA », qu'on retrouve avec Blender ou FreeCAD.

## filmcraft-codecs · single
Quelle particularité technique FilmCraft revendique-t-il ?

- [x] Des codecs vidéo et audio (H.264, HEVC, ProRes, AAC) réécrits en Rust à partir des spécifications publiques
- [ ] Un montage effectué entièrement sur les serveurs d'ArtCraft, sans aucun calcul sur l'ordinateur
- [ ] Un format vidéo inventé par l'équipe, lisible uniquement par les autres applications de la suite
- [ ] L'absence de timeline : le montage se fait en décrivant la vidéo voulue à une intelligence artificielle

> La plupart des logiciels libres de vidéo s'appuient sur la bibliothèque FFmpeg. Réécrire ses propres codecs est un pari ambitieux, qui demande des années de mise au point. Le temps y est compté en « ticks » entiers (254 016 000 000 par seconde), divisibles par toutes les cadences d'images usuelles.

## compatibilite · single
Comment PhotoCraft justifie-t-il sa compatibilité avec les fichiers PSD de Photoshop ?

- [x] Par des tests publiés : des centaines de fichiers d'exemple rouverts, avec le taux de réussite
- [ ] Par un accord signé avec Adobe, qui lui aurait transmis la totalité du code source de Photoshop
- [ ] Par la seule promesse de l'équipe, qui n'a jamais essayé d'ouvrir de vrais fichiers Photoshop
- [ ] Par une conversion en ligne, réalisée sur les serveurs d'Adobe à chaque ouverture d'un fichier

> Le dépôt annonce 307 fichiers sur 309 rendus à l'identique dans un jeu de test public. Un bon réflexe face à un projet : chercher des mesures vérifiables plutôt que des slogans, et tester ses propres fichiers avant d'abandonner un outil éprouvé.

## craft-anything · single
Craft Anything, dans la même suite, est le projet le plus audacieux. Que fait-il ?

- [x] Il étudie un site, une application ou un jeu, puis fait bâtir sa propre version par un agent d'IA
- [ ] Il traduit automatiquement n'importe quel logiciel Windows en application Linux, sans le modifier
- [ ] Il télécharge les logiciels payants et retire leurs protections pour les rendre gratuits à tous
- [ ] Il génère des images et des vidéos à partir d'une simple phrase, comme un modèle de diffusion

> Il compare ensuite le résultat à l'original et l'améliore. Ses auteurs demandent de ne l'utiliser que sur des logiciels qu'on a le droit d'examiner ; il ne contourne ni protections ni connexions. Ils préviennent aussi que la « salle blanche » n'est pas un bac à sable : l'agent agit avec les droits de l'utilisateur.

## communaute · single
Le lanceur ArtCraft propose aussi des applications « communautaires » comme SolidCraft. Qu'est-ce que cela montre ?

- [x] D'autres équipes suivent les mêmes principes : SolidCraft, CAO 3D de Tangency Labs, sous MIT et Apache 2.0
- [ ] ArtCraft rachète les projets concurrents pour les intégrer sous son nom, en fermant leur code source
- [ ] Les applications communautaires sont des copies piratées, retirées du lanceur après chaque signalement
- [ ] Le lanceur n'installe que des jeux vidéo créés par la communauté, sans rapport avec la création

> MailCraft (courrier et agenda) et NoteCraft (notes « local-first ») complètent la liste. Un écosystème qui attire d'autres contributeurs est un signe de vitalité, mais il faut vérifier chaque projet séparément : auteur, licence, activité.

## studio · single
ArtCraft Studio, le projet d'origine de l'équipe, traite de l'IA générative. Quelle approche défend-il ?

- [x] Composer la scène en 2D et la poser en 3D avant de générer l'image, pour un résultat précis et reproductible
- [ ] Générer des images à partir d'un seul mot, sans aucun réglage, pour laisser l'IA décider de tout
- [ ] Remplacer les artistes par un modèle unique, entraîné sur les œuvres des utilisateurs sans leur accord
- [ ] Interdire l'usage des modèles d'IA, pour revenir à un dessin entièrement fait à la main sur papier

> Son slogan oppose l'écriture d'invites (« prompting ») à l'artisanat (« crafting ») : placer caméras et personnages, garder l'identité d'un personnage d'une image à l'autre, et choisir les modèles adaptés. C'est un environnement de travail autour des modèles, pas un modèle lui-même.

## maturite · single
Comment juger la suite ArtCraft fin 2026, avec esprit critique ?

- [x] Très actif et prometteur, mais jeune : plusieurs applications en alpha ; tester avant de quitter un outil éprouvé
- [ ] Projet abandonné : aucun dépôt n'a été modifié depuis plusieurs années, mieux vaut donc l'ignorer
- [ ] Remplaçant garanti de tous les logiciels d'Adobe et de Microsoft, à adopter sans attendre au travail
- [ ] Logiciel propriétaire déguisé : le code n'est pas publié, seules des captures d'écran sont visibles

> Les dépôts recevaient encore des commits chaque jour début décembre 2026. Mais la suite n'a que quelques mois, et la presse spécialisée souligne qu'elle a été écrite avec l'aide de l'IA, très vite : sa solidité sur la durée reste à prouver. Le lanceur lui-même prévient que l'interface actuelle ne correspond pas encore à ses maquettes.
