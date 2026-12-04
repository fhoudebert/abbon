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

**Points ouverts.** Liste des projets des rubriques 2 à 5 à établir avec l'auteur ; seuil de « méconnu »
(par exemple moins de quelques milliers d'étoiles ou moins de deux ans) ; niveau du module (culture
numérique plutôt qu'expert).
