---
id: fablab-autres-machines
title: { fr: "Vinyle, brodeuse, fraiseuse" }
description: { fr: "Découpe vinyle (lame, échenillage, flex thermocollant en miroir), brodeuse numérique (fichiers de points, stabilisateur, tambour, Ink/Stitch), fraiseuse à commande numérique (fabrication soustractive, FAO, bridage, fraises, poussières, circuits imprimés)" }
level: bases
tags: [fablab, technologie, fabrication numérique, lycée]
---

## vinyle-principe · single
Comment fonctionne une découpeuse vinyle ?

- [x] Une petite lame pilotée par ordinateur découpe un film adhésif selon un dessin vectoriel
- [ ] Un laser puissant brûle le vinyle, dont la fumée est aspirée vers l'extérieur du local
- [ ] Une buse chaude dépose du plastique fondu couche par couche sur un plateau chauffant
- [ ] Une aiguille pique le tissu des milliers de fois en suivant un fichier de points

> On l'appelle aussi plotter de découpe. Elle suit des contours (SVG, DXF) sans traverser la feuille de support. Le vinyle, un PVC, se découpe très bien à la lame ; au laser, il dégagerait du chlore toxique et corrosif : il y est interdit. Lettrages, stickers, pochoirs, flocage de textiles.

## echenillage · single
Après la découpe d'un lettrage en vinyle, qu'appelle-t-on l'« échenillage » ?

- [x] Retirer à la main les parties inutiles du vinyle, pour ne garder que le motif sur son support
- [ ] Nettoyer la lame de la machine avec une petite brosse, après chaque série de découpes
- [ ] Coller le motif sur une chenille de tissu, avant de le repasser sur un vêtement
- [ ] Imprimer le motif en couleur sur le vinyle, avant de le découper à la lame

> On utilise souvent un crochet ou une pince fine. Un papier de transfert (tape) permet ensuite de déplacer le motif d'un seul tenant et de le poser bien droit. Les petits détails (intérieur des lettres) demandent de la patience : prévoir une taille de texte suffisante.

## flex-miroir · single
Pour décorer un tee-shirt, on découpe un motif dans du flex thermocollant, posé ensuite à la presse à chaud. Pourquoi découpe-t-on le motif en miroir ?

- [x] Parce que la face découpée est celle qui sera collée sur le tissu : le motif est retourné à la pose
- [ ] Parce que la presse à chaud inverse les couleurs, et qu'il faut compenser avant la découpe
- [ ] Parce que la lame ne peut couper que de droite à gauche, comme une écriture en arabe
- [ ] Parce que la loi interdit d'imprimer un texte lisible sur un vêtement sans autorisation

> On découpe le flex à travers sa face colorée, côté colle, son film transparent restant dessous ; à la pose, le film est au-dessus. Oublier le miroir, c'est un texte à l'envers. La presse doit respecter la température et le temps indiqués par le fabricant du flex.

## brodeuse · single
Une brodeuse numérique lit un fichier spécial. Que contient-il ?

- [x] La suite des points : position de chaque piqûre, type de point, changements de fil
- [ ] Une photo du motif, que la machine reproduit en mélangeant des encres de couleur
- [ ] Un modèle 3D en STL, que la machine découpe dans une plaque de tissu très épais
- [ ] Un programme Arduino, que la machine compile avant chaque début de broderie

> Les formats dépendent des marques (PES, DST…). On part d'un dessin vectoriel, puis un logiciel le « numérise » en points : remplissages, contours, densité. Ink/Stitch, extension libre d'Inkscape, le fait gratuitement. Un même dessin peut donner une broderie belle ou ratée selon ces réglages.

## stabilisateur · single
Pourquoi place-t-on un stabilisateur (entoilage) sous le tissu, tendu dans le tambour de la brodeuse ?

- [x] Pour que le tissu ne fronce pas et ne se déforme pas sous les milliers de piqûres
- [ ] Pour que l'aiguille ne touche jamais le tissu, et brode seulement sur le papier
- [ ] Pour rendre le tissu imperméable, comme le ferait un vernis passé ensuite
- [ ] Pour que la machine sache la couleur du tissu et choisisse le bon fil

> Un tissu extensible (jersey) ou fin a besoin d'un stabilisateur plus solide. Bien tendre le tissu dans le cercle, sans l'étirer, est la moitié de la réussite. Le motif est limité par la taille du tambour.

## fraiseuse-principe · single
En quoi une fraiseuse à commande numérique se distingue-t-elle d'une imprimante 3D ?

- [x] Elle enlève de la matière à un bloc avec un outil qui tourne : c'est une fabrication soustractive
- [ ] Elle ajoute de la matière couche par couche, mais avec du métal fondu au lieu du plastique
- [ ] Elle découpe avec un faisceau de lumière, comme une découpeuse laser plus puissante
- [ ] Elle ne fabrique rien : elle mesure seulement les pièces pour vérifier leurs dimensions

> La fraise, sorte de foret qui coupe aussi sur les côtés, suit des trajectoires en G-code, comme l'imprimante 3D. Elle travaille le bois, le MDF, certains plastiques et l'aluminium. Grandes machines pour des meubles, petites pour des pièces fines ou des circuits imprimés.

## fao · single
Entre le modèle dessiné en CAO et la fraiseuse, quelle étape est indispensable ?

- [x] La FAO, qui calcule les trajectoires de l'outil selon la fraise, les profondeurs et les vitesses
- [ ] Le tranchage en couches horizontales, comme pour une imprimante 3D à dépôt de fil
- [ ] La conversion du modèle en image bitmap, pour que la machine la grave en noir et blanc
- [ ] La traduction du modèle en anglais, seule langue comprise par les machines-outils

> La fabrication assistée par ordinateur (FreeCAD, d'autres logiciels) produit le G-code. Il faut choisir la fraise, les passes successives, et prévoir des attaches pour que la pièce ne s'envole pas en fin de découpe. Une simulation avant l'usinage évite bien des casses.

## bridage · single
Avant d'usiner, pourquoi faut-il brider solidement la pièce sur la table de la fraiseuse ?

- [x] Les efforts de coupe peuvent arracher et projeter une pièce mal fixée, et casser l'outil
- [ ] Pour que la machine puisse peser la pièce et calculer le prix de la découpe
- [ ] Pour éviter que la pièce ne refroidisse trop vite après le passage de la fraise
- [ ] Ce n'est pas nécessaire : la fraise attire la pièce par aimantation pendant l'usinage

> Brides, vis, adhésif double face selon les cas ; jamais les mains près de l'outil en rotation. Cheveux attachés, pas de vêtements amples, lunettes. Rester présent, connaître l'arrêt d'urgence. Comme pour le laser, on ne lance pas une machine qu'on n'a pas appris à utiliser.

## poussieres · single
Quel risque particulier pose le fraisage du bois et surtout du MDF ?

- [x] Des poussières très fines, nocives à respirer : aspiration et masque sont nécessaires
- [ ] Une radioactivité naturelle du bois, libérée par la chaleur de la fraise en rotation
- [ ] Une forte odeur de chlore, qui oblige à évacuer le fablab pendant au moins une heure
- [ ] Aucun : le bois est naturel, et ses poussières sont sans danger en toute quantité

> Les poussières de bois, surtout de bois durs, sont reconnues cancérogènes en cas d'exposition prolongée ; le MDF contient en plus des colles. Aspiration à la source, nettoyage sans soufflette, masque adapté. Les copeaux métalliques, eux, coupent et peuvent être projetés.

## vitesse-avance · single
En fraisage, que se passe-t-il si la fraise tourne vite mais avance trop lentement dans le bois ?

- [x] Elle frotte au lieu de couper : le bois chauffe, noircit, et la fraise s'use vite
- [ ] Elle coupe parfaitement, car une avance lente donne toujours le meilleur résultat
- [ ] Elle se met à tourner à l'envers, et la machine s'arrête par sécurité
- [ ] Elle transforme le bois en plastique, sous l'effet de la vitesse

> La vitesse de rotation et l'avance doivent être accordées pour former de vrais copeaux. Trop d'avance, au contraire, casse la fraise. Les fabricants de fraises donnent des valeurs de départ ; on ajuste avec des essais, comme les réglages puissance-vitesse du laser.

## pcb · single
Une petite fraiseuse de fablab peut fabriquer des circuits imprimés. Comment ?

- [x] Elle enlève le cuivre autour des pistes dessinées dans un logiciel comme KiCad
- [ ] Elle imprime les pistes avec une encre de cuivre liquide, séchée au four
- [ ] Elle soude automatiquement tous les composants, sans aucune intervention
- [ ] Elle grave les pistes au laser dans une plaque de verre recouverte d'or

> La plaque est recouverte d'une fine couche de cuivre : la fraise isole les pistes en creusant autour, puis perce les trous des composants. On obtient en quelques heures un prototype, avant de commander des circuits industriels. C'est une alternative à la gravure chimique, plus polluante.

## machines-cloze · cloze
Compléter.

= La découpeuse vinyle coupe avec une {lame ~laser ~aiguille}. Le flex thermocollant se découpe en {miroir ~couleur ~relief}. La fraiseuse est une fabrication {soustractive ~additive ~magnétique}.

> Chaque machine a ses fichiers, ses réglages et ses règles de sécurité.
