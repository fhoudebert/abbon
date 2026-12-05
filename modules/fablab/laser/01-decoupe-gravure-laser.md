---
id: laser-01
title: { fr: "Découpe et gravure laser" }
description: { fr: "Laser CO₂ et laser à diode, découpe vectorielle et gravure matricielle, puissance et vitesse, matériaux autorisés et interdits (PVC, ABS, polycarbonate), trait de coupe, assemblages, incendie, aspiration, lunettes, mise au point" }
level: bases
tags: [fablab, découpe laser, sécurité]
---

## principe · single
Comment une découpeuse laser coupe-t-elle une planche de contreplaqué ?

- [x] Un faisceau très concentré chauffe le matériau jusqu'à le vaporiser ou le brûler, le long du tracé
- [ ] Une petite lame de diamant, guidée par le laser, scie le bois en suivant le tracé lumineux
- [ ] Le laser aimante le bois, qui se casse proprement le long des lignes du dessin
- [ ] Un jet d'eau très fin, visé par un laser, découpe le bois en suivant le dessin

> Une lentille concentre le faisceau en un point minuscule : la mise au point (distance de la lentille au matériau) est essentielle. Un souffle d'air chasse fumées et flammes. On règle puissance et vitesse : trop de puissance carbonise les bords, trop de vitesse ne traverse pas.

## co2-diode · single
Quelle différence entre un laser CO₂ et un laser à diode, courant sur les petites machines ?

- [x] Le CO₂ (infrarouge) coupe bois, carton et acrylique clair ; la diode, plus faible, peine sur le clair
- [ ] Le laser CO₂ ne fait que graver, alors que la diode découpe tous les métaux jusqu'à un centimètre d'épaisseur
- [ ] Ce sont deux noms du même appareil : CO₂ est la marque, diode le nom générique de la technologie
- [ ] Le laser à diode fonctionne au gaz carbonique, et le laser CO₂ avec une petite pile électrique

> Le CO₂ émet vers 10,6 micromètres, une lumière absorbée par le bois, le papier ou l'acrylique, même transparent. Une diode émet souvent du bleu (environ 450 nm), qui traverse les matériaux clairs ou transparents. Aucun de ces lasers de fablab ne coupe vraiment le métal.

## decoupe-gravure · single
Quelle différence entre découper et graver au laser ?

- [x] Découper : suivre un tracé et traverser ; graver : balayer la surface ligne par ligne
- [ ] Découper : on utilise un laser rouge ; graver : on change la lentille pour un laser vert plus puissant
- [ ] Découper : la machine fonctionne sans aspiration ; graver : l'aspiration est obligatoire
- [ ] Il n'y a aucune différence : c'est le même réglage, seul le nom change selon le matériau

> On peut aussi marquer un trait fin (gravure vectorielle) à faible puissance. La gravure matricielle, comme une imprimante, reproduit photos et textes en nuances. Elle prend souvent bien plus de temps que la découpe.

## interdits · multiple
Lesquels de ces matériaux ne doivent jamais passer dans une découpeuse laser ?

- [x] Le PVC et le vinyle (faux cuir compris)
- [x] L'ABS
- [x] Le polycarbonate épais
- [ ] Le contreplaqué de bouleau
- [ ] Le carton

> Le PVC et le vinyle dégagent du chlore, toxique et corrosif : il ronge l'optique et la mécanique de la machine. L'ABS fond et dégage du cyanure d'hydrogène. Le polycarbonate absorbe mal la découpe, noircit et peut s'enflammer. Règle d'or : ne jamais couper un matériau dont on ignore la composition.

## autorises · single
Lequel de ces matériaux figure sur la liste des matériaux autorisés de la plupart des fablabs ?

- [x] Le PMMA (acrylique, ou « Plexiglas »), qui se coupe avec des bords lisses et brillants
- [ ] Le PVC transparent, qui ressemble à l'acrylique et se coupe exactement de la même façon
- [ ] Le Teflon, apprécié pour ses surfaces glissantes et sa grande résistance à la chaleur
- [ ] La fibre de carbone, très solide, utilisée pour les pièces de drones et de vélos

> Bois massif fin, contreplaqué, MDF adapté, carton, papier, cuir naturel, feutre de laine selon les labs, acrylique coulé : la liste dépend de chaque machine et doit être affichée. Attention, certaines plaques qui ressemblent à de l'acrylique sont en PVC ou en styrène : on vérifie la fiche du fournisseur.

## surveillance · single
Pourquoi ne doit-on jamais s'éloigner d'une découpeuse laser en marche ?

- [x] Une flamme peut naître à tout moment sur le matériau ; non surveillée, elle peut détruire la machine et le local
- [ ] Parce que la machine s'arrête automatiquement dès que personne ne regarde, ce qui gâche le matériau
- [ ] Parce que le laser peut traverser le capot fermé et blesser une personne dans une autre pièce
- [ ] Parce que le logiciel exige un clic toutes les trente secondes pour poursuivre la découpe

> Une petite flamme qui suit la tête est courante ; une flamme qui persiste impose d'arrêter la machine et, si besoin, d'utiliser l'extincteur adapté (souvent au CO₂). Aspiration et soufflage d'air doivent fonctionner. On ne laisse pas non plus de chutes accumulées sous la grille.

## lunettes · single
Le capot de la découpeuse laser CO₂ du fablab a une fenêtre teintée. À quoi sert-elle ?

- [x] À filtrer le rayonnement : capot fermé, aucun faisceau dangereux ne doit sortir de la machine
- [ ] À décorer la machine : la couleur est choisie par le fabricant pour reconnaître son modèle de loin
- [ ] À empêcher les élèves de voir la découpe, pour qu'ils ne copient pas les dessins des autres
- [ ] À rien : on peut tout aussi bien ouvrir le capot pendant la découpe pour mieux observer

> On n'ouvre jamais le capot pendant la découpe, et l'on ne désactive pas ses sécurités. Les machines ouvertes, comme beaucoup de lasers à diode, exigent des lunettes adaptées à la longueur d'onde du laser, et un environnement protégé : le faisceau réfléchi peut abîmer les yeux.

## kerf · single
Une boîte à encoches, dessinée aux cotes exactes, ne tient pas : les pièces flottent. Pourquoi ?

- [x] Le laser enlève une fine épaisseur de matière (le trait de coupe, ou « kerf ») qu'il faut compenser dans le dessin
- [ ] Le bois a gonflé avec la chaleur du laser, puis s'est rétracté en refroidissant pendant la découpe
- [ ] Le logiciel arrondit toujours les cotes au centimètre près, quels que soient les réglages choisis
- [ ] Le contreplaqué est toujours plus fin que l'épaisseur indiquée sur l'étiquette du fournisseur

> Le trait de coupe fait souvent 0,1 à 0,3 mm selon la machine, le matériau et la mise au point. On le mesure sur une petite éprouvette avant la pièce finale. L'épaisseur réelle des plaques varie aussi : on la mesure au pied à coulisse. Des générateurs en ligne créent des boîtes à encoches adaptées.

## puissance-vitesse · single
Une découpe ne traverse pas complètement un contreplaqué de 3 mm. Quel réglage essayer d'abord ?

- [x] Réduire la vitesse ou augmenter la puissance, après avoir vérifié la mise au point
- [ ] Augmenter la vitesse, pour que le laser chauffe davantage le bois à chaque passage
- [ ] Mouiller le bois, pour que la vapeur aide le laser à traverser la planche plus vite
- [ ] Retourner la planche et découper la face cachée sans changer aucun réglage

> Le plus efficace est souvent une mise au point correcte et une planche bien à plat. On peut aussi faire deux passages. On teste sur une chute, et l'on note les bons réglages pour chaque matériau dans la documentation du fablab.

## fumees · single
Pourquoi une découpeuse laser doit-elle toujours être reliée à une aspiration en fonctionnement ?

- [x] Les fumées contiennent des particules et des gaz irritants ou toxiques, et salissent les lentilles et miroirs
- [ ] Parce que l'aspiration refroidit le tube laser, qui exploserait sinon au bout de quelques secondes
- [ ] Parce que l'aspiration maintient la planche en place, comme une ventouse, pendant la découpe
- [ ] Parce que la loi interdit le moindre bruit de machine dans un établissement scolaire

> Même le bois ou le carton produisent des fumées nocives à respirer. Le tube CO₂ est refroidi à part, souvent par un circuit d'eau. Des lentilles encrassées diminuent la puissance et peuvent se fissurer : on les nettoie selon la procédure du fabricant.

## logiciels · cloze
Complétez.

= Pour dessiner les pièces en vectoriel avec un logiciel libre, on peut utiliser {Inkscape ~GIMP ~Audacity}. Une plaque de contreplaqué est découpée en suivant des {tracés ~pixels ~couches}. Pour graver une photo, la machine travaille en mode {matriciel ~vectoriel ~découpe}. LaserGRBL est un logiciel libre qui pilote surtout les lasers à {diode ~CO₂ ~fibre}.

> Chaque machine a son logiciel de préparation (souvent celui du fabricant, ou LightBurn, payant). On y attribue à chaque couleur de trait une opération, une puissance, une vitesse et un ordre : gravures d'abord, découpes intérieures ensuite, contour extérieur en dernier.
