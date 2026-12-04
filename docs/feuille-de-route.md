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

## « Pépites open source » (à l'étude)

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
SolidCraft, Kimo (première liste) ; FigCraft appartient à la suite ArtCraft.

**Émergents ou références ?** Une bonne part du radar est déjà très connue dans sa niche ou au-delà :
Audacity, Moodle, Home Assistant, JupyterLab, FreeCAD, Kdenlive, darktable, Anki, Syncthing, Rclone,
PDF.js, OpenLayers, draw.io, Mermaid, Excalidraw, ONLYOFFICE, Joplin, Logseq. Proposition : deux niveaux.
- **« Les incontournables »** (bases) : ces logiciels confirmés, pour qui découvre le libre.
- **« Les pépites »** (approfondissement) : les projets récents ou peu visibles (Marimo, Docling, Typst,
  Dolt, DuckDB, PocketBase, Protomaps et PMTiles, Karakeep, Beszel, ntfy, Headscale, Strudel, Upscayl,
  build123d, Bonsai, SpatialLM, et la liste architecture).

**Rubriques révisées**, en regroupant les deux listes et la liste architecture :
1. IA locale, agents et automatisation (Open WebUI, AnythingLLM, Letta, OpenHands, Aider, MCP…).
2. Connaissance, notes et documents (AFFiNE, SiYuan, TriliumNext, Karakeep, Paperless-ngx, Docling…).
3. Bureautique, diagrammes et publication (Typst, Quarto, Slidev, D2, tldraw, Penpot, ArtCraft…).
4. Développement et données (PocketBase, Dolt, DuckDB, Polars, Bruno, Kestra, Windmill…).
5. Cartographie et territoires (MapLibre, Protomaps, OpenDroneMap, QField, MapComplete…).
6. Architecture, 3D, CAO et BIM (liste architecture, COLMAP, Meshroom, Nerfstudio, CadQuery, Bonsai…).
7. Sciences et simulation (Marimo, napari, Fiji, PyVista, OpenFOAM, Project Chrono…).
8. Création : image, son, vidéo (darktable, Upscayl, Material Maker, Natron, Sonic Pi, Strudel…).
9. Auto-hébergement, système et réseau (Beszel, ntfy, Restic, Kopia, Headscale, NetBird…).
10. Éducation, maison et outils personnels (H5P, OpenBoard, Anki, ESPHome, Mealie, Grocy, Vikunja…).

**Une QCM « tendances »**, tirée de la première liste, porte les notions plutôt que les noms :
applications pilotables par IA (MCP, compétences) ; local-first (CRDT, Automerge, SQLite, Markdown) ;
jumeaux numériques (photogrammétrie, structure-from-motion, NeRF, gaussian splatting) ; logiciel
génératif ; bibliothèques numériques personnelles ; « Git pour les données » (Dolt) ; carnets réactifs ;
cartes en un seul fichier (PMTiles) ; open core et licences « source disponible ».

**Sources de veille** à citer dans la fiche : GitHub Trending, sujets `local-first` et `mcp-server`,
Awesome Selfhosted ; RepoRadar et HotRepo à vérifier.

**Méthode.** L'auteur n'a pas testé tous les projets : chaque question sera vérifiée sur le dépôt
(README, licence, dernière version) au moment de l'écriture, en commençant par la QCM « tendances » et
la rubrique architecture, déjà vérifiée.
