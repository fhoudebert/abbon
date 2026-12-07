---
id: incontournables-02
title: { fr: "Les incontournables : travailler, apprendre et garder ses données" }
description: { fr: "Logiciels libres établis du quotidien, et les idées qu'ils portent : LibreOffice et l'ODF, Firefox et Thunderbird, VLC, KeePassXC, Anki et la répétition espacée, Moodle, Jupyter, Excalidraw et Mermaid, Syncthing, Rclone et Restic, Home Assistant, Paperless-ngx" }
level: bases
tags: [logiciel libre, incontournables, bureautique, données, "v:2026-12"]
---

## libreoffice · single
LibreOffice est né en 2010. Comment ?

- [x] D'un fork d'OpenOffice.org par ses développeurs, inquiets après le rachat de Sun par Oracle ; une fondation le porte
- [ ] D'un don de Microsoft, qui a publié le code d'une ancienne version d'Office pour les écoles et les associations
- [ ] D'un concours lancé par l'Union européenne, gagné par une équipe d'étudiants berlinois puis financé par Bruxelles
- [ ] D'un programme d'IA, qui a réécrit seul un traitement de texte à partir de modes d'emploi

> La Document Foundation, en Allemagne, réunit aujourd'hui la communauté ; OpenOffice, confié à la fondation Apache, n'évolue presque plus. C'est l'exemple classique d'un fork réussi : quand la gouvernance d'un projet inquiète, ceux qui le font vivre peuvent partir avec le code.

## odf · single
Pourquoi LibreOffice enregistre-t-il par défaut au format ODF (`.odt`, `.ods`, `.odp`) ?

- [x] C'est une norme internationale ouverte (ISO/IEC 26300) : un document restera lisible sans dépendre d'un éditeur
- [ ] C'est le seul format que les imprimantes savent lire directement, contrairement au PDF ou au DOCX de Word
- [ ] C'est un format qui chiffre chaque document avec le mot de passe de l'administration qui l'a produit
- [ ] C'est un format qui empêche toute copie ou impression du texte, pour protéger le droit d'auteur des écrivains

> Un fichier ODF est une archive ZIP de fichiers XML, décrits par une norme publique. Le Référentiel général d'interopérabilité recommande ce format aux administrations françaises. LibreOffice ouvre et enregistre aussi les formats de Microsoft Office, avec parfois des écarts de mise en page.

## firefox-thunderbird · single
Firefox (navigateur) et Thunderbird (courriel) ont un point commun. Lequel ?

- [x] Ils viennent de Mozilla, dont la fondation publie le code sous licence MPL 2.0
- [ ] Ils sont édités par Google, qui les a rachetés pour remplacer Chrome et Gmail
- [ ] Ils fonctionnent uniquement sous Linux, et ne sont pas proposés pour Windows
- [ ] Ils sont gratuits, mais leur code source est gardé secret par l'éditeur

> Firefox utilise son propre moteur, Gecko : avec WebKit (Safari) et Blink (Chrome, Edge, Opera…), c'est l'un des trois grands moteurs encore en vie, d'où son importance pour un web ouvert (voir aussi Ladybird). Thunderbird, géré par une filiale de Mozilla, gère courriels, agendas et contacts, sur ses comptes de n'importe quel fournisseur.

## vlc · single
Le lecteur multimédia VLC (GPL), connu pour son cône de chantier, a une histoire française. Laquelle ?

- [x] Il est né d'un projet d'étudiants de l'École centrale Paris, VideoLAN, dans les années 1990
- [ ] Il a été créé par l'ORTF pour diffuser la télévision publique sur les premiers ordinateurs
- [ ] Il a été écrit par la Bibliothèque nationale de France pour lire ses archives sonores
- [ ] Il a été inventé à Toulouse pour lire les vidéos envoyées par les satellites européens

> L'association VideoLAN, présidée par Jean-Baptiste Kempf, développe toujours VLC et ses bibliothèques. Il lit presque tous les formats sans installer de « codecs » à part. Le cône rappellerait les cônes que les étudiants rapportaient de leurs soirées.

## keepassxc · single
KeePassXC (GPL) est un gestionnaire de mots de passe. Où sont rangés les mots de passe ?

- [x] Dans un fichier chiffré sur son propre appareil, ouvert par un mot de passe maître
- [ ] Sur les serveurs de l'éditeur, qui peut les consulter en cas d'oubli du mot de passe maître
- [ ] Dans un carnet de papier, que le logiciel imprime chaque semaine pour plus de sécurité
- [ ] Nulle part : il invente un nouveau mot de passe à chaque connexion, sans le retenir

> Le fichier (format KDBX) reste chez soi ; on peut le synchroniser soi-même, par exemple avec Syncthing. Le logiciel génère aussi des mots de passe longs et différents pour chaque site. Bitwarden, dont le code est en grande partie publié, fait le choix inverse : un service en ligne, chiffré de bout en bout. Un seul conseil vaut pour les deux : un mot de passe maître long, jamais réutilisé.

## anki · single
Anki, logiciel libre de cartes mémoire, applique la répétition espacée. De quoi s'agit-il ?

- [x] Revoir une carte juste avant de l'oublier : plus on la réussit, plus l'intervalle avant la prochaine révision s'allonge
- [ ] Revoir toutes les cartes chaque soir, dans le même ordre, jusqu'à les connaître toutes par cœur sans exception
- [ ] Espacer les cartes sur l'écran, pour que l'œil se repose un instant entre deux questions difficiles à lire
- [ ] Laisser passer un an entre deux séances, pour mesurer ce qui reste dans la mémoire à long terme

> L'idée remonte à la courbe de l'oubli d'Ebbinghaus (1885) ; Anki a repris l'algorithme de SuperMemo, puis ajouté FSRS (2023), qui prédit l'oubli à partir de l'historique de chacun. La boîte de révision d'Abbon applique la même idée avec la méthode de Leitner (compartiments de 1, 2, 4, 8 et 16 jours).

## moodle-jupyter · single
Lequel de ces couples logiciel et usage est exact ?

- [x] Moodle : plateforme de cours en ligne d'écoles et d'universités ; Jupyter : carnets mêlant texte, code et graphiques
- [ ] Moodle : jeu vidéo pour apprendre l'humeur des animaux ; Jupyter : télescope piloté par Internet
- [ ] Moodle : réseau social des parents d'élèves d'un collège ; Jupyter : logiciel de navigation des sondes de la NASA
- [ ] Moodle : traitement de texte pour rédiger les devoirs ; Jupyter : antivirus pour les salles informatiques des lycées

> Moodle (GPL), créé en 2002 par l'Australien Martin Dougiamas, gère cours, devoirs, quiz et forums ; beaucoup d'universités françaises l'utilisent. Le nom Jupyter rappelle ses trois premiers langages, Julia, Python et R ; ses carnets sont devenus le cahier de laboratoire de la science des données. Marimo, plus récent, les rend réactifs.

## excalidraw-mermaid · single
Excalidraw et Mermaid (MIT) servent tous deux à faire des schémas. En quoi diffèrent-ils ?

- [x] Excalidraw : tableau blanc au rendu « fait main », dessiné à la souris ; Mermaid : diagrammes écrits en texte
- [ ] Excalidraw : schémas électriques pour les fablabs ; Mermaid : cartes marines pour la navigation
- [ ] Excalidraw : uniquement sur papier ; Mermaid : uniquement en réalité virtuelle
- [ ] Excalidraw et Mermaid sont deux versions du même logiciel, l'une gratuite et l'autre payante

> Un diagramme Mermaid (`A --> B`) se range avec le code et s'affiche directement dans GitHub, GitLab ou de nombreux éditeurs Markdown : c'est le « tout en code », comme D2. Excalidraw se partage en ligne et garde ses dessins dans un fichier ouvert (JSON). draw.io (Apache 2.0) est l'outil classique des organigrammes.

## syncthing · single
Syncthing (MPL 2.0) synchronise des dossiers entre ses appareils. Qu'a-t-il de particulier ?

- [x] Les fichiers vont directement d'un appareil à l'autre, chiffrés, sans passer par un « cloud » qui les stocke
- [ ] Les fichiers sont gardés sur un serveur unique, en Suisse, qui en fait une copie de sécurité chaque nuit
- [ ] Les fichiers sont envoyés par courriel, en pièces jointes découpées en petits morceaux puis recollés
- [ ] Les fichiers sont convertis en PDF, seul format accepté pour la synchronisation

> Chaque appareil garde une copie complète ; ils se reconnaissent grâce à un identifiant cryptographique. Pour sauvegarder, on ajoute un outil comme Restic ou Kopia, car une synchronisation recopie aussi une suppression par erreur. Rclone, lui, copie et synchronise vers des dizaines de services de stockage en ligne.

## sauvegarde · single
Pourquoi une synchronisation (Syncthing, Nextcloud) ne remplace-t-elle pas une sauvegarde (Restic, Kopia) ?

- [x] Une erreur, un fichier effacé ou chiffré par un rançongiciel est recopié partout ; une sauvegarde garde les versions passées
- [ ] Une synchronisation est bien plus lente qu'une sauvegarde, et on ne peut donc la lancer que la nuit, ordinateur éteint
- [ ] Une synchronisation est interdite par le RGPD pour tous les fichiers qui contiennent des photos de personnes
- [ ] Une synchronisation ne fonctionne qu'entre deux ordinateurs de la même marque, achetés la même année

> La règle 3-2-1 résume la prudence : trois copies, sur deux supports différents, dont une hors de chez soi. Et une sauvegarde ne vaut que si l'on a déjà essayé de la restaurer.

## home-assistant · single
Home Assistant (Apache 2.0), logiciel de domotique, porte une idée qui le distingue des assistants des grandes marques. Laquelle ?

- [x] La maison est pilotée localement, sans dépendre d'un service en ligne ; une fondation à but non lucratif le porte
- [ ] Chaque appareil de la maison doit être acheté chez la même marque, sans quoi ils ne peuvent pas fonctionner ensemble
- [ ] Toutes les commandes passent par un serveur aux États-Unis, qui enregistre les conversations
- [ ] Le logiciel ne fonctionne qu'avec la voix, sans écran, sans tableau de bord et sans application sur téléphone

> Il relie des milliers d'appareils de marques différentes (lampes, volets, chauffage, compteurs) et ses automatisations fonctionnent même sans Internet. Depuis 2024, l'Open Home Foundation détient le projet, pour qu'il ne puisse pas être vendu. Le standard ouvert Matter, adopté par les fabricants, va dans le même sens.

## paperless · single
Paperless-ngx (GPL) range les papiers administratifs. Comment retrouve-t-on une facture scannée ?

- [x] Le logiciel lit le texte du scan (reconnaissance de caractères) : on cherche un mot, un montant ou un nom
- [ ] Le logiciel envoie chaque scan à un employé, qui le classe à la main dans un dossier en ligne
- [ ] Le logiciel imprime chaque facture une seconde fois, pour la ranger dans un classeur numéroté
- [ ] Le logiciel efface les factures de plus d'un mois, que l'administration n'exige plus

> Il étiquette et classe les documents à partir des précédents, et tout reste sur son serveur, souvent installé avec YunoHost ou sur un Raspberry Pi. C'est un exemple de « bibliothèque personnelle » : collecter, indexer, retrouver.
