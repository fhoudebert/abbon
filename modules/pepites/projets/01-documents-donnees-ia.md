---
id: projets-01
title: { fr: "Pépites : documents, données et IA" }
description: { fr: "Un projet, une idée : Open Notebook, Docling, Letta, Typst, Marimo, SilverBullet, Karakeep, D2, Dolt, DuckDB, Ibis, PocketBase, Bruno" }
level: approfondissement
tags: [logiciel libre, pépites, "v:2026-12"]
---

## open-notebook · single
Open Notebook (licence MIT) se présente comme une alternative libre à NotebookLM de Google. Quelle idée porte-t-il ?

- [x] Un carnet de recherche où une IA, locale ou choisie, travaille sur vos propres sources
- [ ] Un carnet papier connecté qui envoie vos notes manuscrites à Google pour les transformer en texte
- [ ] Un ordinateur portable libre, vendu sans système, pour installer Linux dès le premier démarrage
- [ ] Un moteur de recherche qui remplace Google en n'affichant que des résultats issus de Wikipédia

> On y dépose des PDF, des pages web, des vidéos, puis on interroge ces sources, on en tire des résumés ou des podcasts. L'enjeu : garder la maîtrise de ses documents et ne pas dépendre d'un seul fournisseur. C'est l'un des usages phares de l'IA pour la recherche documentaire.

## docling · single
À quoi sert Docling (licence MIT), projet lancé par IBM Research et confié à la LF AI & Data ?

- [x] Convertir PDF et documents Office en données structurées (titres, tableaux) pour une IA
- [ ] À traduire automatiquement des documents dans plus de cent langues, en conservant la mise en page d'origine
- [ ] À signer électroniquement des documents PDF avec une valeur légale reconnue dans toute l'Union européenne
- [ ] À compresser les PDF trop lourds pour les envoyer par courriel, en réduisant la qualité des images

> Un PDF est fait pour être imprimé, pas pour être compris par une machine : colonnes, tableaux et formules s'y mélangent. Docling reconstruit la structure du document. C'est une brique discrète mais essentielle des systèmes qui font répondre une IA à partir de vos documents (RAG).

## letta · single
Letta, anciennement MemGPT (Apache 2.0), s'attaque à quelle limite des agents d'IA ?

- [x] Leur absence de mémoire durable : l'agent garde et réorganise ce qu'il apprend d'une conversation à l'autre
- [ ] Leur lenteur : l'agent tourne sur des processeurs spécialisés, cent fois plus rapides qu'un PC
- [ ] Leur prix : l'agent est financé par de la publicité insérée dans chacune de ses réponses
- [ ] Leur langue : l'agent ne parle qu'anglais, et Letta le traduit dans les autres langues

> Un modèle de langage oublie tout entre deux sessions et ne voit qu'une fenêtre de texte limitée. Letta gère une mémoire hiérarchique, comme un système d'exploitation gère la mémoire vive et le disque. Le développement actif a migré vers un nouveau dépôt, `letta-code` : un nom de dépôt peut changer sans que le projet meure.

## typst · single
Typst (Apache 2.0) vise une place occupée depuis les années 1980 par LaTeX. Quelle est sa promesse ?

- [x] Une composition aussi puissante que LaTeX, plus simple à apprendre et très rapide
- [ ] Un traitement de texte à la souris, sans code, qui imite Word pour les mémoires et les thèses
- [ ] Un service en ligne payant de mise en page, réservé aux éditeurs de revues scientifiques
- [ ] Une police de caractères libre, conçue pour remplacer Times New Roman dans les articles

> On écrit un texte balisé, léger comme le Markdown, avec formules, bibliographie et scripts. Le compilateur, écrit en Rust, met à jour l'aperçu presque instantanément. LaTeX reste pourtant la norme de la plupart des revues scientifiques : un bon exemple de pépite face à un standard installé.

## marimo · single
Qu'apporte Marimo (Apache 2.0) par rapport aux carnets Jupyter ?

- [x] Des carnets réactifs : une cellule modifiée relance ses dépendantes ; fichier Python
- [ ] Des carnets sur papier, imprimés automatiquement à chaque exécution pour être archivés au laboratoire
- [ ] Des carnets qui n'exécutent aucun code et servent uniquement à prendre des notes de cours
- [ ] Des carnets fermés, dont le contenu est chiffré et ne peut être relu que par leur auteur

> Dans Jupyter, l'ordre d'exécution des cellules peut laisser un état incohérent, source de résultats non reproductibles. Marimo garde code et résultats cohérents. Stocké en `.py`, le carnet se versionne bien avec Git, s'exécute comme un script et se publie comme une application.

## silverbullet · single
SilverBullet (licence MIT) est une base de connaissances en Markdown. Qu'a-t-elle de particulier ?

- [x] Elle est programmable : des requêtes et des scripts dans les notes produisent listes, tableaux et vues dynamiques
- [ ] Elle n'accepte que des notes de moins de cent caractères, pour obliger à écrire de façon concise
- [ ] Elle stocke les notes sur une chaîne de blocs, pour qu'elles ne puissent jamais être modifiées
- [ ] Elle supprime automatiquement les notes qui n'ont pas été ouvertes depuis plus de trente jours

> Les notes restent des fichiers Markdown lisibles partout, sur votre propre serveur. Le langage de script Lua sert à automatiser : tâches à faire, tables des matières, tableaux de bord. Logseq et Obsidian occupent le même terrain, mais Obsidian n'est pas libre.

## karakeep · single
Karakeep (AGPL), anciennement Hoarder, répond à quel besoin ?

- [x] Garder liens, notes, images et PDF trouvés en ligne, retrouvés par le texte ou le sens
- [ ] Bloquer les publicités et les traqueurs sur tous les sites, à la manière d'une extension de navigateur
- [ ] Télécharger des vidéos de plateformes de diffusion en contournant leurs protections techniques
- [ ] Gérer les mots de passe de l'utilisateur et les remplir automatiquement sur les formulaires

> On l'héberge soi-même ; une IA, locale ou non, propose des étiquettes et des résumés. Les pages peuvent être archivées, car un lien finit souvent par casser. C'est un exemple de « bibliothèque numérique personnelle », sans dépendre d'une plateforme.

## d2 · single
D2 (MPL 2.0) est un langage de diagrammes. Quel est l'intérêt de décrire un schéma par du texte ?

- [x] Le schéma se versionne, se compare et se modifie comme du code, et la mise en page est automatique
- [ ] Le texte est envoyé à un graphiste, qui dessine le schéma à la main et le renvoie sous huit jours
- [ ] Le schéma est imprimé en caractères ASCII, faute de pouvoir produire des images vectorielles
- [ ] Le texte est chiffré, ce qui empêche quiconque de lire les schémas d'architecture d'une entreprise

> `serveur -> base: requêtes` suffit à tracer deux boîtes reliées par une flèche légendée. Mermaid, plus ancien, est très répandu ; D2 mise sur des mises en page plus soignées. L'approche « diagramme en code » convient bien aux agents d'IA, qui écrivent du texte plus facilement qu'ils ne dessinent.

## dolt · single
Dolt (Apache 2.0) se résume en une formule : « Git pour les données ». Qu'est-ce que cela permet ?

- [x] Une base SQL avec branches, comparaison et fusion des versions, et tout l'historique
- [ ] Ranger des tableurs Excel dans un dépôt Git, sans possibilité de comparer leurs contenus
- [ ] Remplacer Git par une base de données, pour stocker le code source en tables SQL
- [ ] Copier automatiquement chaque nuit la base de données vers GitHub, en clair

> Dolt se connecte comme une base MySQL ; les opérations de version (`commit`, `branch`, `merge`, `diff`) passent par SQL ou une ligne de commande proche de Git. Utile pour des données éditées à plusieurs, pour vérifier ce qui a changé, ou pour donner un bac à sable à un agent d'IA.

## duckdb · single
Pourquoi DuckDB (licence MIT) est-il devenu un outil favori de l'analyse de données ?

- [x] Il tourne dans l'application, sans serveur, et interroge en SQL des fichiers CSV ou Parquet très volumineux
- [ ] Il remplace les tableurs : chaque cellule devient une petite base de données, reliée aux autres
- [ ] Il stocke les données dans le cloud de son éditeur, qui les analyse à la place de l'utilisateur
- [ ] Il est réservé aux téléphones et sert à gérer les contacts et les messages, comme une messagerie

> C'est l'équivalent analytique de SQLite : une bibliothèque, pas un serveur. `SELECT … FROM 'ventes.parquet'` suffit. Ibis (Apache 2.0) s'en sert par défaut pour offrir une même écriture Python au-dessus de nombreux moteurs (DuckDB, PostgreSQL, BigQuery…).

## pocketbase · single
PocketBase (licence MIT) tient en un seul fichier exécutable. Que contient-il ?

- [x] Un « backend » complet : base SQLite, comptes, fichiers, API et administration
- [ ] Une copie du système d'exploitation, pour démarrer un PC depuis une clé USB de poche
- [ ] Un jeu vidéo complet, conçu pour être lancé sans installation depuis une clé USB
- [ ] Un navigateur web minimal, qui n'affiche que des pages enregistrées hors ligne

> Il suffit de le lancer pour avoir le serveur d'une application web ou mobile, avec mises à jour en temps réel. Son dépôt a récemment quitté GitHub pour le propre site de son auteur : un projet n'est pas lié à une forge. Supabase et Firebase occupent le même créneau, en plus lourd ou propriétaire.

## bruno · single
Bruno (licence MIT) est un client pour tester des API, face à Postman. Quel choix le distingue ?

- [x] Les requêtes sont des fichiers texte du projet, versionnés avec Git, sans aucun cloud
- [ ] Les requêtes sont envoyées par courriel au développeur, qui les teste lui-même dans son propre logiciel
- [ ] Les requêtes sont stockées uniquement sur les serveurs de l'éditeur, accessibles par abonnement
- [ ] Les requêtes sont écrites à la main sur papier, puis scannées et reconnues par un logiciel d'OCR

> Postman a poussé ses utilisateurs vers des espaces de travail en ligne. Bruno promet de rester hors ligne : les collections vivent avec le code, et l'équipe collabore par Git. C'est l'esprit « local-first » : vos données restent sur votre machine.

## cloze-donnees · cloze
Complétez avec le bon projet.

= Pour versionner une base de données comme du code : {Dolt ~DuckDB ~Docling}. Pour analyser un gros fichier Parquet en SQL, sans serveur : {DuckDB ~Dolt ~PocketBase}. Pour composer une thèse avec des formules, sans LaTeX : {Typst ~D2 ~Marimo}. Pour un carnet Python réactif : {Marimo ~Typst ~Bruno}.

> Point commun à ces projets : des fichiers ouverts et lisibles (texte, `.py`, Parquet, SQL), et un fonctionnement local. C'est souvent à cela qu'on reconnaît un outil qui laisse la maîtrise de ses données à l'utilisateur.
