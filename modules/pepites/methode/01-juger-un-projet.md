---
id: methode-01
title: { fr: "Juger un projet libre" }
description: { fr: "Licences libres reconnues, permissives ou à réciprocité ; open core, fair-code, BSL et licences de modèles d'IA ; signes de vitalité ; forges et déménagements ; étoiles, binaires, extensions et serveurs MCP" }
level: approfondissement
tags: [logiciel libre, licences, méthode, "v:2026-12"]
---

## osi · single
Comment vérifier qu'un projet est vraiment « libre » ou « open source », au-delà de ce qu'en dit sa page d'accueil ?

- [x] Lire le fichier de licence du dépôt : licence reconnue (OSI ou FSF), sans clause ajoutée
- [ ] Vérifier que le logiciel est gratuit : tout logiciel téléchargeable sans payer est par définition libre
- [ ] Compter les étoiles sur GitHub : au-delà de mille, un projet est automatiquement considéré comme libre
- [ ] Regarder si le code est écrit en Rust ou en Python, langages réservés aux logiciels libres

> L'Open Source Initiative (OSI) et la Free Software Foundation tiennent les listes des licences approuvées : MIT, Apache 2.0, BSD, MPL, GPL, AGPL… Une licence « maison », même inspirée d'une licence connue, est à lire de près : Open WebUI a ainsi ajouté en 2025 une clause sur sa marque à une licence BSD.

## permissive-copyleft · single
Quelle est la différence entre une licence permissive (MIT, Apache 2.0) et une licence à réciprocité, dite copyleft (GPL, AGPL) ?

- [x] Le copyleft oblige à garder la même licence pour les versions modifiées ; la permissive non
- [ ] La licence permissive autorise la modification du code, alors que le copyleft interdit toute modification
- [ ] Le copyleft est réservé aux logiciels payants, la licence permissive aux logiciels gratuits
- [ ] Il n'y a aucune différence : ce sont deux noms de la même licence, en anglais et en français

> L'AGPL va plus loin : proposer un logiciel modifié à des utilisateurs à travers le réseau oblige aussi à leur fournir le code. Karakeep ou Ladybug l'ont choisie pour éviter qu'un service en ligne fermé ne profite de leur travail sans rien rendre. La MPL est un intermédiaire, fichier par fichier.

## open-core · single
Des projets comme Dify, Activepieces ou Stirling-PDF ont un « cœur » sous licence libre et des dossiers sous licence propriétaire. Comment s'appelle ce modèle ?

- [x] L'open core : base libre, fonctions avancées réservées à une offre payante
- [ ] Le copyleft : chaque utilisateur doit payer une part du code qu'il utilise
- [ ] Le domaine public : le code n'appartient à personne et chacun peut le revendre
- [ ] Le freeware : le logiciel est gratuit mais son code source n'existe pas

> C'est un modèle économique légitime, mais il faut savoir où passe la frontière : une fonction indispensable peut se trouver du côté payant, et l'éditeur peut déplacer la limite. On vérifie le contenu des dossiers marqués `ee` (édition entreprise) ou `proprietary`.

## source-disponible · multiple
Lesquelles de ces licences ne sont pas des licences libres, bien que le code soit lisible ?

- [x] La *Sustainable Use License* (n8n, NocoDB), dite « fair-code »
- [x] La *Business Source License* (SurrealDB), qui ne devient libre qu'après un délai
- [x] La licence communautaire de Llama 3.2, que porte le dépôt de SpatialLM
- [ ] La licence Apache 2.0, utilisée par Typst, Dolt et Kopia
- [ ] La licence MIT, utilisée par Docling, PocketBase et Bruno

> Ces licences « source disponible » restreignent l'usage commercial ou concurrent. Pour l'IA, on regarde la licence du code et celle des poids : le dépôt de SpatialLM, dont un modèle dérive de Llama, porte la licence de Meta et ses conditions d'usage. Les licences de la BSL deviennent libres après quelques années.

## vitalite · multiple
Quels signes indiquent qu'un projet est vivant ?

- [x] Des commits et des versions publiées régulièrement, récemment
- [x] Plusieurs contributeurs actifs, et pas une seule personne
- [x] Des tickets (issues) qui reçoivent des réponses
- [ ] Un très grand nombre d'étoiles sur GitHub
- [ ] Un site web soigné et des vidéos de présentation

> Les étoiles mesurent la curiosité d'un moment, pas la qualité ni la durée : on peut même en acheter. Un projet qui repose sur une seule personne a un « facteur bus » de 1. Maybe, application de finances très suivie, a cessé d'être maintenue en juillet 2025 : son dépôt reste en ligne, mais figé.

## demenagement · single
Le dépôt GitHub de Strudel n'a plus de commit depuis juin 2025, celui de PocketBase annonce qu'il a déménagé. Que faut-il en conclure ?

- [x] Pas forcément un abandon : le projet a pu migrer vers Codeberg ou sa propre forge
- [ ] Que les deux projets sont abandonnés et qu'il faut immédiatement cesser de les utiliser
- [ ] Que GitHub a supprimé leur code source, ce qui les rend désormais illégaux à télécharger
- [ ] Que leurs licences ont changé, et qu'ils sont devenus des logiciels propriétaires payants

> Codeberg, association allemande, héberge des forges Forgejo ; d'autres projets utilisent GitLab ou leur propre serveur. Une liste de veille qui pointe vers un dépôt figé donne une image fausse : on vérifie où se fait réellement le développement avant de juger un projet.

## binaires · single
Vous téléchargez le binaire d'un projet libre prometteur mais très récent. Quelle précaution prendre ?

- [x] Le prendre sur le dépôt officiel et vérifier sa somme de contrôle ou sa signature
- [ ] Le prendre sur le premier site de téléchargement trouvé, souvent plus rapide que le dépôt officiel
- [ ] Désactiver l'antivirus et le pare-feu, car ils bloquent souvent les logiciels libres récents
- [ ] L'exécuter en administrateur, pour être sûr qu'il ait tous les droits dont il a besoin

> Les sources ouvertes ne garantissent pas que le binaire distribué en soit issu. On vérifie aussi le nom exact de l'organisation : un dépôt imitant un projet connu (« typosquatting ») peut cacher un logiciel malveillant. Pour un premier essai, une machine virtuelle ou un conteneur limitent les risques.

## mcp-risque · single
De nombreux serveurs MCP récents permettent à une IA de piloter Blender, FreeCAD ou un tableur. Quel risque garder en tête ?

- [x] Il agit avec vos droits : lire des fichiers, lancer des commandes ; un document piégé peut détourner l'agent
- [ ] Un serveur MCP envoie automatiquement tous vos fichiers à Anthropic, à OpenAI et à Google, sans vous demander votre avis
- [ ] Un serveur MCP ne fonctionne que pendant les heures de bureau, et s'arrête la nuit et le week-end
- [ ] Un serveur MCP efface le logiciel piloté après chaque utilisation, qu'il faut alors réinstaller

> On vérifie l'auteur et le code, on donne le moins de droits possible et on valide les actions sensibles. L'« injection d'instructions » (un texte dans une page ou un fichier qui se fait passer pour un ordre) est une attaque propre aux agents d'IA. Craft Anything rappelle lui-même que sa « salle blanche » n'est pas un bac à sable.

## catalogue-appimage · single
Le catalogue AppImageHub recense près de 5 000 applications Linux, classées par catégorie mais sans note ni tri par activité. Comment y repérer des pépites ?

- [x] Filtrer par domaine (Science…), puis appliquer la grille : dépôt actif, licence, signature, apport
- [ ] Prendre les premières de la liste alphabétique, que le catalogue place en tête car meilleures
- [ ] Choisir celles qui ont le nom le plus court, signe d'un projet ancien, connu et donc fiable
- [ ] Installer les 5 000 applications d'un coup, puis garder celles qui démarrent sans erreur

> Une AppImage est un fichier unique qui contient l'application et ses dépendances : on la rend exécutable et on la lance, sur presque toute distribution. Le catalogue affiche pour chacune la licence et l'état de sa signature OpenPGP, souvent absente. Penzene, éditeur de chimie, y figure : une pépite se cache parfois parmi des milliers d'entrées.

## marque-fork · single
Un projet sous licence MIT protège son nom et ses logos par une marque. Que peut faire quelqu'un qui reprend le code ?

- [x] Publier sa version modifiée sous un autre nom, en retirant les logos d'origine
- [ ] Rien : une marque déposée interdit toute modification du code source
- [ ] Garder le nom d'origine, puisque la licence MIT autorise absolument tout
- [ ] Revendre le nom et les logos, qui suivent la même licence que le code

> La licence couvre le code, pas forcément la marque. C'est ainsi que Debian a longtemps distribué Firefox sous le nom d'Iceweasel, ou que la suite ArtCraft demande aux versions dérivées de retirer son nom. Cela protège les utilisateurs contre des copies qui se feraient passer pour l'original.

## equivalent · single
Pourquoi le critère « pas d'équivalent libre établi » compte-t-il pour repérer une pépite ?

- [x] Un projet apporte plus en comblant un manque ou en changeant l'approche qu'en refaisant un outil mûr
- [ ] Parce qu'il est interdit de publier un logiciel libre qui fait la même chose qu'un logiciel existant
- [ ] Parce que les logiciels libres anciens ne reçoivent plus de mises à jour de sécurité depuis 2020
- [ ] Parce qu'un projet sans concurrent est toujours plus sûr et mieux écrit que les autres

> Refaire un tableur face à LibreOffice demande une raison forte : nouvelle architecture, pilotage par agents, format, interface. Headscale (le serveur que Tailscale ne publie pas) ou Bonsai (BIM libre) comblent de vrais manques. Les doublons ne sont pas inutiles, mais leur pari est plus risqué.
