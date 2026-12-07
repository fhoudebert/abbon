---
id: projets-02
title: { fr: "Pépites : cartes, bâtiment, 3D, sciences et auto-hébergement" }
description: { fr: "Un projet, une idée : PMTiles, QField, IFC et Bonsai, IFClite, Pascal Editor, ArchLang, mesh2cad, build123d, Penzene, Ladybug, F3D, Material Maker, napari, Beszel, Headscale, Kopia, Bevy" }
level: approfondissement
tags: [logiciel libre, pépites, "v:2026-12"]
---

## pmtiles · single
PMTiles (BSD), du projet Protomaps, a simplifié la publication de cartes. Comment ?

- [x] Une carte entière dans un seul fichier sur un simple hébergement ; seuls les morceaux utiles sont lus
- [ ] Les cartes sont imprimées en haute définition et envoyées par la poste, pour se passer d'Internet
- [ ] Chaque visiteur télécharge la carte du monde entière avant de pouvoir afficher sa propre rue
- [ ] Les cartes sont calculées par une IA à partir de photos satellites, sans aucune donnée géographique

> Habituellement, une carte en ligne demande un serveur de tuiles. Avec PMTiles, des requêtes HTTP partielles (« range requests ») suffisent : pas de serveur à maintenir, coût minime, usage hors ligne possible. Les données viennent souvent d'OpenStreetMap ; l'affichage passe par MapLibre.

## qfield · single
QField (GPL) est reconnu « bien public numérique ». À quoi sert-il ?

- [x] Relever des données géographiques sur le terrain, sur tablette, avec QGIS, même hors ligne
- [ ] À guider les randonneurs par la voix, comme un GPS de voiture, sans possibilité de saisir des données
- [ ] À jouer à des jeux de géographie en classe, en devinant le pays à partir d'une photo de rue
- [ ] À mesurer la vitesse de la connexion mobile en chaque point d'un territoire, pour les opérateurs

> Le projet préparé au bureau dans QGIS part sur le terrain : relevés d'arbres, de réseaux, de fouilles archéologiques, puis synchronisation au retour. C'est un exemple de logiciel libre qui sert des collectivités, des ONG et des chercheurs dans le monde entier.

## ifc · single
Plusieurs pépites du bâtiment (Bonsai, IFClite) reposent sur le format IFC. Qu'est-ce que c'est ?

- [x] Un format ouvert et normalisé (ISO 16739) pour échanger les maquettes numériques BIM entre logiciels
- [ ] Un format d'image compressée, inventé pour les photos aériennes prises par drone sur les chantiers
- [ ] Un format propriétaire d'Autodesk, que seuls ses logiciels ont le droit d'ouvrir et de modifier
- [ ] Un format de vidéo à 360 degrés, utilisé pour les visites virtuelles de maisons à vendre

> Une maquette BIM décrit les objets du bâtiment (murs, portes, matériaux) et non de simples traits. IFC est porté par buildingSMART. Bonsai (GPL), extension de Blender développée avec IfcOpenShell, permet de concevoir directement en IFC : un outil BIM libre, là où dominent des logiciels très coûteux.

## ifc-lite · single
IFClite (MPL 2.0) ouvre et vérifie des fichiers IFC. Qu'est-ce qui le rend remarquable ?

- [x] Tout se passe dans le navigateur : un cœur en Rust compilé en WebAssembly lit les fichiers, et WebGPU les affiche
- [ ] Il envoie chaque maquette sur les serveurs de l'éditeur, qui la vérifie puis la renvoie par courriel
- [ ] Il ne fonctionne qu'avec un casque de réalité virtuelle, sans écran ni souris, sur un chantier
- [ ] Il convertit les maquettes en plans papier, imprimés puis numérisés, avant toute vérification

> Aucune donnée ne quitte l'ordinateur, ce qui compte pour des projets confidentiels. Il accepte déjà IFC5, la prochaine version du format. C'est la même combinaison Rust et WebAssembly que dans la suite ArtCraft : une tendance de fond.

## pascal · single
Pascal Editor (licence MIT) modélise des bâtiments en 3D dans le navigateur. Quelle idée d'avenir porte-t-il ?

- [x] Il fonctionne en local (« local-first ») et peut être piloté par des agents d'IA grâce au protocole MCP
- [ ] Il impose un abonnement par projet et stocke les maquettes uniquement sur les serveurs de l'éditeur
- [ ] Il remplace l'architecte : il conçoit seul le bâtiment à partir de la surface et du budget indiqués
- [ ] Il ne dessine que des plans en deux dimensions, imprimables au format A4, sans aucune 3D

> On y modélise sites, niveaux, murs, dalles, toits, pièces et mobilier, et l'on peut importer un relevé 3D comme calque de référence. L'agent décrit ce qu'il veut faire, le logiciel exécute : la conception devient conversationnelle, mais l'humain garde la main sur le résultat.

## archlang · single
ArchLang (licence MIT) propose d'écrire les plans « comme du code ». Qu'est-ce que cela change ?

- [x] Le plan est un texte compilé en SVG, DXF ou PDF, vérifié, comparable entre versions, facile à écrire pour une IA
- [ ] Le plan est dicté à voix haute et retranscrit par un logiciel de reconnaissance vocale, sans aucune vérification
- [ ] Le plan est caché dans le code source d'un site web, pour qu'il ne puisse pas être copié par la concurrence
- [ ] Le plan est rédigé dans un langage réservé aux architectes diplômés, inaccessible sans une licence payante

> L'idée « tout en code » (diagrammes, CAO, plans) rend le travail reproductible et facile à relire, comme pour les logiciels. Le projet est très récent (2026) : à suivre plutôt qu'à adopter pour un vrai chantier.

## mesh2cad · single
mesh2cad (licence MIT) s'attaque à un vieux problème de l'impression 3D. Lequel ?

- [x] Transformer un maillage STL ou OBJ d'une pièce simple en CAO paramétrique modifiable, avec des cotes nommées
- [ ] Imprimer en 3D sans maillage, directement à partir d'une photo de l'objet prise par un téléphone
- [ ] Réparer les imprimantes 3D en panne en téléchargeant automatiquement les pièces de rechange
- [ ] Convertir un fichier STL en image JPEG pour l'envoyer plus facilement par messagerie

> Un STL n'est qu'une coque de triangles : changer un diamètre de trou y est pénible. mesh2cad produit un solide STEP et des scripts CadQuery, OpenSCAD ou FreeCAD. Ses auteurs publient leurs cas de test, réussis et ratés, ce qui permet de juger sur pièces.

## build123d · single
build123d (Apache 2.0) est un outil de CAO. En quoi diffère-t-il d'un logiciel où l'on dessine à la souris ?

- [x] On décrit la pièce par un programme Python, dont les dimensions sont des paramètres faciles à modifier
- [ ] On dessine la pièce au crayon sur papier, puis le logiciel la reconnaît par photo et la modélise
- [ ] On choisit la pièce dans un catalogue fixe de formes, sans pouvoir en changer les dimensions
- [ ] On décrit la pièce à voix haute, et le logiciel l'imprime directement sans aucun fichier

> Il s'appuie sur le noyau géométrique Open CASCADE, comme FreeCAD et CadQuery, et exporte en STEP ou STL. Un modèle en code se versionne avec Git et se génère en variantes. Les agents d'IA y trouvent un terrain naturel : la CAO devient du texte.

## penzene · single
Penzene (GPL), éditeur de formules chimiques apparu en 2026, s'attaque à quel outil installé dans les laboratoires ?

- [x] À ChemDraw, logiciel propriétaire de dessin de molécules, dont il ouvre les fichiers
- [ ] À Excel, tableur propriétaire des laboratoires, dont il recopie les feuilles de calcul
- [ ] À PowerPoint, dont il remplace les diapositives de cours de chimie des enseignants
- [ ] À la balance électronique du laboratoire, par une pesée virtuelle des réactifs

> Écrit en C++ avec Qt et la bibliothèque libre RDKit, il dessine molécules et mécanismes au clavier, et exporte des figures SVG ou PDF qui restent modifiables. Il fonctionne aussi en ligne de commande et en Python, pour produire des centaines de figures d'un coup. Un bel exemple de pépite de niche : un seul auteur principal, un besoin précis, un logiciel coûteux à remplacer. Il calcule aussi formule, masse et propriétés en direct.

## ladybug · single
Ladybug (AGPL) est apprécié des architectes. Que permet-il d'étudier ?

- [x] Le climat d'un site (soleil, vent, températures) d'après des fichiers météo
- [ ] Les insectes présents sur un chantier, pour respecter les espèces protégées avant les travaux
- [ ] Le prix des terrains, à partir des ventes enregistrées chez les notaires de la commune
- [ ] La solidité des fondations, à partir de carottages du sol réalisés par un laboratoire

> Il lit les fichiers météo EPW et sert de base à des extensions pour Grasshopper (Rhino). Ladybug Tools comprend aussi Honeybee, pour les simulations d'énergie et de lumière naturelle. C'est un exemple d'outil libre, ancien, devenu une référence dans une niche professionnelle.

## f3d-material · single
Lequel de ces couples projet et usage est exact ?

- [x] F3D (BSD) : visionneuse 3D minimaliste et rapide ; Material Maker (MIT) : textures procédurales par nœuds
- [ ] F3D : moteur de jeu vidéo complet ; Material Maker : logiciel de comptabilité pour les artisans
- [ ] F3D : imprimante 3D libre ; Material Maker : boutique en ligne de matériaux de construction
- [ ] F3D : format de fichier 3D d'Adobe ; Material Maker : catalogue de couleurs de peinture

> F3D ouvre glTF, USD, STL, STEP, OBJ, FBX et formats scientifiques, se pilote en ligne de commande et s'intègre aux gestionnaires de fichiers. Material Maker, construit sur le moteur libre Godot, décrit textures et pinceaux comme des nœuds reliés entre eux, comme MaterialCraft d'ArtCraft.

## napari · single
napari (BSD) est utilisé dans les laboratoires. Pour quoi faire ?

- [x] Explorer, annoter et analyser de grandes images scientifiques à plusieurs dimensions, depuis Python
- [ ] Retoucher les photos des chercheurs pour leurs pages personnelles et leurs réseaux sociaux
- [ ] Rédiger des articles scientifiques et les soumettre directement aux revues spécialisées
- [ ] Gérer les commandes de matériel de laboratoire et le suivi des budgets de recherche

> Les microscopes produisent des piles d'images en 3D, dans le temps et sur plusieurs canaux. napari les affiche avec l'accélération graphique et s'enrichit d'extensions (segmentation de cellules, souvent par IA). Il complète Fiji, la référence plus ancienne de l'imagerie scientifique.

## beszel-headscale · single
Lequel de ces couples projet et usage, côté auto-hébergement, est exact ?

- [x] Beszel surveille serveurs et conteneurs ; Headscale remplace le serveur de coordination de Tailscale
- [ ] Beszel héberge des sites web ; Headscale est un casque audio libre conçu pour les centres de données
- [ ] Beszel chiffre les disques des serveurs ; Headscale gère les mots de passe des utilisateurs
- [ ] Beszel est un antivirus pour Linux ; Headscale est un moteur de recherche pour les intranets

> Beszel se veut plus léger que les solutions de surveillance habituelles. Tailscale crée un réseau privé entre vos appareils sur WireGuard ; ses clients sont libres, mais pas son service de coordination : Headscale permet de le remplacer par le sien. Exemple typique : un libre qui comble la partie fermée d'un produit.

## kopia · single
Kopia (Apache 2.0) est un outil de sauvegarde. Quel mécanisme lui permet de garder de nombreux instantanés sans multiplier la place occupée ?

- [x] La déduplication : un bloc de données identique n'est stocké qu'une fois, quel que soit le nombre d'instantanés
- [ ] La suppression automatique des fichiers personnels de plus d'un an, jugés inutiles pour l'utilisateur
- [ ] La compression des photos en très basse qualité, pour que chaque sauvegarde reste minuscule
- [ ] L'envoi des fichiers à plusieurs amis, qui en gardent chacun une petite partie sur leur ordinateur

> Les données sont aussi chiffrées avant de partir vers un disque, un serveur ou un stockage en ligne : le fournisseur ne peut pas les lire. Restic suit les mêmes principes en ligne de commande ; Kopia ajoute une interface graphique. Le meilleur outil ne dispense pas de tester une restauration.

## bevy · single
Bevy (MIT et Apache 2.0), moteur de jeu en Rust, est organisé selon le modèle ECS. De quoi s'agit-il ?

- [x] Entités, composants, systèmes : des données rangées à part, traitées par des fonctions qui les parcourent
- [ ] Écran, clavier, souris : les trois périphériques que le moteur sait gérer sans module supplémentaire
- [ ] Édition, compilation, sauvegarde : les trois boutons de l'éditeur, sur lequel tout le moteur repose
- [ ] Effets, couleurs, sons : les trois bibliothèques payantes qu'il faut acheter pour publier un jeu

> Une entité n'est qu'un identifiant (un joueur, un arbre) ; ses composants sont des données (position, vie) ; les systèmes agissent sur toutes les entités qui ont tels composants, en parallèle. Bevy, entièrement libre et sans redevance, change d'interface à chaque version, environ tous les trois mois (0.19 en 2026) : jeune, mais très actif. Godot (MIT) reste le moteur libre le plus établi.
