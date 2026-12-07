# Feuille de route des modules

Idées retenues, pas encore réalisées. Les modules terminés sont décrits dans leur `module.yaml`.

## Linux (en cours, branche `linux`)

- 0.1.0 Découvrir (FAQ, distributions et bureaux) et Premiers pas : fait.
- 0.2.0 Astuces (terminal efficace ; entretien, sauvegardes et dépannage) : fait.
- 0.3.0 Certification LPIC-1, examen 101-500 : architecture du système ; installation et paquets ;
  commandes GNU et Unix ; périphériques, systèmes de fichiers, FHS.
- 0.4.0 Certification LPIC-1, examen 102-500 : shell et scripts ; interfaces et bureaux ; administration ;
  services essentiels ; réseau ; sécurité.
- Ensuite : compléments CompTIA Linux+ (XK0-006 : conteneurs, automatisation, dépannage) et RHCSA
  (EX200, RHEL 10 : SELinux, `firewalld`, `dnf`, LVM), en signalant que la RHCSA est un examen pratique.

## « Pépites du logiciel libre » (en cours : module `pepites`)

- 0.1.0 La suite ArtCraft (15 questions) : fait.
- 0.2.0 « Un projet, une idée » (27 projets) et « Juger un projet libre » : fait.
- 0.3.0 « Tendances » : fait.
- Candidats pour une troisième QCM « Un projet, une idée » (licence et activité vérifiées le 4 décembre 2026) :
  - Web et navigateurs : Ladybird (BSD, moteur de navigateur écrit de zéro), Servo (MPL, moteur en Rust).
  - Souveraineté numérique, projets publics ou français : La Suite numérique de l'État (Docs, Visio ;
    MIT, DINUM), Grist (Apache 2.0, tableur-base de données), YunoHost (AGPL, auto-hébergement), PeerTube
    (AGPL, Framasoft), Kiwix (GPL, Wikipédia hors ligne).
  - IA locale : llama.cpp et whisper.cpp (MIT), Ollama (MIT), Jan (Apache 2.0).
  - Création et outils : Graphite (Apache 2.0 et MIT, graphisme par nœuds dans le navigateur), Bevy (moteur de
    jeu en Rust), Tauri (applications de bureau légères ; c'est la base d'Abbon), Ghostty (terminal).
  - Partage et décentralisation : LocalSend (Apache 2.0, partage local sans cloud), Ente (AGPL, photos
    chiffrées de bout en bout), Radicle (forge pair à pair), Forgejo et CoMaps (sur Codeberg, à vérifier).
  - Exemples pour « Juger un projet » : Meilisearch (MIT et BSL : open core), Slint (triple licence),
    Piper (déménagé vers un nouveau dépôt sous GPL).
- Ensuite : révision semestrielle (juin 2027) ; niveau « Les incontournables » pour les logiciels libres établis.

Un tour d'horizon de logiciels libres récents et peu connus, repérés dans les dépôts publics (GitHub,
Codeberg, GitLab). Section du site : technologie.

**Intérêt.** Faire découvrir des outils utiles avant qu'ils ne soient connus, et surtout les idées qu'ils
portent : photogrammétrie, BIM et format IFC, plans « en code », pilotage de logiciels par une IA (MCP),
CAO paramétrique, études d'ensoleillement.

**Règles proposées.**

- Une question porte d'abord sur une idée ou un usage, le projet servant d'exemple : « Quel format ouvert
  échange les maquettes BIM entre logiciels ? » plutôt que « Que fait le dépôt X ? ». Les questions
  « nom → fonction » restent minoritaires, car elles vieillissent vite et relèvent de la mémorisation.
- Tout est daté (« repéré en décembre 2026 ») ; on ne prédit pas le succès d'un projet, on décrit ce qu'il fait.
- Fiche de chaque projet vérifiée au moment de l'écriture : dépôt existant, licence libre explicite, activité
  récente (dernier commit, versions), lien en fin d'explication.
- Pas de leurre portant le nom d'un vrai projet sans que l'affirmation soit fausse pour lui.
- Une question de sécurité par QCM : un serveur MCP ou une extension peut lire des fichiers et lancer des
  commandes ; vérifier l'auteur, le code et les permissions, se méfier des noms imitant un projet connu.
- Révision tous les six mois : les projets abandonnés ou renommés sortent du module (versions mineures).

**Rubriques envisagées.**

1. Architecture, 3D et bâtiment : la liste de l'auteur (décembre 2026, 17 dépôts vérifiés existants) —
   OpenHouse 3D, Roomsmith, ArchLang, SpatialLM, Pascal Editor, 3D New Era AI, Blender MCP, Blender Skills,
   SketchUp MCP, AutoCAD MCP, FreeCAD MCP, BIMwright, IFC-Lite, OpenConstructionDesign, mesh2cad,
   BlenderGIS, Ladybug. Notions : photogrammétrie et relevés, plans paramétriques, IFC, MCP, SIG, climat.
2. Bureautique et création : la suite ArtCraft (applications de bureau libres en Rust : texte, tableur,
   présentation, PDF, image, vidéo, son, CAO ; beaucoup en alpha) et d'autres alternatives récentes.
3. Utilitaires : outils de l'auteur (Tabulon, Abbon) et projets voisins.
4. IA : outils pour faire tourner des modèles en local, agents, serveurs MCP, évaluation.
5. Sciences et recherche : carnets de calcul, gestion de données, logiciels de laboratoire, visualisation.

**Points ouverts.** Seuil de « méconnu » (par exemple moins de deux ans ou moins de quelques milliers
d'étoiles) ; niveau du module (culture numérique plutôt qu'expert).

### Listes proposées par l'auteur (4 décembre 2026), premier tri

Deux listes : une sélection commentée de 20 projets avec des tendances, et un « radar » annoncé à 120
projets qui en compte 134 (numérotés de 001 à 134). Les 128 liens uniques vers un dépôt GitHub (listes Awesome comprises) fonctionnent (vérifié le
4 décembre 2026) ; quatre liens pointent vers une organisation et non un dépôt (MerginMaps, OpenFOAM,
felt, protomaps).

**À corriger dans le radar.** Doublons : Kestra (008 et 053), AFFiNE (016 et 041), Olive (098 et 106) ;
Docling figure deux fois dans la première liste. Libellé « Eraser alternative — D2 » à reformuler.
Bonsai est bien développé dans le dépôt IfcOpenShell : pas une erreur.

**Licences à signaler (le module dit « logiciel libre »).**
- n8n : *Sustainable Use License* (« fair-code »), pas une licence libre reconnue ; parties « .ee » réservées.
- Dify : Apache 2.0 modifiée, avec des conditions supplémentaires.
- Activepieces, Stirling-PDF : cœur MIT, mais des dossiers sous licence propriétaire (`ee`, `proprietary`).
- Felt : produit commercial ; seuls des composants sont publiés.
- Tabular Editor : la version 2 est libre (MIT), la version 3 est commerciale.
Ces projets peuvent figurer comme exemples du modèle « open core », ce qui fait une bonne question en soi.

**Activité.** Maybe (finances personnelles) n'est plus maintenu depuis juillet 2025 (dépôt laissé sous
AGPL, invitation à le forker) : à retirer, ou à garder comme exemple de projet abandonné repris par une
communauté. Olive : dernier commit en décembre 2024, à surveiller. Natron, Tenacity, AnythingLLM et
OpenHands sont actifs ; OpenHands a changé d'organisation (`All-Hands-AI` redirige).

**Projets sans dépôt indiqué, à identifier avant usage** : Open Science Desktop, OpenLoaf, Nekko Agent,
Kimo (première liste) ; FigCraft appartient à la suite ArtCraft, SolidCraft à ses applications communautaires.

**Émergents ou références ?** Une bonne part du radar est déjà très connue dans sa niche ou au-delà :
Audacity, Moodle, Home Assistant, JupyterLab, FreeCAD, Kdenlive, darktable, Anki, Syncthing, Rclone,
PDF.js, OpenLayers, draw.io, Mermaid, Excalidraw, ONLYOFFICE, Joplin, Logseq. Proposition : deux niveaux.
- **« Les incontournables »** (bases) : ces logiciels confirmés, pour qui découvre le libre.
- **« Les pépites »** (approfondissement) : les projets récents ou peu visibles (Marimo, Docling, Typst,
  Dolt, DuckDB, PocketBase, Protomaps et PMTiles, Karakeep, Beszel, ntfy, Headscale, Strudel, Upscayl,
  build123d, Bonsai, SpatialLM, et la liste architecture).

**Esprit du module.** Un domaine à explorer, pas une liste de recommandations : on présente ce que font
les projets, ce qu'ils annoncent, et l'on enseigne à juger un projet par soi-même.

**Critères de sélection** (vérifiés le 4 décembre 2026 sur le dépôt : fichier de licence, dernier commit) :
1. sources publiées ; 2. licence libre reconnue (OSI) ; 3. pas d'équivalent libre établi, ou une approche
nettement nouvelle ; 4. dynamique : projet récent ou relancé, commits dans le dernier mois, technologies
d'avenir (Rust, IA locale, local-first, formats ouverts).

**Rubrique phare : la suite ArtCraft** (organisation `storytold`), gardée en entier. Vingt dépôts actifs
(commits du 2 au 4 décembre 2026), tous sous double licence MIT et Apache 2.0, applications natives en Rust :
PhotoCraft, VectorCraft, FilmCraft, LightCraft, PdfCraft (ex-PrintCraft, l'ancien nom redirige),
EffectCraft, AniCraft, DesignCraft, FigCraft, TextureCraft, MaterialCraft, SoundCraft, WordCraft, DeckCraft,
CADCraft, GridCraft, Craft Anything, le lanceur `craft-launcher`, et ArtCraft Studio (dépôt `artcraft`,
création d'images et de vidéos par IA). Esprit critique : beaucoup d'applications sont en alpha ou « en
développement » ; la suite, lancée en octobre 2026 et largement écrite avec l'aide de l'IA, n'a pas
encore fait ses preuves dans la durée. Questions possibles : ce que chaque application remplace, la double
licence, Rust, le développement assisté par IA, la maturité (alpha, bêta, stable).

**Autres projets retenus** (licence libre, actifs, sans équivalent établi ou avec une idée neuve) :
- IA locale et agents : Letta (mémoire persistante des agents, Apache 2.0), Open Notebook (carnet de
  recherche avec IA, alternative libre à NotebookLM, MIT), Docling (documents vers données structurées, MIT),
  Aider (programmation en terminal sur un dépôt Git, Apache 2.0).
- Connaissance et publication : Typst (composition de documents, successeur possible de LaTeX, Apache 2.0),
  Marimo (carnets Python réactifs stockés en `.py`, Apache 2.0), SilverBullet (notes Markdown programmables,
  MIT), Karakeep (archivage du web avec IA, AGPL), D2 (diagrammes en texte, MPL 2.0).
- Données et développement : Dolt (base SQL versionnée comme Git, Apache 2.0), DuckDB (analyse embarquée,
  MIT), PocketBase (backend en un seul fichier, MIT), Bruno (client d'API hors ligne, fichiers texte, MIT),
  Ibis (même code Python pour plusieurs moteurs, Apache 2.0).
- Cartes et 3D : PMTiles et Protomaps (une carte du monde dans un seul fichier, BSD), QField (SIG de terrain
  lié à QGIS, GPL), build123d (CAO en Python, Apache 2.0), Bonsai (BIM libre dans Blender, autour d'IFC),
  F3D (visionneuse 3D légère, BSD), et la liste architecture de l'auteur, à trier selon les mêmes critères.
- Sciences : napari (images scientifiques multidimensionnelles, BSD).
- Auto-hébergement : Beszel (surveillance légère, MIT), Headscale (réseau privé compatible Tailscale, BSD),
  Kopia (sauvegardes chiffrées et dédupliquées, Apache 2.0).
- Création : Material Maker (textures procédurales, MIT).

**Écartés, et pourquoi** (chaque motif peut devenir une question de méthode) :
- Licence non libre ou « source disponible » : n8n et NocoDB (*Sustainable Use License*), SurrealDB
  (*Business Source License*), tldraw (licence propre, filigrane), Open WebUI (licence BSD modifiée avec
  clause de marque depuis 2025), Felt (produit commercial).
- Open core : Dify, Activepieces, Stirling-PDF, Windmill, Baserow : à citer comme exemples du modèle, pas
  comme pépites.
- Projet arrêté ou au ralenti : Maybe (abandonné en juillet 2025), Olive (rien depuis décembre 2024),
  Upscayl (dernier commit en mars 2026).
- Dépôt GitHub délaissé au profit d'une autre forge : Strudel (dernier commit GitHub en juin 2025) et
  MapComplete (2021) sont développés ailleurs ; le radar pointe vers des copies figées. Bonne leçon :
  GitHub n'est pas la seule forge (Codeberg, GitLab, forges Forgejo).
- Déjà incontournables, réservés au niveau « bases » : Audacity, Moodle, Home Assistant, JupyterLab,
  FreeCAD, OpenSCAD, Kdenlive, darktable, Anki, Syncthing, Rclone, Restic, Excalidraw, Penpot, Mermaid,
  draw.io, Joplin, Logseq, Paperless-ngx, OpenDroneMap, COLMAP, OrcaSlicer…
- Sans dépôt identifié : Open Science Desktop, OpenLoaf, Nekko Agent, Kimo. SolidCraft, lui, est identifié :
  CAO 3D paramétrique de Tangency Labs (`tangency-labs/solidcraft`, MIT et Apache 2.0), application
  communautaire du lanceur ArtCraft, avec MailCraft et NoteCraft.

**Organisation proposée.** Trois QCM pour commencer : « La suite ArtCraft » ; « Pépites » (une question
par projet retenu, centrée sur l'idée qu'il apporte) ; « Juger un projet libre » (licences OSI, open
core, BSL et fair-code, signes de vitalité, forges, prudence avec les binaires et les serveurs MCP).

**Une QCM « tendances »**, tirée de la première liste, porte les notions plutôt que les noms :
applications pilotables par IA (MCP, compétences) ; local-first (CRDT, Automerge, SQLite, Markdown) ;
jumeaux numériques (photogrammétrie, structure-from-motion, NeRF, gaussian splatting) ; logiciel
génératif ; bibliothèques numériques personnelles ; « Git pour les données » (Dolt) ; carnets réactifs ;
cartes en un seul fichier (PMTiles) ; open core et licences « source disponible ».

**Sources de veille** à citer dans la fiche : AppImageHub (appimage.github.io, près de 5 000 applications, sans tri par qualité : filtrer par catégorie puis appliquer la grille ; c'est là que figure Penzene, éditeur de chimie), GitHub Trending, sujets `local-first` et `mcp-server`,
Awesome Selfhosted ; RepoRadar et HotRepo à vérifier.

**Méthode.** L'auteur n'a pas testé tous les projets : chaque question sera vérifiée sur le dépôt
(README, licence, dernière version) au moment de l'écriture, en commençant par la QCM « tendances » et
la rubrique architecture, déjà vérifiée.

## FabLab, niveau lycée (module `fablab`)

- 0.1.0 Cinq QCM (le fablab, découpe laser, impression 3D, Arduino, Raspberry Pi ; 56 questions) : fait.
- 0.2.0 « Souder et câbler » (schéma de LED, sens de la LED, plaque d'essai, multimètre, fer et étain,
  bonne soudure, dessouder, court-circuit) et « Vinyle, brodeuse, fraiseuse » (lame et échenillage, flex
  en miroir, fichiers de points et stabilisateur, fraisage soustractif, FAO, bridage, poussières,
  circuits imprimés) : fait.
- Ensuite : schémas du brochage (Arduino, GPIO du Raspberry Pi), découpe au fil chaud, électronique de puissance.

**Intérêt.** Les fablabs, nés au MIT autour du cours « How to Make (Almost) Anything » de Neil Gershenfeld
(2001), sont présents dans beaucoup de lycées (SNT, technologie, STI2D, SI) et de tiers-lieux. Aucun module
ne couvre aujourd'hui la fabrication : seule une question d'Informatique (électronique) distingue
microcontrôleur et Raspberry Pi, et Pépites cite slicers et CAO. Le sujet se prête bien au QCM, avec une
forte dimension sécurité, utile avant de laisser des élèves utiliser les machines.

**Module proposé : « FabLab »** (section technologie), cinq QCM de 12 à 15 questions, niveau lycée
(« bases » puis « approfondissement ») :
1. **Le fablab** : charte des fablabs (Fab Foundation), partage et documentation, règles de sécurité
   communes, formats (SVG, DXF, STL, STEP, G-code), matériel libre et licences Creative Commons.
2. **Découpe et gravure laser** : laser CO₂ ou à diode ; découpe vectorielle et gravure matricielle ;
   matériaux autorisés (contreplaqué, MDF, PMMA, carton) et interdits (PVC et vinyle : dégagement de
   chlore ; polycarbonate ; matériaux inconnus) ; trait de coupe (kerf), assemblages, ne jamais quitter
   la machine, aspiration, risque d'incendie ; logiciels (Inkscape, LaserGRBL).
3. **Impression 3D** : dépôt de fil (FDM) et résine ; PLA, PETG, ABS, TPU ; de la CAO (Tinkercad,
   FreeCAD, Onshape) au slicer (PrusaSlicer, Cura, OrcaSlicer) et au G-code ; remplissage, supports,
   surplombs à 45°, première couche, gauchissement ; précautions (buse chaude, résines, fumées).
4. **Arduino** : microcontrôleur, `setup()` et `loop()`, entrées et sorties numériques, `analogRead`
   (0 à 1 023), PWM, résistance d'une LED par la loi d'Ohm, plaque d'essai, capteurs et servomoteurs,
   5 V ou 3,3 V selon les cartes (ESP32).
5. **Raspberry Pi** : ordinateur sous Linux, broches GPIO en 3,3 V (pas de 5 V), carte microSD,
   alimentation, Python (`gpiozero`) ; Raspberry Pi Pico, microcontrôleur programmable en MicroPython ;
   choisir entre Arduino, Pico et Raspberry Pi selon le projet.

Extensions possibles : découpe vinyle, brodeuse numérique, fraiseuse à commande numérique.

**Points d'attention.** S'en tenir à des principes stables plutôt qu'aux modèles du moment ; vérifier
les règles de sécurité sur des sources officielles (fabricants, fiches des fablabs, ressources
Éduscol) ; quelques schémas (brochage, câblage d'une LED) seraient utiles : l'application accepte les
images. Lien avec les modules Linux (Raspberry Pi), Informatique (Python, électronique) et Pépites
(build123d, OrcaSlicer, OpenSCAD).

## « Le corps humain, une machine étonnante » (module `corps-humain`)

- 0.1.0 Six QCM, thèmes regroupés : cellule (avec pluricellularité et cellules souches), ADN et protéines (avec régulation), molécules, énergie et enzymes (glycolyse, respiration, cofacteurs), communication (neurones, canaux, allostérie, hormones, perturbateurs endocriniens), organes (cœur, plèvre, reins et système rénine-angiotensine, digestion, reproduction), nutrition et microbiote (acides aminés, vitamines, vitamine D et magnésium) ; 64 questions : fait.
- 0.2.0 « Naître, grandir, vieillir » et « Se défendre : l'immunité » (25 questions) : fait.
- 0.3.0 Schémas (cellule, synapse, néphron, anticorps), en SVG qui suivent le thème : fait.
- 0.4.0 Molécules dessinées avec `smiles:` (glucose, ATP, alanine, dopamine, cholestérol) : fait.
- 0.5.0 Schémas du cœur (quatre cavités, paroi épaisse du ventricule gauche, vue de face) et de l'œil
  (cornée, cristallin, rétine, nerf optique), chacun avec sa question : fait.
- 0.6.0 « Organes en action » mieux illustré : néphron redessiné (artérioles, glomérule dans sa capsule,
  tube proximal, anse de Henle, tube distal, tube collecteur) ; schémas de l'alvéole et de son capillaire, et
  du rein en coupe (cortex, pyramides, bassinet, uretère), chacun avec sa question (QCM à 15 questions) ;
  fiche illustrée : plèvre, villosités, système rénine-angiotensine-aldostérone : fait.
- 0.7.0 Second QCM de la catégorie `organes`, « Organes en schémas » (10 questions, 9 schémas à lettres) :
  circulation double, tube digestif, foie, vésicule et pancréas, appareil respiratoire et diaphragme, artère,
  veine et capillaire en coupe, oreille, encéphale, appareils reproducteurs féminin et masculin ; fiche
  complétée (« Lire les schémas ») : fait.
- 0.8.0 Nouvelle catégorie `mouvement` (« Bouger et se protéger : os, muscles, peau ») : QCM « Os, muscles, peau
  et voies urinaires » (12 questions, 6 schémas : os long et moelle, articulation, biceps et triceps, sarcomère,
  peau en coupe, appareil urinaire) ; os vivant et remodelage, calcium, 600 muscles, courbatures et acide
  lactique, surface de la peau ; fiche : fait.
- 0.9.0 Catégories `sens` (« Les sens : bien plus que cinq », 12 questions : carte de la langue, goût et odorat,
  400 récepteurs d'odeurs, schémas du nez et de la rétine, cônes et bâtonnets, daltonisme, TRPV1 et TRPM8,
  toucher, sons aigus) et `sang` (« Le sang, un tissu liquide », 10 questions : tube centrifugé, cellules,
  globule sans noyau, sang bleu, fer, EPO, coagulation, hémophilie B des Romanov, don du sang) : fait.
- 0.10.0 Catégorie `sommeil` (« Dormir : sommeil et horloge biologique », 11 questions : hypnogramme, cycles,
  sommeil paradoxal, horloge et Nobel 2017, mélatonine, adolescents, Randy Gardner, mémoire, somnambulisme,
  décalage horaire) et « L'énergie à l'effort » dans `mouvement` (10 questions : graphique des filières, ATP,
  lactate carburant, fibres, VO2max, « 220 − âge », rendement, mur du marathon, entraînement) : fait.
- 0.11.0 « La douleur, un signal d'alarme » dans `sens` (10 questions : nocicepteurs, schéma du réflexe de
  retrait, deux douleurs, SCN9A, portillon, douleur projetée, cerveau insensible, membre fantôme, placebo) et
  catégorie `equilibres` (« Garder l'équilibre », 10 questions : milieu intérieur, schéma d'une boucle de
  régulation, 37 °C remis en question, hypothermie et coup de chaleur, insuline et glucagon, diabète de type 2,
  eau et soif, repères EFSA, pH du sang) : fait.
  Pistes : le vieillissement (compléter « Naître, grandir, vieillir »), le microbiote approfondi, un QCM
  « bases » de révision générale du module.
- 0.11.1 Correctif : les schémas SVG n'avaient qu'un `viewBox` et s'affichaient avec une taille nulle dans
  l'application (cœur, néphron et tous les schémas dessinés ; les molécules, elles, avaient une taille) ;
  `width` et `height` ajoutés. L'application déduit désormais la taille du `viewBox` (`withIntrinsicSize`).
- 0.12.0 « Vieillir » dans `developpement` (11 questions : graphique Insee de l'espérance de vie, définition,
  Jeanne Calment, presbytie, sarcopénie, cerveau et Alzheimer, sénescence, horloge épigénétique, *Turritopsis*,
  restriction calorique) et « Le microbiote, un écosystème » dans `nutrition` (10 questions : densité des
  bactéries en échelle logarithmique, plaque dentaire, naissance, lait maternel, B12 du côlon, souris
  axéniques, gaz, probiotiques, axe intestin-cerveau) : fait.
- 0.13.0 Catégorie `synthese` (« Synthèse : le corps, un tout », 15 questions, premier QCM de niveau
  approfondissement : trajets du dioxygène et du glucose, nerfs et hormones, tailles, régulations,
  renouvellement, surfaces d'échange, barrières, idées fausses, hérédité liée à l'X, calcium, une réponse
  numérique et une réponse courte) : fait.

- 0.14.0 « Le cerveau en régions » (11 questions : schéma des lobes, 86 milliards de neurones, 20 % de l'énergie,
  Broca, Gage, H. M., cerveau gauche et droit, cerveaux divisés, taxis de Londres, cervelet) et « Les glandes,
  le stress et la puberté » (10 questions : schéma des glandes, hypophyse, iode, adrénaline, stress aigu,
  hormone de croissance, leptine, ocytocine, puberté) dans `communication`, sans reprendre l'axe du cortisol
  déjà traité dans le module SVT : fait.
- 0.15.0 « Voix, déglutition et lymphe » dans `organes` (12 questions : schéma de la gorge, fausse route et
  gestes de premiers secours, péristaltisme, schéma des cordes vocales, hauteur de la voix, hélium, schéma du
  système lymphatique, lymphœdème, ganglions, rate, lymphatiques du cerveau) ; schémas du squelette (fémur) et
  de la dent (émail), ajoutés aux QCM existants : fait.

0.15.1 (7 décembre 2026) : question sur les conséquences d'un manque sévère d'iode, dans « Les glandes, le stress et la puberté ».

**État au 6 décembre 2026 (0.15.0)** : 14 catégories, 22 QCM, 260 questions, 48 images (dont 6 molécules),
une fiche par catégorie. 21 QCM sont de niveau « bases », 1 d'« approfondissement », aucun d'« expert ».

**Reste à faire**, par ordre de priorité proposé :

1. *Publication et vérification.*
   - Publier l'application avec `withIntrinsicSize` (figures sans taille) ; d'ici là, garder `width` et
     `height` dans tous les SVG (rappel dans docs/modules.md).
   - Vérifier les schémas dans l'application en thème sombre et sur téléphone (≈ 330 px de large) : les
     figures larges (réflexe, hypnogramme, filières, espérance de vie) ont des textes de 13 à 15 px réduits
     de moitié ; agrandir les textes ou simplifier si besoin.
2. *Thèmes absents* (un QCM chacun, avec un ou deux schémas) :
   - **Le cancer** : cellules qui échappent aux contrôles, mutations, facteurs de risque (tabac, UV, alcool),
     dépistage, traitements (chirurgie, chimiothérapie, immunothérapie) ; sans conseil médical individuel.
   - ~~Les glandes et le stress~~ et ~~le cerveau en régions~~ : faits en 0.14.0.
   - **Médicaments** : du principe actif à la cible, dose et effet, placebo et essais en double aveugle,
     résistance aux antibiotiques, foie et élimination ; aucune posologie.
   - ~~Voix, déglutition, lymphe~~ : fait en 0.15.0.
   - Puberté et contraception : au programme de SVT (collège et lycée) ; à traiter seulement si l'auteur le
     souhaite, sur des sources officielles (Santé publique France), sans conseil individuel.
3. *Approfondissement* : un deuxième niveau pour les catégories qui n'ont qu'un QCM de « bases »
   (cellule, gènes, énergie, immunité, sang, sommeil, équilibres ; communication en a désormais trois) : 8 QCM d'une douzaine de
   questions, plus proches du programme de SVT de terminale et de première année de licence (mécanismes,
   expériences historiques, lecture de graphiques et de documents).
4. *Schémas* : squelette, dent, système lymphatique, lobes, glandes et appareil urinaire faits. Restent
   possibles : mains et pieds (petits os), oreille interne détaillée, coupe de la moelle épinière.
5. *Recoupements à surveiller* : Culture générale (corps humain : os, dents, foie) et SVT (réflexe, muscle,
   stress, génétique) traitent des sujets voisins ; garder des angles différents, ou renvoyer d'un module à
   l'autre dans les fiches.
6. *Entretien* :
   - Revue annuelle des chiffres en janvier (bilan démographique de l'Insee pour l'espérance de vie ;
     recommandations EFSA, AASM, EFS) ; dater les chiffres dans les explications.
   - Relire les textes alternatifs des 41 images (qu'ils décrivent sans donner la réponse).
   - Version anglaise éventuelle (le module est en français seulement).

**Demande.** Un module de biologie humaine fondé sur des curiosités, à partir d'une liste de thèmes : la
cellule, procaryotes et eucaryotes, ribosome, mitochondrie et ATP, endocytose et exocytose, ADN et ARN
(transcription, régulation), pluricellularité et cellules souches, neurones, canaux et allostérie,
enzymes, constitution des molécules, métabolisme (glycolyse, respiration cellulaire), organes (cœur,
respiration et plèvre, reins et système rénine-angiotensine, digestion, reproduction), vitamines et
acides aminés essentiels, microbiote, perturbateurs endocriniens.

**Verdict.** Il y a largement matière, à condition de partir de curiosités et non d'un cours. L'existant
ne fait pas doublon : SVT (programme de terminale : réflexes, muscle, stress, génétique) et Culture
générale (corps humain : os, dents, foie ; le vivant étonnant : blob, épigénétique) couvrent d'autres
angles. Le périmètre proposé est en partie de niveau universitaire : chaque question part d'un fait
frappant, et l'explication donne le mécanisme.

**Module proposé** (section sciences, niveau « culture générale », 6 à 8 QCM de 12 questions) :
1. **La cellule, une usine** : 30 000 milliards de cellules ; procaryote et eucaryote ; ribosomes ;
   mitochondries, anciennes bactéries ; endocytose et exocytose ; durée de vie des cellules
   (globule rouge, intestin, neurone).
2. **De l'ADN à la protéine** : 2 m d'ADN par cellule ; A, C, G, T et U ; transcription et traduction ;
   code génétique ; environ 20 000 gènes et des milliers de types de régulation ; lien avec le QCM
   d'épigénétique.
3. **Énergie et métabolisme** : on recycle chaque jour à peu près son poids en ATP ; glycolyse et
   respiration ; enzymes qui accélèrent les réactions d'un facteur gigantesque ; les éléments du vivant
   (C, H, O, N, P, S) : de la graisse, pauvre en oxygène, au sucre, à la protéine (azote) et à l'ADN
   (phosphore).
4. **Communiquer : neurones, hormones, signaux** : vitesse de l'influx ; synapses ; canaux ouverts
   par un ligand ; protéines allostériques (l'hémoglobine et son effet coopératif) ; hormones ;
   perturbateurs endocriniens (définition de l'OMS, exemples réglementés, part d'incertitude).
5. **Organes en action** : le cœur et ses 100 000 battements par jour ; la plèvre, film liquide qui
   colle le poumon à la paroi (pneumothorax) ; le rein qui filtre environ 180 litres par jour ; le
   système rénine-angiotensine-aldostérone et la tension artérielle ; le tube digestif et ses
   surfaces d'échange.
6. **Se nourrir** : les neuf acides aminés essentiels et leurs sources (complémentarité céréales et
   légumineuses) ; rôle des vitamines ; vitamine D synthétisée par la peau puis activée par le foie et
   le rein ; vitamine B12 et alimentation végétalienne.
7. **Le microbiote, un écosystème** : environ autant de bactéries que de cellules humaines (estimation de
   2016, qui corrige le « dix fois plus » souvent cité) ; rôles dans la digestion et l'immunité ;
   antibiotiques ; ce qu'on sait et ce qu'on ignore.
8. **Naître et se développer** (optionnel) : de l'œuf aux 200 types de cellules ; cellules souches ;
   reproduction ; pluricellularité.

**Points d'attention.**
- Vérifier chaque chiffre sur des sources de référence (manuels universitaires, Inserm, OMS, revues) ;
  plusieurs chiffres populaires sont faux (le rapport de 10 bactéries pour 1 cellule humaine).
- Quelques simplifications de la liste sont à nuancer : la vitamine D est activée par deux
  hydroxylations (foie puis rein) ; le zinc et le magnésium interviennent dans son action, sans en être
  les activateurs directs. Précision de l'auteur, retenue : le magnésium est le cofacteur de la 25-hydroxylase (foie : D3 → calcidiol) et de la 1-alpha-hydroxylase (rein : calcidiol → calcitriol). La suite « hydrocarbure → graisse → sucre → protéine → ADN » est une bonne
  image de l'enrichissement en O, N et P, pas une voie de synthèse.
- Pas de conseil médical ni de dosage : on explique le fonctionnement, on renvoie au médecin pour la santé.
- Schémas utiles (cellule, synapse, néphron) : l'application accepte les images.

## « Futurs plausibles » : science-fiction réaliste et prospective (étude, 6 décembre 2026)

**Faisabilité : oui, dans Culture générale**, sous une nouvelle catégorie `futurs` (« Futurs plausibles :
labos, utopies, dystopies »), quitte à en faire un module à part si elle dépasse quatre ou cinq QCM. Le
sujet se prête au QCM à une condition : chaque bonne réponse repose sur un fait vérifiable (un résultat
publié, un programme public, une loi physique) ou sur une contrainte posée dans l'énoncé. L'imagination
passe par les mises en situation, les leurres et les pistes d'écriture des fiches, jamais par une
« bonne réponse » qui ne serait qu'une opinion sur l'avenir.

**Objectifs** (demande de l'auteur) : donner envie de faire de la recherche ; réfléchir à l'évolution de la
société ; stimuler l'imagination (jeu de rôle, roman, vidéo, 3D) ; apprendre à faire de la veille.

**Matière vérifiée** (à revérifier à l'écriture, le domaine bouge vite) :
- Optogénétique : prix Nobel de médecine 2026 (Deisseroth, Hegemann, Nagel) ; essais de restauration
  partielle de la vue (Sahel et Roska, 2021 puis NEJM 2026 ; Nanoscope MCO-010 en demande d'autorisation).
- DARPA : programme GO (écrire de l'ADN ou de l'ARN dans une cellule vivante avec la lumière, sans modèle) ;
  O-Circuit (calcul avec des organoïdes de neurones vivants, début prévu fin 2026).
- Neuromorphique : Hala Point d'Intel, 1,15 milliard de neurones artificiels pour 2,6 kW (un cerveau
  humain : environ 86 milliards de neurones pour une vingtaine de watts).
- Organes : un rein de porc modifié a fonctionné 271 jours chez un patient (2025), qui a ensuite reçu un
  rein humain ; organoïdes ; chimères homme-animal au stade embryonnaire.
- Vie miroir : en 2024, 38 chercheurs, dont certains y travaillaient, demandent de ne pas créer de bactéries
  miroirs ; un précédent rare d'autolimitation, à rapprocher d'Asilomar (1975).
- Fusion : NIF, ignition en 2022, record de 8,6 MJ pour 2,08 MJ de laser en 2025 (gain de cible 4,1, mais
  loin du gain « à la prise ») ; ITER en retard.
- Supraconducteurs : records des hydrures au-delà de 100 GPa ; LK-99 (2023) réfuté ; aucun supraconducteur
  à température et pression ambiantes confirmé.
- Prospective française : la Red Team Défense (2019-2023), auteurs de SF et scientifiques mandatés par le
  ministère des Armées, scénarios publics à horizon 2030-2060 (« Ces guerres qui nous attendent »).

**Leurres « qui ont l'air possibles »** (et pourquoi ils ne le sont pas, ou pas ainsi) : voyage dans le
passé ; communication plus rapide que la lumière par intrication (théorème de non-communication) ; centrale
à « rayonnement galactique » (le flux des rayons cosmiques est infime) ; antimatière comme source d'énergie
(c'est un stockage, très coûteux à remplir) ; mouvement perpétuel ; téléportation de matière (on téléporte
un état quantique, pas un objet) ; pilotage en direct d'un robot sur Mars (3 à 22 minutes de délai).

**Proposition : cinq QCM d'une douzaine de questions**
1. **Laboratoires du futur** : réel, en cours ou fiction ? Optogénétique, GO, organoïdes calculants,
   neuromorphique, xénogreffes, organes bio-imprimés, chimères, vie miroir.
2. **Énergie et matière** : fusion (gain de cible et gain réel), supraconducteurs, solaire spatial,
   hélium 3 lunaire, stockage ; la concurrence énergétique comme moteur d'intrigue.
3. **Possible, improbable, impossible** : les lois qui bornent la fiction (vitesse de la lumière,
   thermodynamique, Landauer, résistance des matériaux pour l'ascenseur spatial, syndrome de Kessler).
4. **Sociétés de demain** : dilemme de Collingridge, moratoires, neurodroits (Chili), monnaies et
   gouvernance climatiques imaginées en fiction, preuve de réalité face aux deepfakes, inégalités de
   longévité ; utopies et dystopies comme outils de pensée.
5. **Atelier d'intrigues** (jeu de rôle) : une situation en 2040-2060 et ses contraintes ; la bonne réponse
   est le rebondissement cohérent avec les contraintes, les leurres les violent (énergie, délai, biologie).

**Forme des questions**
- Explication en deux temps : le fait, puis une ouverture courte (« et si… »), dans la limite de 450 signes.
- Fiche de chaque catégorie : sources pour la veille (DARPA, Nobel, revues, Red Team), et une dizaine de
  pistes d'écriture ou de jeu de rôle, une par thème.
- Œuvres de hard SF citées sans en reproduire le texte : ce qu'elles ont anticipé, ce qu'elles ont inventé
  (Seul sur Mars, Projet Dernière Chance, The Expanse, Blindsight, Le Ministère du futur, Mars la rouge).
- Militaire : programmes publics et enjeux (dissuasion, espace, essaims), sans détail opérationnel.
- Revue annuelle des chiffres (comme Pépites), chaque question datée par son explication (« en 2026 »).

**Avancement**
- 3.3.0 de Culture générale : catégorie `futurs`, QCM « Possible, improbable, impossible » (14 questions,
  leurres tirés d'œuvres peu réalistes : dinosaures clonés, cerveau à 10 %, humains-piles, son dans
  l'espace, radio par intrication, zoom infini) et fiche avec pistes d'écriture : fait.
- 3.4.0 : « Raccourcis cosmiques » (essaim de Dyson, espace courbe, trou de ver, moteur de distorsion et
  masse négative, effet Casimir, expansion, univers parallèles, forme de l'univers, anneau tordu) : fait.
  3.5.1 : l'image de l'anneau, de licence inconnue, est remplacée par un rendu original (anneau de section
  carrée tordu d'un quart de tour, calculé et dessiné pour Abbon, gris sur fond transparent).
  3.5.2 : image définitive fournie par l'auteur, libre de droits (anneau seul, détouré sur fond transparent,
  contour gris pour rester visible en thème clair comme en thème sombre).
- 3.6.0 : « Laboratoires du futur » (optogénétique, vue rendue, ADN écrit par la lumière, organoïdes
  calculants, neuromorphique, rein de porc, organes imprimés, chimères, cellule minimale, xénobots,
  tardigrades, désextinction, vie miroir) : fait. Coût du laser exprimé en rapport de prix et en euros
  (un missile coûte 10 à 100 fois un drone d'attaque, davantage contre un petit drone), sans livres sterling.
- 3.7.0 : « Homme augmenté et cyborgs » (transhumanisme, implant cochléaire, stimulation profonde, pont
  numérique, parole décodée, Neuralink, BrainNet, Harbisson, numériser un cerveau, bébés CRISPR, neurodroits,
  corps non marchand, responsabilité des robots, implants piratables) : fait. Prochain QCM : le sixième, qui
  déclenche le passage en module à part.
- 3.8.0 : « Effondrements et résilience » (Chicxulub, DART, Tambora, Toba, tempêtes solaires, supernova,
  Tainter, âge du bronze, île de Pâques, Suez, panne ibérique, semences du Svalbard, résilience) : fait.
  Le QCM « Cyberpunk » n'a pas pu être écrit dans cette session ; à reprendre plus tard.
- **Module `futurs` 0.1.0** (Futurs plausibles, org.abbon.futurs) : les six QCM quittent Culture générale
  (4.0.0) et sont regroupés en quatre catégories (limites, vivant, espace, sociétés) ; trois QCM nouveaux :
  « Énergie et matière », « Humanité spatiale », « Vie ailleurs ». 9 QCM. Sur le site, le module est rangé
  dans fr/culture-generale.
- 0.2.0 : « Intelligences artificielles » (Turing, Dartmouth, AlphaGo, Nobel 2024, modèles de langage,
  hallucinations, ELIZA, conscience, Asimov, trombone de Bostrom, droit d'auteur, électricité, IA
  chercheuse) : fait.
- 0.3.0 : « Atelier d'intrigues » (scénarios à contraintes réelles, cône des futurs, utopie et dystopie,
  loi de Clarke, fusil de Tchekhov), nouvelle catégorie `atelier` avec exercices : fait. Le plan initial
  est achevé (11 QCM). Suite possible : revue annuelle des chiffres, schémas (cône des futurs).
- 0.4.0 : « Cyberpunk : données, villes et pouvoir » (15 questions, catégorie `societes`) : mots du genre
  (cyberespace, cyberpunk, métavers), « high tech, low life », citadelle de Kowloon, notation sociale et
  reconnaissance faciale en temps réel (règlement européen sur l'IA, art. 5), Clearview AI (CNIL, 2022), RGPD,
  scandale des allocations aux Pays-Bas (2021), Aadhaar, Próspera, contrats à terme sur l'eau (CME, 2020),
  fédivers, droit à la déconnexion ; fiche avec tableau et pistes d'écriture. Faits vérifiés le 6 décembre 2026 ;
  sujets politiques présentés avec arguments des partisans et des critiques. Le plan du module est achevé (12 QCM).
  Suite possible : revue annuelle des chiffres (juin ou décembre 2027 : arbitrage Próspera, application du
  règlement sur l'IA), schéma du cône des futurs, niveau « approfondissement ».
- 0.4.1 : « Laboratoires du futur » gagne une question à choix multiple sur Santiago Ramón y Cajal (conférence
  Croonian de 1894 : l'apprentissage modifie les connexions entre neurones, idée de plasticité cérébrale) ;
  leurres : souvenirs implantés à distance, télékinésie, télépathie, microbe ciblant un ADN. Six réponses, à la
  demande de l'auteur (avertissement de `module:check` accepté).
- 3.5.0 : « Guerres de demain » (armes à énergie dirigée : lasers DragonFire, Iron Beam, HELMA-P, micro-ondes,
  limites, lasers aveuglants interdits, syndrome de La Havane ; essaims, armes autonomes, guerre cognitive,
  armes biologiques et convention de 1972, Red Team Défense) : fait, sans détail technique ni opérationnel.

**Pistes complémentaires de l'auteur (6 décembre 2026)**, réparties en deux QCM de plus :
- **Homme augmenté, cyborgs** (transhumanisme, cyberpunk) : interfaces cerveau-machine (lecture de la
  parole, BrainNet 2019 : trois personnes jouent à un Tetris simplifié par EEG et stimulation magnétique),
  vision infrarouge (lentilles, 2025), Neil Harbisson et son antenne, animaux télécommandés (cafards
  solaires du RIKEN, 2022), cerveau « numérisé » (connectome complet de la drosophile, 139 255 neurones,
  2024 : on est loin des 86 milliards humains), chimères homme-animal, limites du génie génétique
  (bébés CRISPR de He Jiankui, 2018 ; convention d'Oviedo).
- **Guerres de demain** : essaims de drones, robots armés et systèmes d'armes létaux autonomes
  (résolution de l'ONU 80/57, décembre 2025 : 164 pour, 6 contre, 7 abstentions), guerre cognitive
  (concept de l'OTAN), bioterrorisme vu par l'histoire et le droit (convention de 1972 sur les armes
  biologiques, lettres à l'anthrax de 2001), Red Team Défense. Aucun détail opérationnel ni technique.
- **Droit des cyborgs et des robots** (dans « Sociétés de demain ») : qui répond d'un robot, l'employeur,
  le fabricant, le programmeur ? La « personnalité électronique » proposée en 2017 au Parlement européen et
  abandonnée ; neurodroits ; un implant fait-il partie du corps (protection, saisie, piratage) ?

**Ordre suggéré** : Laboratoires du futur, Homme augmenté, puis Énergie, Guerres de demain, Sociétés de
demain et l'Atelier d'intrigues. À sept QCM, la catégorie pourra devenir un module à part.

### Vers un module « Futurs plausibles » (étude du 6 décembre 2026)

**Décision proposée** : à partir de six QCM, la catégorie `futurs` quitte Culture générale pour un module
à part (`futurs`), comme volcans et animaux sont passés au module Nature en 3.0.0. Trois QCM sont faits
(Possible, improbable, impossible ; Raccourcis cosmiques ; Guerres de demain).

**Analyse des deux listes de l'auteur.** Ce sont des scénarios, pas des faits : beaucoup décrivent des
tendances déjà mesurables (surveillance, plateformes, données), d'autres des avenirs souhaités ou redoutés.
Règle retenue : une question ne porte que sur ce qui est vérifiable (une loi, une expérience, un projet
réel, une œuvre, un ordre de grandeur) ; le scénario va dans l'explication (« et si… »), la fiche et
l'atelier d'intrigues. Pour les sujets politiques (mégacorporations, villes privées, surveillance), on
présente les arguments des partisans et des critiques sans trancher.

**Cyberpunk** (liste 1, 31 thèmes regroupés) : le genre (« high tech, low life ») sert de loupe sur des
tendances réelles. Ancrages vérifiés :
- Notation sociale : interdite dans l'Union européenne depuis le 2 février 2025 (AI Act, article 5).
- Ville privée : Próspera (Roatán, Honduras), zone à statut spécial gérée par une entreprise, avec ses
  propres règles civiles ; loi des ZEDE déclarée inconstitutionnelle par la Cour suprême en 2024, litige
  en cours. Bon exemple de débat : innovation ou atteinte à la souveraineté ?
- Économie de la donnée, plateformes, gouvernance algorithmique, identité numérique : RGPD, courtiers en
  données, accès au crédit ou à l'emploi par algorithme.
- Résistance et réappropriation : réseaux décentralisés (fédivers), logiciel libre, fablabs (lien avec
  les modules Pépites et FabLab), déconnexion volontaire.
- Hybridation, marchandisation du corps, transhumanisme, mémoire externalisée : vers le QCM « Homme augmenté ».
- Mégalopoles, ségrégation climatique, privatisation de l'eau ou de l'air : vers « Effondrements et résilience ».

**Autres idées SF** (liste 2) : humanité spatiale, vivant modifié, IA chercheuse, civilisation
interstellaire, fragilité des sociétés complexes, prolongation de la vie, vie extraterrestre, catastrophes
qui ramènent à un « âge sombre ». Ancrages vérifiés :
- Artemis II (avril 2026) : premier équipage autour de la Lune depuis 1972, record de distance pour des humains.
- Ressources spatiales : traité de l'espace (1967) contre l'appropriation nationale ; lois américaine (2015)
  et luxembourgeoise (2017) sur l'exploitation des ressources ; accords Artemis.
- Désextinction : les « loups terribles » de Colossal (2025), des loups gris modifiés sur une vingtaine de
  gènes ; la plupart des scientifiques refusent d'y voir une vraie désextinction. Bon exercice critique.
- Biosignatures : K2-18 b et le sulfure de diméthyle (2025), signal contesté par des analyses indépendantes.
- Vaisseaux générationnels : Aurora (Kim Stanley Robinson, 2015), Seveneves (Neal Stephenson, 2015),
  Calypso (Oliver K. Langmead, 2024, roman en vers) ; hibernation : recherches sur la torpeur.
- Catastrophes : impact de Chicxulub, astéroïdes et mission DART (2022), éruptions géantes, tempête
  solaire de 1859 (Carrington), hiver nucléaire, supernova proche ; fragilité des réseaux et des chaînes
  d'approvisionnement ; « de la croissance à la résilience ».

**Plan du module (une douzaine de QCM)**
1. Possible, improbable, impossible (fait).
2. Raccourcis cosmiques (fait).
3. Guerres de demain (fait).
4. Laboratoires du futur (fait).
5. Homme augmenté et cyborgs (fait).
6. Cyberpunk : données, villes et pouvoir (fait, 0.4.0).
7. Intelligences artificielles (fait).
8. Humanité spatiale (fait).
9. Vie ailleurs (fait).
10. Effondrements et résilience (fait).
11. Énergie et matière (fait).
12. Atelier d'intrigues (fait).

## Boucherie (rubrique cuisine)

### 0.1.0 (6 décembre 2026)

- Nouveau module `boucherie`, niveau loisir : le bœuf.
- « Les morceaux du bœuf : où sont-ils ? » : 14 questions sur un schéma de découpe original (17 zones lettrées, dont onglet, araignée et filet en pointillés), quartiers avant et arrière, morceaux du boucher.
- « Quel morceau pour quelle cuisson ? » : 11 questions (pot-au-feu, bourguignon, collagène et gélatine, rôti, tartare, étiquette « à griller, à rôtir, à mijoter » et étoiles, chateaubriand, trancher une bavette).
- Chaque zone du schéma porte un identifiant `z-…`, pour une future question où l'on clique sur l'image.

### 0.2.0 (6 décembre 2026)

- Nouveau schéma, retracé d'après une image générée par IA sur les consignes de l'auteur : 27 zones numérotées, tête à droite, découpe française (filet, onglet, hampe, aiguillette baronne ; gîte à la noix, rond et plat de tranche, araignée).
- Questions de placement et fiche adaptées à la nouvelle numérotation.

### 0.2.1 (6 décembre 2026)

- Zones redécoupées et nommées par l'auteur : 28 zones (macreuse à bifteck ajoutée devant l'épaule, jumeaux à bifteck et à pot-au-feu, filet, onglet, hampe et aiguillette baronne, gîte à la noix, rond et plat de tranche). L'araignée reste un petit ovale en pointillés, placé à l'estime.

### 0.2.2 (6 décembre 2026)

- Corrections de l'auteur : l'araignée devient la bande 24 de la cuisse, plat de tranche, rond de tranche et mouvant forment la zone 25 ; les pattes avant ne sont plus une zone. 26 zones en tout.
- Les traits tracés à la main sont régularisés (courbes lissées).

### 0.3.0 (7 décembre 2026)

- Le porc : schéma de découpe à 14 zones (tête, oreille, bajoue, échine, carré, longe, croupe, queue, jambon, poitrine, côtelettes et travers, épaule, jarret, pied), d'après une image générée par IA sur les consignes de l'auteur, inspirée de jeretiens.net. Lignes de découpe redessinées ; la zone « 12 » en double de l'image d'origine, au milieu du flanc, est rattachée à la poitrine (10).
- 14 questions (9 sur le schéma, choucroute, rillettes, jambon cuit et sec, « tout est bon dans le cochon ») et une fiche.

### 0.3.1 (7 décembre 2026)

- Porc : question sur le filet mignon (psoas, sous la colonne vertébrale), distinct de la longe ; fiche corrigée.
- 0.3.2 : retrait du rapprochement avec le filet de bœuf, jugé source de confusion.

### Reste à faire

- Faire valider par l'auteur le schéma du porc (zone 12 en double, limites de la poitrine et des côtelettes).
- Image cliquable dans l'application : relier chaque réponse d'une question `single` à une zone du SVG (les anciennes versions gardent les lettres).
- Fait : légende des 26 zones validée par l'auteur (6 décembre 2026). Reste : relecture des usages (questions de cuisson) ; noms régionaux.
- Publier `Abbon-boucherie-0.2.2.qcm` dans `questionnaires/fr/cuisine/` (le catalogue ne montrait encore que `transformation` le 6 décembre au soir).
- Autres animaux : veau, agneau, porc, volaille.

## Latin (rubrique langues)

### 0.1.0 (7 décembre 2026)

- Nouveau module `latin`, niveau initiation, pour francophones sans prérequis ; but : donner envie d'aller plus loin.
- « Le latin est partout : premiers pas » (15 questions) : mots latins du français (lavabo, omnibus, alibi, veto, agenda), langues romanes, Virgile, Juvénal, Horace, César, cursus honorum, thermes, calendes et ides, tria nomina, SPQR, première déclinaison, impératif futur (memento mori).
- « Les six cas, expliqués par le français » (12 questions) : rôle de chaque cas avec les questions du français (qui, quoi, de qui, à qui, avec quoi), rosa et dominus, ordre des mots libre, traces dans les pronoms français.
- « Locutions latines » (12 questions) : veni vidi vici, alea jacta est, a priori, in extremis, sine qua non, statu quo, mea culpa, P.-S., N.B., etc., errare humanum est, in vino veritas, dura lex sed lex.

### 0.2.0 (7 décembre 2026)

- « Conjuguer : sum, amo et les impératifs » (12 questions) : terminaisons personnelles, sum, amo, quatre conjugaisons, futur en -bo, parfait, impératif présent (ave, vade retro) et futur (esto, memento).
- « Les mots latins en famille » (12 questions) : aqua, manus, pes, cor, frater, lux, nox, terra et mare, liber ; le génitif qui révèle le radical ; doublets.
- « Vivre à Rome » (12 questions) : insula et domus, école, cena et garum, légion, dieux et jours de la semaine, mois, Colisée, clients, toge.

### 0.3.0 (7 décembre 2026)

- « Dominus et templum : la deuxième déclinaison et le neutre » (10 questions) : pluriel de dominus, ambiguïté de domini, templum et la règle du neutre, perte du neutre en français (temple masculin ; feuille, arme, joie, la voile venues de pluriels neutres ; traces : ce, cela, « je le sais »).

### 0.4.0 (7 décembre 2026)

- « Cartes de révision » (12 cartes recto-verso) : les six cas, rosa, dominus, templum, terminaisons, sum, amo, futur, parfait, impératifs, quatre conjugaisons, devenir du neutre.

### 0.5.0 (7 décembre 2026)

- « Premiers textes : traduire des phrases d'auteurs » (12 questions, niveau approfondissement) : méthode (verbe, sujet, cas), *Agnum lupus videt*, César, Phèdre, Cicéron (*Quousque tandem*), Virgile, Catulle, Horace (*Nunc est bibendum* et l'adjectif verbal), Sénèque, Ovide, Vulgate.

### 0.6.0 (7 décembre 2026)

- « Quatrième et cinquième déclinaisons » (12 questions, approfondissement), demande de l'auteur : exercitus, us et cornu, us (neutre), manus et domus féminins, res, rei, dies, fides, species ; traces en français (statu quo, manu militari, rien, république, carpe diem, sine die, bona fide, espèce et épice).

### 0.7.0 (7 décembre 2026)

- « La troisième déclinaison : consul et fulgur » (12 questions, approfondissement) : consul (masculin) et fulgur (neutre), radical du génitif (corpus, iter, homo), on et homme, habeas corpus, vox populi, datif et ablatif, lex, rex, pax, génitifs pluriels en -ium. Les cinq déclinaisons ont désormais leur QCM.

### 0.8.0 (7 décembre 2026)

- « Entraînement : reconnaître et écrire les formes des cinq déclinaisons » (11 questions, dont 4 réponses à saisir).
- « Perfectionnement : les notions essentielles de la phrase latine » (11 questions), nouvelle catégorie « syntaxe » : accord de l'adjectif (bonus, fortis), prépositions et cas, pronoms, comparatif et superlatif, passif et complément d'agent, proposition infinitive, ablatif absolu, questions (-ne, nonne, num), *non scholae sed vitae*.

### 0.9.0 (7 décembre 2026)

- « Les autres temps et le passif » (14 questions, approfondissement), demande de l'auteur : imparfait en -ba- (et « il aimait »), eram, infectum et perfectum, plus-que-parfait, futur antérieur, passif présent, imparfait, futur et parfait (alea iacta est, ite missa est), tempora mutantur, déponents, infinitif passif.
- Suite possible : le subjonctif (*sit*, *vivat*, *requiescat in pace*), les participes, l'adjectif verbal.

### 0.10.0 (7 décembre 2026)

- « Les pronoms-adjectifs : hic, iste, ille, is (et idem) » (15 questions, approfondissement), d'après les notes de l'auteur : double nature pronom ou adjectif, génitif en -ius et datif en -i, nuances de proximité, is pronom de rappel et annonce d'une relative, se ou eum (y compris dans la proposition infinitive), idem et ses héritiers (idem, identique, ibidem) ; héritages français (le, la, il, leur, oui, oc, celui) ; cui prodest.
- Suite possible : le relatif *qui, quae, quod*, *ipse*, les pronoms personnels complets.

### Reste à faire

- Éviter les doublons avec le module etymologie (salaire, calcul, copain, sincère, toponymes latins).
- Grec ancien : module séparé `grec-ancien` (rubrique langues), commencé le 7 décembre 2026.

## Grec ancien (rubrique langues)

### 0.1.0 (7 décembre 2026)

- Nouveau module `grec-ancien`, niveau initiation, frère du module latin (module séparé : autre alphabet, progression propre, choix de la langue sur le site).
- « Lire l'alphabet grec » (12 questions) : π, Σ, Δ, Ω, les pièges (ρ, η, ν), les lettres doubles (θ, φ, χ, ψ), sigma final, iota, boustrophédon ; déchiffrer ΑΘΗΝΑ, ψυχή, φιλοσοφία.
- « Le grec caché dans le français » (12 questions) : démocratie, téléphone, hippopotame, dinosaure, -logie, -phobe, école, idiot, panique, musée, mots hybrides.
- « Cités, héros et sanctuaires » (15 questions), volet ludique demandé par l'auteur : Lycurgue et l'agogè, réponses laconiques, Thermopyles, Dracon, Solon, ostracisme, Delphes et la Pythie, *gnôthi seauton*, Olympie, Ulysse, Mentor, Socrate, théâtre et banquet.
- Évite les doublons : histoire de l'alphabet (culture-generale), Archimède et eurêka (sciences-histoire), marathon (culture-generale).

### 0.2.0 (7 décembre 2026)

- « Mythes et tragédies » (14 questions) : Antigone (le conflit entre la loi de Créon et le devoir moral d'enterrer son frère, demande de l'auteur ; les arguments des deux camps ; la fin ; Anouilh), Œdipe et le Sphinx, Prométhée, Pandore, Achille, Danaïdes, Tantale, Ariane et Égée, Icare, écuries d'Augias, Narcisse et Écho.

### 0.3.0 (7 décembre 2026)

- « Les dieux de l'Olympe et la guerre de Troie » (13 questions) : l'Olympe, Zeus, Athéna, Hermès, Héphaïstos, Dionysos et le théâtre, Hadès et l'obole, pomme de discorde, siège de dix ans, colère d'Achille, cheval de Troie, Cassandre.
- « Cartes de l'alphabet grec » (10 cartes recto-verso) : six groupes de lettres et quatre mots à lire (ΚΟΣΜΟΣ, ΔΗΜΟΚΡΑΤΙΑ, θέατρον, Ὅμηρος).

### 0.4.0 (7 décembre 2026)

- « Paroles grecques célèbres et mots de philosophes » (12 questions) : panta rhei, kalos kagathos, l'hirondelle d'Aristote, Hippocrate, kairos, catharsis, hubris et némésis, « Thalatta ! », stoïque, cynique, académie, philippique, prénoms grecs. Évite ce que traite déjà le module philosophie (animal politique, Protagoras, ataraxie).
- « Premiers pas en grammaire grecque » (10 questions) : article, cinq cas, λόγος comparé à dominus, λύω, εἰμί, esprits, point d'interrogation, duel, neutre pluriel et verbe au singulier.

### Reste à faire

- Fait en 0.5.0 : « Encore des dieux et des héros » (12 questions) : Orphée, Daphné, Artémis, Éros, Héra et Argos, Perséphone, Atlas, Persée, Sisyphe, Midas, Cronos.
- Fait en 0.6.0 : « Premières phrases grecques » (12 questions, approfondissement) : ἡ χώρα, τὸ δῶρον, article décliné, augment et aoriste ; Jean, Hippocrate, Homère, χαλεπὰ τὰ καλά, μέν… δέ, χαῖρε, Socrate.
- Fait en 0.7.0 : « La troisième déclinaison grecque » (12 questions, approfondissement) : φύλαξ, σῶμα, neutres en -μα, -ματος (thème, thématique), radicaux cachés.
- Fait en 0.8.0 : « Entraînement : reconnaître les formes grâce à l'article » (10 questions) et « Perfectionnement : les notions essentielles de la phrase grecque » (10 questions : position de l'adjectif, prépositions, οὐ et μή, voix moyenne, aspect, infinitif, participe, impératif, τὸ καλόν).
- Suite : un court texte suivi (fable d'Ésope), les verbes contractes.
- Vérifier l'affichage des caractères grecs (accents, esprits) sur téléphone et dans les anciennes versions de l'application.

## Petits élevages (rubrique jardin)

### 0.5.0 (7 décembre 2026)

- Abeilles : question illustrée sur la nasse à frelons asiatiques posée sur la ruche (cône inversé et cheminée de 9 à 10 cm, grillage à mailles de 6 à 6,3 mm au plus, toit en grille à reine, hausse à lécher), d'après le document de l'ADAIF fourni par l'auteur ; image libre de droits fournie par l'auteur. Fiche complétée.

### 0.5.1 (7 décembre 2026)

- Nasse corrigée d'après l'auteur : la grille à reine sert de toit (laisse passer la lumière et les abeilles, retient les frelons ; tenue par un poids, amovible pour vider le piège) ; rien en bas, le cône est ouvert sur la hausse.

### Reste à faire

- Le QCM « La vie de la ruche » compte 16 questions : le scinder en deux (la colonie ; ennemis et récolte) en ajoutant quelques questions (piégeage de printemps des fondatrices, harpes électriques, muselières d'entrée).
