---
id: fablab-souder-cabler
title: { fr: "Souder et câbler" }
description: { fr: "Câbler une LED avec sa résistance (schéma), sens de la LED, plaque d'essai, multimètre, fer à souder et sécurité, étain avec ou sans plomb, bonne soudure et soudure sèche, dessouder, court-circuit" }
level: bases
tags: [fablab, technologie, électronique, lycée]
---

## schema-led · single
Sur ce schéma, une LED est branchée sur la broche 13 d'une carte. À quoi sert le composant A ?

![Schéma électrique : la broche 13 d'une carte est reliée à un composant en zigzag (A), puis au côté + d'une diode qui émet de la lumière (B), dont le côté − revient à la broche GND de la carte](figures/led.svg)

- [x] Une résistance : elle limite le courant, qui sinon pourrait abîmer la LED et la broche
- [ ] Un interrupteur : il allume et éteint la LED quand on appuie sur la carte
- [ ] Une pile : elle fournit l'énergie quand la carte n'est pas branchée au port
- [ ] Un fusible décoratif : il ne sert à rien, mais rend le schéma plus lisible

> Sous 5 V, une LED rouge (environ 2 V) parcourue par 20 mA demande (5 − 2) / 0,02 = 150 Ω ; on prend souvent 220 Ω, valeur courante. B est la LED : les flèches représentent la lumière émise. L'ordre résistance-LED ou LED-résistance n'a pas d'importance, tant que la résistance est dans la boucle.

## sens-led · single
Comment repère-t-on le sens de branchement d'une LED ?

- [x] La patte la plus longue est l'anode (+) ; la cathode (−) est du côté du méplat
- [ ] Le sens n'a aucune importance : une LED s'allume dans les deux sens, comme une ampoule
- [ ] La patte rouge est le + et la patte noire le −, comme pour les câbles d'une pile
- [ ] On la branche au hasard, puis on la secoue jusqu'à ce qu'elle finisse par s'allumer

> Une LED est une diode : le courant ne passe que dans un sens. Branchée à l'envers, elle reste éteinte (sans dommage aux faibles tensions). Sur un schéma, le triangle pointe vers la barre, côté cathode.

## meme-rangee · single
Sur une plaque d'essai, un élève plante les deux pattes d'une résistance dans la même rangée de cinq trous. Que se passe-t-il ?

- [x] Les deux pattes sont reliées par la plaque : la résistance est court-circuitée
- [ ] La résistance fonctionne deux fois mieux, car le courant la traverse dans les deux sens
- [ ] La résistance chauffe jusqu'à fondre, car la plaque lui envoie toute la tension
- [ ] Rien de particulier : la position des pattes sur la plaque n'a aucune influence

> Dans une rangée, les cinq trous sont reliés par une lame métallique cachée. Un composant doit enjamber deux rangées différentes pour que le courant le traverse. Erreur fréquente : si la LED s'allume trop fort ou pas du tout, vérifier les rangées avant tout.

## multimetre · single
Avec un multimètre, comment mesure-t-on la tension aux bornes d'une LED allumée ?

- [x] En voltmètre, une pointe de chaque côté de la LED, en parallèle, sans rien débrancher
- [ ] En ampèremètre, en coupant le circuit pour y insérer l'appareil en série
- [ ] En ohmmètre, le circuit restant alimenté, pour lire la tension en ohms
- [ ] En touchant la LED avec une seule pointe, l'autre étant tenue dans la main

> Le courant, lui, se mesure en série, circuit ouvert. Une mesure de résistance ou de continuité (le « bip ») se fait circuit hors tension. Mal régler le calibre ou le mode peut endommager l'appareil, surtout en ampèremètre.

## fer-securite · multiple
Quelles règles de sécurité s'appliquent au fer à souder ?

- [x] Toujours reposer le fer sur son support, jamais sur la table
- [x] Souder dans un endroit ventilé, ou sous une aspiration, pour ne pas respirer les fumées du flux
- [x] Porter des lunettes, l'étain chaud pouvant gicler
- [ ] Vérifier la température de la panne en la touchant brièvement du doigt
- [ ] Souffler fort sur la soudure pour la refroidir plus vite

> La panne atteint couramment 300 à 400 °C. Les fumées viennent surtout du flux (colophane), irritant pour les voies respiratoires. On ne touche pas la panne, on se lave les mains après avoir manipulé de l'étain, et on éteint le fer en partant.

## etain · single
Pourquoi utilise-t-on de plus en plus de l'étain sans plomb ?

- [x] Le plomb est toxique ; une directive européenne l'a retiré de la plupart des appareils
- [ ] L'étain sans plomb fond plus bas, ce qui le rend bien plus facile à utiliser
- [ ] Le plomb conduit mal l'électricité, ce qui empêchait les circuits de fonctionner
- [ ] L'étain au plomb est radioactif, ce qui faussait les mesures des multimètres

> L'étain sans plomb (étain, argent, cuivre) fond vers 217 à 220 °C, contre 183 °C pour l'alliage étain-plomb classique : il demande un fer un peu plus chaud et coule moins facilement. La directive européenne RoHS limite le plomb dans les équipements électriques depuis 2006.

## bonne-soudure · single
À quoi ressemble une bonne soudure d'une patte de composant sur un circuit ?

- [x] Un petit cône brillant et lisse, qui mouille bien la pastille et la patte, comme un petit volcan
- [ ] Une grosse boule d'étain qui recouvre la patte et déborde sur les pastilles voisines
- [ ] Une couche d'étain mate et granuleuse, posée sur la patte sans toucher la pastille
- [ ] Une goutte d'étain posée sur la panne, puis déposée d'un coup sur la patte froide

> On chauffe ensemble la pastille et la patte une ou deux secondes, puis on apporte l'étain sur elles, pas sur la panne. Une soudure mate ou en boule est souvent une « soudure sèche », qui conduit mal ; une boule qui touche la pastille voisine crée un pont, donc un court-circuit.

## dessouder · single
On a soudé un composant au mauvais endroit. Comment le retirer proprement ?

- [x] Aspirer l'étain fondu avec une pompe à dessouder, ou l'absorber avec une tresse
- [ ] Arracher le composant d'un coup sec avec une pince, sans chauffer la soudure
- [ ] Verser de l'eau froide sur la soudure, qui se fissure et libère le composant
- [ ] Couper la carte en deux autour du composant avec une scie à métaux

> La tresse, imprégnée de flux, boit l'étain par capillarité quand on la chauffe avec le fer. Il faut aller vite pour ne pas décoller les pastilles du circuit, fragiles quand on chauffe trop longtemps.

## court-circuit · single
Qu'est-ce qu'un court-circuit, et pourquoi est-il dangereux ?

- [x] Le courant passe par un chemin sans résistance : il devient très fort, chauffe et détruit
- [ ] Un circuit trop court pour fonctionner, qu'il faut rallonger avec un fil supplémentaire
- [ ] Une coupure du courant, qui laisse les composants sans énergie, sans aucun danger
- [ ] Un circuit qui fonctionne plus vite que prévu, ce qui use les composants trop tôt

> Relier directement + et − d'une batterie, par exemple, peut la faire chauffer violemment ; les batteries au lithium peuvent même prendre feu. Vérifier le câblage avant de mettre sous tension, et utiliser des alimentations protégées.

## cablage-cloze · cloze
Compléter.

= La résistance d'une LED limite le {courant ~bruit ~poids}. La patte la plus longue d'une LED est l'{anode ~cathode ~antenne}. Une tension se mesure en {parallèle ~série ~boucle}.

> Bien câbler, c'est vérifier avant d'alimenter.
