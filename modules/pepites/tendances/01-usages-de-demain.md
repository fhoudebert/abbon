---
id: tendances-01
title: { fr: "Tendances : ce que préfigurent les pépites" }
description: { fr: "Local-first et CRDT, fichiers ouverts, MCP et compétences d'agents, logiciels pilotables par IA, logiciel génératif, jumeaux numériques (photogrammétrie, NeRF, gaussian splatting), bibliothèques personnelles et recherche par le sens, Rust et WebAssembly" }
level: approfondissement
tags: [logiciel libre, tendances, IA, "v:2026-12"]
---

## local-first · single
Le terme « local-first », popularisé en 2019 par le laboratoire Ink & Switch, désigne quelle idée ?

- [x] Les données vivent d'abord sur vos appareils ; un serveur sert à synchroniser
- [ ] Les logiciels doivent être fabriqués localement, par des entreprises du pays de l'utilisateur
- [ ] Les données sont stockées en priorité dans le cloud, puis copiées sur l'ordinateur la nuit
- [ ] Les applications ne peuvent être utilisées que dans la ville où elles ont été achetées

> L'essai fixe sept idéaux : réponse immédiate, travail sur plusieurs appareils, réseau facultatif, collaboration, longévité, confidentialité, maîtrise par l'utilisateur. Il s'agit d'avoir le confort du cloud sans lui confier ses données. Bruno, Pascal Editor ou NoteCraft s'en réclament.

## crdt · single
Deux personnes modifient le même document hors ligne, puis se reconnectent. Quelle technique, au cœur du local-first, fusionne leurs changements sans conflit ?

- [x] Les CRDT, structures de données conçues pour que toutes les copies convergent, comme dans Automerge ou Yjs
- [ ] Le verrouillage : un seul utilisateur à la fois peut ouvrir le document, l'autre doit attendre
- [ ] Le vote : le serveur garde la version de la personne qui a fait le plus de modifications
- [ ] L'horodatage : la dernière version enregistrée efface complètement toutes les autres

> CRDT signifie « type de données répliqué sans conflit ». Chaque modification est enregistrée de façon à pouvoir être appliquée dans n'importe quel ordre, avec le même résultat. Martin Kleppmann, coauteur de l'essai sur le local-first, est l'un des chercheurs de référence du domaine.

## fichiers-ouverts · single
Pourquoi beaucoup de pépites stockent-elles leurs données en Markdown, en SQLite ou en fichiers texte versionnables ?

- [x] Ces formats ouverts restent lisibles par d'autres outils, même sans le logiciel
- [ ] Ce sont les seuls formats acceptés par les magasins d'applications d'Apple et de Google
- [ ] Ces formats sont chiffrés par défaut, ce qui dispense de toute autre mesure de sécurité
- [ ] Ce sont des formats propriétaires, qui obligent l'utilisateur à rester fidèle au logiciel

> Un fichier Markdown s'ouvre avec n'importe quel éditeur ; une base SQLite tient en un fichier documenté, recommandé par la Bibliothèque du Congrès américaine pour l'archivage. Versionnés avec Git, ces fichiers gardent l'historique. C'est l'inverse de l'enfermement dans un format fermé.

## mcp · single
Le protocole MCP (Model Context Protocol), cité par tant de pépites, de quoi s'agit-il ?

- [x] D'un standard ouvert reliant les applications d'IA à des outils et des logiciels, lancé par Anthropic en 2024
- [ ] D'un nouveau processeur pour ordinateurs portables, conçu spécialement pour faire tourner l'IA en local
- [ ] D'un format de fichier 3D, créé pour échanger des modèles entre Blender, FreeCAD et SketchUp
- [ ] D'une loi européenne qui encadre l'usage de l'intelligence artificielle dans les logiciels libres

> En décembre 2025, Anthropic a confié MCP à l'Agentic AI Foundation, fonds de la Linux Foundation cofondé avec Block et OpenAI. Plus de 10 000 serveurs MCP étaient alors publiés. Un logiciel qui offre un serveur MCP devient pilotable par n'importe quel agent compatible.

## competences · single
À côté de MCP, les « compétences » d'agents (Agent Skills) se sont répandues. Qu'est-ce qu'une compétence ?

- [x] Un dossier avec un fichier `SKILL.md` qui apprend une tâche à un agent, plus scripts et références
- [ ] Un diplôme délivré par une université à une intelligence artificielle, après un examen en ligne
- [ ] Un module matériel à brancher sur l'ordinateur pour accélérer les calculs d'un modèle d'IA
- [ ] Un abonnement payant qui débloque des fonctions supplémentaires dans un assistant d'IA

> Publié comme standard ouvert par Anthropic en décembre 2025, le format a été adopté par de nombreux outils, avant d'être confié lui aussi à l'Agentic AI Foundation. Il est léger : l'agent ne lit une compétence en entier que lorsque la tâche correspond à sa description. Les savoir-faire deviennent portables et versionnables.

## pilotable · single
Blender, FreeCAD, les applications ArtCraft ou Pascal Editor deviennent « pilotables par IA ». Qu'est-ce qui change pour l'utilisateur ?

- [x] On demande une tâche en langage courant ; l'agent utilise les vraies commandes, le résultat reste modifiable
- [ ] Il n'a plus le droit d'utiliser la souris ni le clavier : seules les commandes vocales restent acceptées
- [ ] Le logiciel est remplacé par une image générée, qu'il est impossible de retoucher par la suite
- [ ] Les fichiers sont envoyés à l'éditeur, qui fait le travail à la main et les renvoie le lendemain

> L'agent ne fabrique pas une image figée : il crée de vrais objets (murs, calques, cellules) qu'on peut reprendre à la main. L'utilisateur garde la responsabilité du résultat : il vérifie, corrige, et ne donne à l'agent que les droits nécessaires.

## generatif · single
Qu'appelle-t-on « logiciel génératif » dans les tendances repérées ?

- [x] Décrire le résultat voulu ; le logiciel construit un document ou un modèle modifiable
- [ ] Un logiciel qui se réécrit seul chaque nuit, sans aucune intervention humaine ni relecture
- [ ] Un logiciel qui génère de l'électricité grâce à des calculs, pour alimenter l'ordinateur
- [ ] Un logiciel qui produit uniquement des images aléatoires, sans lien avec la demande initiale

> Les approches « en code » (plans ArchLang, CAO build123d, diagrammes D2, présentations en Markdown) s'y prêtent bien : une IA écrit facilement du texte, et l'humain peut le relire. Craft Anything pousse l'idée jusqu'à faire construire une application entière, avec les questions juridiques que cela pose.

## jumeau · single
Qu'est-ce qu'un « jumeau numérique » ?

- [x] Une copie numérique fidèle d'un objet réel (bâtiment, terrain, machine), tenue à jour
- [ ] Un deuxième compte en ligne, créé pour garder une copie de sauvegarde de ses réseaux sociaux
- [ ] Un ordinateur de secours, identique au premier, qui prend le relais en cas de panne matérielle
- [ ] Un avatar d'intelligence artificielle qui imite la voix et le visage de son propriétaire

> Urbanisme, patrimoine, agriculture, industrie : on simule avant d'agir. Longtemps réservés aux grands groupes, ces modèles deviennent accessibles grâce à des outils libres qui transforment photos, vidéos, scans et plans en modèles 3D exploitables (COLMAP, OpenDroneMap, Nerfstudio, IFC).

## photogrammetrie · single
Comment COLMAP ou Meshroom reconstruisent-ils un objet en 3D à partir de simples photos ?

- [x] Ils repèrent les mêmes points sur des photos prises sous divers angles et en déduisent le relief
- [ ] Ils mesurent la température de l'objet sur chaque photo, ce qui révèle son épaisseur et son volume
- [ ] Ils comparent les photos à une base de modèles 3D existants et choisissent le plus ressemblant
- [ ] Ils demandent à l'utilisateur de dessiner l'objet en 3D à la main, puis y collent les photos

> C'est la photogrammétrie, ou « structure à partir du mouvement » : retrouver la géométrie par triangulation des points communs. OpenDroneMap applique le principe aux photos aériennes pour produire cartes et modèles de terrain. Il faut beaucoup de photos qui se recouvrent, bien nettes.

## nerf-splatting · single
NeRF (2020) puis le « gaussian splatting » (2023) ont renouvelé la 3D à partir de photos. Qu'apporte le second ?

- [x] Une scène faite de millions de petites taches colorées, affichée en temps réel, très réaliste
- [ ] Une imprimante qui projette de la peinture en gouttelettes pour reproduire un objet en relief
- [ ] Une méthode pour flouter automatiquement les visages et les plaques sur les photos de rue
- [ ] Un format de compression qui réduit la taille des photos en supprimant les zones floues

> NeRF apprend la scène dans un réseau de neurones, avec un rendu lent ; les « gaussiennes » s'affichent bien plus vite, jusque dans un navigateur. Nerfstudio regroupe ces méthodes ; IFClite sait déjà afficher des scènes en gaussiennes. Ces modèles sont spectaculaires mais pas encore des maquettes mesurables : on ne les confond pas avec un relevé.

## recherche-sens · single
Karakeep ou Open Notebook proposent une recherche « par le sens ». En quoi diffère-t-elle d'une recherche classique ?

- [x] Elle compare le sens des textes, changés en vecteurs, et trouve un document sans vos mots exacts
- [ ] Elle ne cherche que dans les titres des documents, pour aller plus vite qu'une recherche classique
- [ ] Elle envoie la question à un bibliothécaire, qui répond par écrit sous vingt-quatre heures
- [ ] Elle classe les documents par ordre alphabétique, puis les lit un par un jusqu'à trouver la réponse

> Un modèle « d'embeddings » place chaque passage dans un espace où les textes proches par le sens sont voisins. Chercher « voiture électrique » retrouve un article sur les « véhicules à batterie ». Ces outils fondent les « bibliothèques numériques personnelles », sans dépendre d'une plateforme.

## rust-wasm · single
Rust et WebAssembly reviennent dans ArtCraft, IFClite, Typst ou SilverBullet. Quelle tendance cela traduit-il ?

- [x] Des logiciels rapides et plus sûrs, écrits une fois, qui tournent à la fois sur le bureau et dans le navigateur
- [ ] L'abandon du navigateur web, remplacé par des applications installées uniquement depuis un CD
- [ ] Le retour aux logiciels payants, puisque Rust et WebAssembly sont des technologies sous licence
- [ ] La fin des logiciels libres, car ces langages interdisent de publier le code source des programmes

> Le calcul lourd se fait chez l'utilisateur, sans serveur : moins de coûts, plus de confidentialité, et l'usage hors ligne devient possible. WebGPU ajoute l'accès à la carte graphique depuis le navigateur. C'est ce qui permet aujourd'hui d'ouvrir une maquette BIM ou un montage vidéo dans un simple onglet.
