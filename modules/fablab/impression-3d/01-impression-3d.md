---
id: impression-3d-01
title: { fr: "Impression 3D" }
description: { fr: "Dépôt de fil fondu et résine, de la CAO au slicer et au G-code, PLA, PETG, ABS et TPU, buse, couches, remplissage, supports et surplombs, première couche, gauchissement, orientation de la pièce, sécurité" }
level: bases
tags: [fablab, impression 3D, CAO]
---

## fdm · single
Comment fonctionne l'imprimante 3D la plus courante en fablab (dépôt de fil fondu, FDM ou FFF) ?

- [x] Un fil de plastique est fondu dans une buse chaude, qui le dépose couche par couche pour construire l'objet
- [ ] Un laser solidifie une poudre métallique, grain par grain, à l'intérieur d'une chambre remplie de gaz
- [ ] Une scie numérique taille l'objet dans un bloc de plastique, en retirant la matière inutile
- [ ] Une encre spéciale est imprimée sur du papier, puis les feuilles sont collées les unes aux autres

> C'est une fabrication additive : on ajoute la matière au lieu de l'enlever, comme le ferait une fraiseuse. Les imprimantes à résine (SLA, MSLA) durcissent un liquide par la lumière, couche par couche : plus de détails, mais des produits à manipuler avec gants et aération.

## chaine · single
Dans quel ordre passe-t-on de l'idée à l'objet imprimé ?

- [x] CAO → export STL ou 3MF → slicer → G-code → impression
- [ ] G-code → slicer → CAO → export STL → impression
- [ ] Export STL → impression → CAO → slicer → G-code
- [ ] Slicer → impression → export STL → G-code → CAO

> Tinkercad (en ligne, simple), FreeCAD (libre, paramétrique) ou Onshape servent à modéliser ; on peut aussi télécharger un modèle partagé. Le slicer (PrusaSlicer, Cura, OrcaSlicer, tous libres) calcule les trajets de la buse couche par couche et produit le G-code adapté à l'imprimante.

## pla · single
Quel filament est le plus utilisé pour débuter, car facile à imprimer à basse température ?

- [x] Le PLA, imprimé vers 190 à 220 °C, issu de ressources végétales comme l'amidon de maïs
- [ ] L'ABS, imprimé vers 120 °C, issu de la transformation du bois de chêne et de hêtre
- [ ] Le nylon, imprimé à température ambiante, sans aucun chauffage de la buse ni du plateau
- [ ] Le TPU, imprimé vers 400 °C, qui donne des pièces rigides comme du verre

> Le PLA déforme peu et dégage peu d'odeur, mais ramollit vers 55-60 °C (une pièce laissée en voiture l'été peut se tordre). Le PETG résiste mieux à la chaleur et aux chocs ; l'ABS, plus résistant encore, se rétracte et dégage des fumées : enceinte fermée et aération. Le TPU est souple, comme du caoutchouc.

## couche · single
Que change la hauteur de couche, par exemple 0,1 mm au lieu de 0,3 mm ?

- [x] Des couches plus fines donnent une surface plus lisse et plus de détails, mais une impression bien plus longue
- [ ] Des couches plus fines rendent la pièce plus grande, en ajoutant des millimètres de chaque côté
- [ ] Des couches plus fines rendent l'impression plus rapide, car la buse a moins de plastique à fondre
- [ ] Rien : la hauteur de couche ne joue que sur la couleur du plastique déposé par la buse

> Avec une buse courante de 0,4 mm, on imprime en général entre 0,1 et 0,3 mm. Diviser la hauteur de couche par deux double à peu près le nombre de couches, donc le temps. Pour un prototype, des couches épaisses suffisent.

## remplissage · single
Qu'est-ce que le remplissage (infill) réglé dans le slicer ?

- [x] La structure interne de la pièce (grille, nid d'abeille…), de 0 à 100 %, qui joue sur solidité et durée
- [ ] La quantité de filament restant sur la bobine, affichée en pourcentage par l'imprimante
- [ ] Le pourcentage de couleur ajouté au plastique pendant l'impression pour teinter la pièce
- [ ] La partie de l'imprimante remplie d'eau pour refroidir le moteur pendant l'impression

> L'objet n'est pas plein : des parois (périmètres) et des couches pleines au-dessus et en dessous l'enveloppent, et l'intérieur est rempli partiellement. 15 à 20 % suffisent souvent ; ajouter des périmètres renforce parfois plus qu'augmenter le remplissage.

## supports · single
Pourquoi le slicer ajoute-t-il des supports sous certaines parties d'une pièce ?

- [x] Un surplomb au-delà d'environ 45° n'a pas d'appui : on le soutient, puis on retire les supports
- [ ] Pour décorer la pièce avec des colonnes, que l'on peut garder ou peindre une fois l'impression terminée
- [ ] Pour lester l'imprimante, qui risquerait sinon de se renverser pendant les mouvements rapides
- [ ] Pour économiser du filament, les supports remplaçant les parties pleines de la pièce

> Chaque couche doit reposer sur la précédente : jusqu'à 45° environ, elle déborde un peu sans tomber. Un pont horizontal court entre deux appuis passe souvent sans support. Bien orienter la pièce sur le plateau réduit les supports, le temps et les marques.

## premiere-couche · single
Une impression se décolle du plateau au bout de quelques minutes et finit en « spaghettis ». Quelle cause vérifier en premier ?

- [x] La première couche : plateau propre et réglé, bonne distance buse-plateau, plateau à température
- [ ] La couleur du filament, les plastiques clairs adhérant moins bien que les plastiques foncés
- [ ] Le nom du fichier STL, qui ne doit contenir ni espace ni accent pour que l'impression tienne
- [ ] La luminosité de la pièce, l'imprimante ayant besoin d'obscurité pour bien fonctionner

> Une première couche bien écrasée et régulière fait la réussite d'une impression. Des traces de doigts suffisent à empêcher l'adhérence : on nettoie le plateau. Une bordure (brim) agrandit la surface de contact pour les pièces fines.

## gauchissement · single
Les coins d'une grande pièce en ABS se soulèvent pendant l'impression. Comment s'appelle ce défaut, et que faire ?

- [x] Le gauchissement (warping), dû au retrait du plastique qui refroidit : plateau chauffé, enceinte fermée, bordure
- [ ] Le filage (stringing), dû à un filament trop humide : sécher la bobine au soleil pendant plusieurs jours
- [ ] La sous-extrusion, due à une buse trop large : la remplacer par une buse de diamètre plus grand
- [ ] Le décalage de couches, dû à un fichier trop lourd : diviser l'objet en dix fichiers séparés

> En refroidissant, le plastique se rétracte : les couches du haut tirent sur celles du bas. Les courants d'air aggravent le phénomène. Le PLA y est moins sensible que l'ABS. Le filage, lui, laisse des fils fins entre les parties : on règle la rétraction et la température.

## orientation · single
Une pièce imprimée casse facilement le long de ses couches. Pourquoi l'orientation sur le plateau compte-t-elle ?

- [x] Les couches tiennent moins entre elles qu'en elles-mêmes : on oriente pour ne pas les séparer
- [ ] Les imprimantes impriment plus vite vers le nord, à cause du champ magnétique terrestre
- [ ] Le plastique est plus solide sur le bord du plateau qu'au centre, où il refroidit moins vite
- [ ] L'orientation ne change rien à la solidité ; elle ne joue que sur la couleur de la pièce

> Un crochet imprimé debout cassera net entre deux couches ; couché, ses filaments travailleront dans leur longueur. C'est une différence importante entre une pièce imprimée et une pièce moulée, homogène dans toutes les directions.

## securite-3d · multiple
Quelles précautions s'appliquent autour d'une imprimante 3D à fil ?

- [x] Ne pas toucher la buse : elle dépasse souvent 200 °C
- [x] Aérer la pièce, surtout pour l'ABS, qui dégage des fumées
- [x] Surveiller les premières couches et ne pas laisser d'imprimante sans contrôle pendant des heures
- [ ] Graisser la buse en marche pour éviter les bouchages
- [ ] Imprimer à 300 °C pour aller plus vite avec tous les plastiques

> Les imprimantes émettent des particules fines et des composés organiques volatils, en quantité variable selon le plastique. Les résines liquides, irritantes, demandent gants nitrile, lunettes et ventilation. Un détecteur de fumée près des machines est une bonne pratique.

## temps-masse · numeric
Une pièce demande 40 g de PLA, vendu 25 € la bobine de 1 kg. Combien coûte le plastique de cette pièce, en euros ?

= 1 ± 0,01 €

> 40 g = 0,04 kg ; 0,04 × 25 = 1 €. Le slicer indique la masse et la durée prévues avant l'impression. Le coût réel inclut aussi l'électricité, l'usure de la machine et les ratés : on compte souvent large.

## slicers-cloze · cloze
Complétez.

= Le logiciel qui découpe un modèle 3D en couches et produit le G-code s'appelle un {slicer ~compilateur ~navigateur}. Le format de maillage le plus échangé est le {STL ~SVG ~DOCX}. Un filament souple, comme du caoutchouc, est le {TPU ~PLA ~PETG}. La structure interne d'une pièce s'appelle le {remplissage ~support ~plateau}.

> PrusaSlicer, Cura et OrcaSlicer sont libres. Un fichier 3MF garde avec le modèle les réglages d'impression : pratique pour partager une pièce « prête à imprimer ».
