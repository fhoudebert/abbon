---
id: fablab-01
title: { fr: "Le fablab : esprit, règles et fichiers" }
description: { fr: "Origine au MIT, charte des fablabs, accès et responsabilités, documentation et partage, inventions et propriété, formats de fichiers (SVG, DXF, STL, STEP, G-code), matériel libre et licences, règles de sécurité communes" }
level: bases
tags: [fablab, fabrication numérique, sécurité]
---

## origine · single
D'où vient l'idée des fablabs (« fabrication laboratories ») ?

- [x] Du MIT, autour du cours « How to Make (Almost) Anything » de Neil Gershenfeld, lancé en 1998
- [ ] D'une chaîne de magasins de bricolage américaine, qui louait ses machines à ses clients le week-end
- [ ] De l'armée française, qui a ouvert ses ateliers de mécanique au public après la guerre froide
- [ ] D'une loi européenne de 2020, qui oblige chaque lycée à disposer d'une imprimante 3D

> Les premiers fablabs ont ouvert en 2001-2002, avec le soutien de la fondation américaine pour la science (NSF), et le réseau en compte aujourd'hui des milliers dans le monde. Lycées, universités, médiathèques et tiers-lieux en accueillent. Leur idée : donner à chacun accès à des machines de fabrication numérique pour inventer, réparer, prototyper et apprendre.

## charte · single
Que demande la charte des fablabs aux utilisateurs ?

- [x] Faire passer la sécurité d'abord, participer à l'entretien, documenter et transmettre
- [ ] Payer un abonnement annuel au MIT, qui reverse une partie des recettes à chaque fablab du réseau
- [ ] Ne fabriquer que des objets d'art, la fabrication d'objets utiles étant réservée aux entreprises
- [ ] Garder secrets tous les plans réalisés sur place, pour protéger les inventions des autres membres

> La charte, publiée par le réseau issu du MIT, résume la sécurité par une formule : ne blesser ni les personnes, ni les machines. Un fablab est une ressource collective, ouverte aux particuliers et aux programmes de formation ; les utilisateurs en partagent l'entretien.

## documentation · single
Pourquoi les fablabs insistent-ils sur la documentation des projets ?

- [x] Pour que d'autres puissent refaire, améliorer et apprendre : le savoir circule dans le réseau
- [ ] Pour que l'administration contrôle le temps passé par chaque membre sur chacune des machines
- [ ] Parce que les machines refusent de démarrer tant qu'un rapport écrit n'a pas été déposé
- [ ] Pour vendre les plans des membres à des entreprises, ce qui finance le fonctionnement du lieu

> On note les étapes, les réglages, les erreurs et les fichiers, souvent sur un wiki ou un dépôt en ligne, avec photos. C'est aussi une aide pour soi-même : retrouver dans six mois la vitesse de découpe qui marchait. Une bonne documentation vaut parfois plus que l'objet fabriqué.

## inventions · single
Un lycéen invente un objet au fablab. Selon la charte, à qui appartient l'invention ?

- [x] À lui : il peut la protéger et la vendre, mais ses plans doivent rester accessibles pour apprendre
- [ ] Au fablab, propriétaire de tout objet fabriqué avec ses machines, même par un simple visiteur
- [ ] Au MIT, qui détient les droits de toutes les inventions réalisées dans le réseau mondial
- [ ] À personne : toute invention faite dans un fablab tombe aussitôt dans le domaine public

> La charte concilie partage et initiative : une entreprise peut naître d'un fablab, y prototyper ses produits, mais doit ensuite grandir au-dehors et faire profiter en retour ceux qui l'ont aidée. Brevets, marques et licences libres restent au choix des inventeurs.

## formats · cloze
Associez chaque format à son usage.

= Un dessin vectoriel 2D pour la découpe laser : {SVG ~STL ~G-code}. Un dessin technique 2D échangé entre logiciels de CAO : {DXF ~STL ~JPEG}. Un maillage de triangles pour l'impression 3D : {STL ~SVG ~DXF}. Un solide 3D exact, avec ses courbes, pour la CAO : {STEP ~STL ~PNG}. Les instructions de déplacement envoyées à la machine : {G-code ~SVG ~STEP}.

> Le STL décrit la surface par des triangles, sans les cotes : on garde toujours le fichier de CAO d'origine pour modifier la pièce. Le 3MF, plus récent, transporte aussi couleurs et réglages. Le G-code est produit par le logiciel de préparation (slicer, logiciel du laser), propre à chaque machine.

## vectoriel-bitmap · single
Pourquoi faut-il un dessin vectoriel, et non une photo, pour découper une forme au laser ?

- [x] Le vectoriel décrit des tracés que la tête peut suivre ; une image en pixels ne contient pas de contours à suivre
- [ ] Les photos sont trop lourdes pour la mémoire de la machine, qui n'accepte que les fichiers de moins de 1 Mo
- [ ] Les fichiers vectoriels sont en couleur, alors que les photos sont toujours enregistrées en noir et blanc
- [ ] Le laser ne fonctionne qu'avec des fichiers créés dans un logiciel payant, qui produit du vectoriel

> Une image en pixels (JPEG, PNG) peut en revanche être gravée, ligne par ligne, comme une imprimante. Inkscape, logiciel libre, permet de dessiner en vectoriel et de vectoriser une image simple. On distingue souvent les opérations par couleur de trait : rouge pour découper, noir pour graver, par exemple.

## materiel-libre · single
Qu'est-ce que le « matériel libre » (open hardware), comme les cartes Arduino ?

- [x] Un matériel dont les plans et schémas sont publiés, que chacun peut étudier, modifier, refabriquer
- [ ] Un matériel distribué gratuitement aux écoles par son fabricant, sans possibilité de le revendre
- [ ] Un matériel sans aucune marque, fabriqué par des machines automatiques sans intervention humaine
- [ ] Un matériel qui fonctionne sans électricité, grâce à des mécanismes purement manuels

> Les schémas d'Arduino sont publiés sous licence Creative Commons : d'où les nombreuses cartes compatibles. Le nom Arduino, lui, est une marque protégée. Imprimantes 3D RepRap et Prusa, découpeuses ou machines-outils libres prolongent l'idée.

## licences · single
Un élève publie les fichiers de son objet sous licence CC BY-SA. Que permet-elle ?

- [x] Réutiliser et modifier, même pour vendre, en citant l'auteur et en partageant à l'identique
- [ ] Réutiliser uniquement pour un usage privé, sans jamais modifier les fichiers d'origine
- [ ] Revendre les fichiers sous son propre nom, sans citer l'auteur, puisqu'ils sont publiés
- [ ] Rien du tout : une licence Creative Commons interdit toute copie sans autorisation écrite

> BY : citer l'auteur ; SA : partager à l'identique ; NC : pas d'usage commercial ; ND : pas de modification. Des sites de partage d'objets 3D proposent ces licences. Sans licence indiquée, un fichier reste protégé par le droit d'auteur, même publié en ligne.

## securite-generale · multiple
Quelles règles de sécurité sont communes à presque tous les fablabs ?

- [x] Être formé à une machine avant de l'utiliser seul
- [x] Ne jamais laisser une machine travailler sans surveillance
- [x] Attacher les cheveux longs et éviter les vêtements amples près des machines
- [ ] Désactiver les capots et arrêts d'urgence pour gagner du temps
- [ ] Utiliser n'importe quel matériau apporté, s'il rentre dans la machine

> On repère aussi l'arrêt d'urgence, l'extincteur et la trousse de secours avant de commencer. Lunettes adaptées, aspiration et gants selon les machines. Un matériau inconnu n'entre jamais dans une machine : sa composition peut dégager des gaz toxiques ou provoquer un incendie.

## prototyper · single
Quel est l'intérêt de fabriquer d'abord un prototype rapide, en carton ou en impression grossière ?

- [x] Vérifier vite et pour pas cher dimensions, assemblage et ergonomie, avant d'utiliser le matériau définitif
- [ ] Obtenir directement l'objet final, solide et prêt à être vendu, sans aucune étape intermédiaire
- [ ] Respecter une règle légale qui impose trois prototypes avant toute fabrication dans un fablab
- [ ] Occuper les machines plus longtemps, pour éviter que d'autres utilisateurs ne les réservent

> On itère : fabriquer, tester, corriger, refabriquer. Découper une boîte d'abord en carton fin révèle un trait de coupe mal compensé ; une pièce imprimée avec peu de remplissage vérifie un emboîtement. C'est la démarche de conception des métiers de l'ingénierie.

## autres-machines · single
Quelle machine de fablab découpe des lettres et motifs dans un film adhésif, pour un t-shirt ou une vitrine ?

- [x] La découpeuse vinyle (ou plotter de découpe), qui guide une petite lame
- [ ] La fraiseuse numérique, qui creuse le bois avec un outil rotatif
- [ ] L'imprimante 3D, qui dépose du plastique fondu couche par couche
- [ ] La brodeuse numérique, qui coud le motif avec du fil de couleur

> La lame suit le tracé vectoriel sans toucher le support ; on retire ensuite l'excédent (échenillage). Le flex thermocollant se pose au fer ou à la presse. La fraiseuse à commande numérique, elle, usine bois, mousse ou métaux tendres, avec des risques mécaniques plus importants.
