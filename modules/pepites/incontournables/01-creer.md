---
id: incontournables-01
title: { fr: "Les incontournables : créer en image, son, vidéo et 3D" }
description: { fr: "Logiciels libres établis pour créer, et les idées qu'ils portent : Blender, Inkscape et le SVG, Krita, darktable et le RAW, Kdenlive, OBS Studio, Audacity et ses forks, MuseScore, Scribus, Penpot, FreeCAD et OpenSCAD" }
level: bases
tags: [logiciel libre, incontournables, création, "v:2026-12"]
---

## blender · single
Le film d'animation letton *Flow* a reçu l'Oscar du meilleur film d'animation en 2025. Quel logiciel libre a servi à le fabriquer ?

- [x] Blender, logiciel de 3D libre (GPL), développé avec le soutien de la Blender Foundation
- [ ] Inkscape, logiciel de dessin vectoriel, qui a servi à tracer chaque image à la main
- [ ] LibreOffice Impress, logiciel de présentation, dont les transitions ont été animées une à une
- [ ] Audacity, logiciel de son, qui sait aussi transformer les bandes sonores en images

> Modélisation, animation, rendu (moteur temps réel EEVEE pour *Flow*), montage : Blender fait tout cela. Sa fondation, à Amsterdam, finance des développeurs grâce aux dons et aux entreprises, et produit depuis 2006 des « films ouverts » (*Big Buck Bunny*, *Sintel*…) dont les fichiers sont publiés. Preuve qu'un libre peut servir une production primée.

## inkscape · single
Inkscape (GPL) est un logiciel de dessin vectoriel. Quel format ouvert utilise-t-il pour enregistrer ses dessins ?

- [x] Le SVG, norme du W3C : un dessin décrit en texte, que les navigateurs affichent directement
- [ ] Le JPEG, format de photo : chaque dessin est converti en points de couleur à l'enregistrement
- [ ] Le DOCX, format de traitement de texte : chaque forme devient un paragraphe mis en page
- [ ] Le MP3, format audio : le dessin est rangé dans un fichier son pour gagner de la place

> Un dessin vectoriel est fait de formes (courbes, cercles, textes), et non de pixels : il s'agrandit sans flou. Le SVG est lisible, modifiable par programme et affiché par tous les navigateurs ; les schémas d'Abbon sont d'ailleurs en SVG. Inkscape sert aussi à préparer les découpes laser et vinyle des fablabs.

## krita-gimp · single
GIMP et Krita sont tous deux des logiciels libres d'image matricielle. Lequel de ces partages des rôles est exact ?

- [x] GIMP vise d'abord la retouche de photos ; Krita, la peinture et l'illustration numériques
- [ ] GIMP sert seulement à dessiner des plans ; Krita, seulement à lire des vidéos
- [ ] GIMP fonctionne uniquement sous Windows ; Krita, uniquement sur les téléphones Android
- [ ] GIMP et Krita sont deux noms du même programme, l'un anglais et l'autre allemand

> Les deux se recoupent, mais Krita, porté par la Krita Foundation et la communauté KDE, est pensé pour la tablette graphique et les pinceaux (bande dessinée, concept art) ; GIMP, né en 1995, pour retoucher, détourer, corriger les photos. GIMP 3.0, sorti en 2025, a apporté l'édition non destructive des filtres.

## darktable · single
darktable (GPL) traite les photos au format RAW. Pourquoi son travail est-il dit « non destructif » ?

- [x] Le fichier d'origine n'est jamais modifié : les réglages sont gardés à part, et l'on peut toujours y revenir
- [ ] Le logiciel refuse d'effacer une photo, même si l'utilisateur le demande plusieurs fois de suite
- [ ] Les photos sont imprimées sur un papier spécial, qui ne se déchire pas et ne jaunit jamais
- [ ] Le logiciel garde une copie de chaque photo sur un serveur, pour la protéger des pannes du disque

> Un fichier RAW contient les données brutes du capteur, avant tout traitement ; darktable (comme RawTherapee) en tire une image, et ses réglages sont enregistrés dans un petit fichier texte voisin (XMP). C'est l'équivalent libre de Lightroom. La même idée se retrouve dans Graphite, Blender ou FreeCAD : décrire les opérations plutôt que les appliquer une fois pour toutes.

## obs · single
OBS Studio (GPL), très utilisé pour les cours en ligne et les diffusions en direct, sert à quoi ?

- [x] À composer des scènes (écran, caméra, micro, images) pour enregistrer une vidéo ou la diffuser en direct
- [ ] À héberger des vidéos sur un serveur, comme PeerTube, avec des chaînes, des abonnés et des commentaires
- [ ] À retoucher des photos en lot, en appliquant le même filtre et le même recadrage à des centaines d'images
- [ ] À écrire des sous-titres à la main, image par image, pour les films de cinéma

> Les diffuseurs de Twitch ou YouTube, les enseignants et les vidéastes l'utilisent souvent, y compris quand le reste de leurs logiciels n'est pas libre : un exemple d'outil libre devenu la référence de son domaine. Le montage, après coup, se fait dans Kdenlive ou Shotcut.

## audacity · single
Audacity, éditeur audio libre, a été racheté en 2021 par l'entreprise Muse Group. Qu'a montré la polémique qui a suivi ?

- [x] Une licence libre permet aux utilisateurs de forker le projet : Tenacity est né d'un projet de télémétrie contesté
- [ ] Un logiciel libre racheté devient aussitôt propriétaire : le code d'Audacity n'est plus consultable
- [ ] Un logiciel libre ne peut pas appartenir à une entreprise : le rachat a été annulé par la justice
- [ ] Une licence libre interdit toute collecte de données : Muse Group a dû payer une amende

> L'annonce d'une télémétrie et d'une politique de confidentialité jugée floue a provoqué une levée de boucliers ; Muse Group a reculé, et des forks comme Tenacity ont été lancés. Audacity est resté sous GPL. Muse Group publie aussi MuseScore, logiciel libre de partitions. Le droit de forker est la garantie ultime d'un logiciel libre.

## musescore-scribus · single
Lequel de ces couples logiciel et usage est exact ?

- [x] MuseScore : écrire des partitions et les faire jouer ; Scribus : mettre en page une affiche ou un journal
- [ ] MuseScore : visiter des musées en réalité virtuelle ; Scribus : corriger l'orthographe d'un texte
- [ ] MuseScore : calculer les scores d'un match de football ; Scribus : enregistrer une émission de radio
- [ ] MuseScore : apprendre le solfège par des QCM ; Scribus : envoyer des courriels à des abonnés

> MuseScore (GPL) exporte en MusicXML, format ouvert d'échange de partitions. Scribus (GPL) est un logiciel de publication assistée par ordinateur (PAO), comme InDesign : gabarits, colonnes, couleurs pour l'imprimeur (CMJN), PDF prêt à imprimer.

## penpot · single
Penpot (MPL 2.0), conçu par l'entreprise espagnole Kaleidos, est une alternative libre à Figma. Quel choix technique le distingue ?

- [x] Ses maquettes reposent sur les standards du web (SVG, CSS) : le code d'une interface se lit directement
- [ ] Ses maquettes sont dessinées sur papier et envoyées par la poste à l'équipe de développement
- [ ] Ses maquettes ne peuvent être vues qu'avec un casque de réalité virtuelle fourni par l'éditeur
- [ ] Ses maquettes sont enregistrées dans un format secret, que seul Penpot sait ouvrir

> Designers et développeurs parlent la même langue : une forme est un élément SVG, une mise en page un « flex » ou une « grille » CSS. Penpot s'utilise en ligne ou s'auto-héberge. Figma ayant failli être racheté par Adobe en 2022 (rachat abandonné en 2023), beaucoup d'équipes ont regardé vers une solution libre.

## freecad-openscad · single
FreeCAD et OpenSCAD sont deux logiciels libres de CAO 3D. Qu'est-ce qui les oppose ?

- [x] FreeCAD dessine avec la souris des esquisses contraintes ; OpenSCAD décrit l'objet dans un petit langage de code
- [ ] FreeCAD ne sait faire que des plans en 2D sur papier ; OpenSCAD, que des personnages animés pour le jeu vidéo
- [ ] FreeCAD fonctionne seulement en ligne ; OpenSCAD, seulement sur une imprimante 3D
- [ ] FreeCAD est réservé aux architectes diplômés ; OpenSCAD, aux bijoutiers, par une clause précise de leur licence

> Les deux sont paramétriques : changer une cote met tout le modèle à jour. FreeCAD (LGPL), sorti en version 1.0 en novembre 2024 après plus de vingt ans de développement, propose esquisses, pièces, assemblages et plans. OpenSCAD (GPL) plaît aux programmeurs et aux fablabs : `cube(10);` suffit à créer un cube. build123d, plus récent, fait de même en Python.

## formats-ouverts · multiple
Lesquels de ces formats sont ouverts, c'est-à-dire documentés et utilisables par tout logiciel ?

- [x] SVG (dessin vectoriel)
- [x] FLAC (son sans perte)
- [x] STEP (pièces de CAO)
- [ ] PSD (fichier de travail de Photoshop)
- [ ] le format propre d'un logiciel, non publié

> SVG (W3C), FLAC et STEP (ISO 10303) se lisent et s'écrivent sans demander la permission de personne : un travail enregistré ainsi survit au logiciel qui l'a créé. Le PSD est documenté par Adobe mais reste contrôlé par l'éditeur ; GIMP, Krita et PhotoCraft savent le lire, souvent sans tous les effets.

## creer-cloze · cloze
Complétez.

= Pour modéliser et animer en 3D, on utilise {Blender ~Scribus ~Audacity}. Pour dessiner un logo qui s'agrandit sans flou, on choisit un logiciel {vectoriel ~matriciel ~audio} comme Inkscape. Pour développer une photo RAW, on ouvre {darktable ~MuseScore ~OpenSCAD}. Pour monter une vidéo, on prend {Kdenlive ~Penpot ~FreeCAD}.

> Kdenlive (GPL), logiciel de montage de la communauté KDE, propose pistes multiples, effets et titres ; Shotcut est une autre option libre. Chaque domaine de la création a désormais au moins un libre mûr.
