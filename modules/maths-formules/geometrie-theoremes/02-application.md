---
id: geometrie-theoremes-02
title: { fr: "Théorèmes de géométrie : appliquer" }
description: { fr: "Calculer des longueurs et des angles avec Pythagore, Thalès, Al-Kashi, la bissectrice, la somme des angles et l'angle inscrit" }
level: approfondissement
tags: [maths, bac, formules, géométrie]
---

## hypotenuse · numeric
![Triangle ABC rectangle en B, avec les côtés a égal à BC, b égal à AC (hypoténuse) et c égal à AB](figures/pythagore.svg)

$ABC$ est rectangle en $B$, avec $AB = 6$ et $BC = 8$. Calculez $AC$.

= 10

> $AC^2 = 36 + 64 = 100$, donc $AC = 10$ (triplet $3, 4, 5$ multiplié par $2$).

## cote · numeric
$ABC$ est rectangle en $B$, avec $AC = 13$ et $AB = 5$. Calculez $BC$.

= 12

> $BC^2 = AC^2 - AB^2 = 169 - 25 = 144$, donc $BC = 12$. Quand on cherche un côté de l'angle droit, on **soustrait**.

## reciproque-oui · single
Un triangle a pour côtés $5$, $12$ et $13$. Est-il rectangle ?

- [x] Oui, rectangle : l'angle droit est opposé au côté de longueur $13$
- [ ] Non, car les trois côtés sont différents
- [ ] Oui, rectangle : l'angle droit est opposé au côté de longueur $5$
- [ ] On ne peut pas savoir sans connaître les angles

> $5^2 + 12^2 = 25 + 144 = 169 = 13^2$ : la réciproque de Pythagore s'applique, avec le plus grand côté $13$ comme hypoténuse.

## reciproque-non · single
Un triangle a pour côtés $4$, $5$ et $6$. Est-il rectangle ?

- [x] Non : $4^2 + 5^2 = 41$ et $6^2 = 36$ sont différents
- [ ] Oui, car $4 + 5 > 6$
- [ ] Oui, car $4^2 + 6^2 = 52$
- [ ] Oui, car $4 + 5 + 6 = 15$

> Il faut tester le plus grand côté, $6$ : $4^2 + 5^2 = 41 \neq 36$. Le triangle existe (inégalité triangulaire $4 + 5 > 6$) mais n'est pas rectangle. Comme $36 < 41$, l'angle opposé à $6$ est aigu.

## thales-longueur · numeric
![Triangle ADE avec B sur le côté AD et C sur le côté AE, la droite BC étant parallèle à DE](figures/thales.svg)

Dans la figure, $(BC) \parallel (DE)$ avec $AB = 3$, $AD = 5$ et $AE = 10$. Calculez $AC$.

= 6

> $\dfrac{AB}{AD} = \dfrac{AC}{AE}$ donne $AC = \dfrac{AB \times AE}{AD} = \dfrac{3 \times 10}{5} = 6$. On peut aussi dire que le rapport de réduction est $\dfrac{3}{5}$ : $AC = \dfrac{3}{5} \times 10$.

## reciproque-thales-appli · single
$B \in [AD]$ et $C \in [AE]$, avec $AB = 2$, $AD = 5$, $AC = 3$ et $AE = 7{,}5$. Les droites $(BC)$ et $(DE)$ sont-elles parallèles ?

- [x] Oui, car $\dfrac{AB}{AD} = \dfrac{AC}{AE} = 0{,}4$
- [ ] Non, car $AB \neq AC$
- [ ] Non, car $AD \neq AE$
- [ ] On ne peut pas savoir sans mesurer l'angle $\widehat{A}$

> $\dfrac{2}{5} = 0{,}4$ et $\dfrac{3}{7{,}5} = 0{,}4$ : les rapports sont égaux et les points sont alignés dans le même ordre, donc la réciproque de Thalès donne $(BC) \parallel (DE)$. Avec $AE = 8$, on aurait $\dfrac{3}{8} = 0{,}375 \neq 0{,}4$ : pas de parallélisme.

## mediatrice-appli · numeric
$P$ est sur la médiatrice de $[AB]$ et $PA = 7$. Calculez $PB$.

= 7

> Un point de la médiatrice est équidistant des extrémités : $PB = PA = 7$.

## bissectrice-appli · numeric
![Triangle ABC avec la bissectrice de l'angle en A qui coupe le côté BC en D](figures/bissectrice.svg)

Dans le triangle $ABC$, $AB = 6$, $AC = 9$ et $BC = 10$. $(AD)$ est la bissectrice de $\widehat{A}$ avec $D \in [BC]$. Calculez $BD$.

= 4

> $\dfrac{BD}{DC} = \dfrac{AB}{AC} = \dfrac{6}{9} = \dfrac{2}{3}$ : $BD$ et $DC$ sont dans le rapport $2 : 3$ et $BD + DC = 10$. Donc $BD = \dfrac{2}{5} \times 10 = 4$ et $DC = 6$.

## al-kashi-cote · numeric
![Triangle ABC avec l'angle en A marqué, a égal à BC, b égal à AC et c égal à AB](figures/alkashi.svg)

Dans le triangle $ABC$, $AC = 5$, $AB = 8$ et $\widehat{A} = 60^\circ$. Calculez $BC$.

= 7

> $a^2 = 5^2 + 8^2 - 2 \times 5 \times 8 \times \cos 60^\circ = 25 + 64 - 80 \times \dfrac{1}{2} = 49$, donc $BC = 7$.

## al-kashi-angle · numeric
Dans le triangle $ABC$, $BC = 7$, $AC = 5$ et $AB = 8$. Donnez la mesure de $\widehat{A}$ en degrés.

= 60

> $\cos\widehat{A} = \dfrac{b^2 + c^2 - a^2}{2bc} = \dfrac{25 + 64 - 49}{80} = \dfrac{40}{80} = \dfrac{1}{2}$, donc $\widehat{A} = 60^\circ$.

## somme-angles-appli · numeric
Dans un triangle $ABC$, $\widehat{A} = 50^\circ$ et $\widehat{B} = 60^\circ$. Donnez la mesure de $\widehat{C}$ en degrés.

= 70

> $\widehat{C} = 180 - 50 - 60 = 70$.

## alternes-appli · numeric
![Deux droites parallèles d et d' coupées par une sécante en M et N, avec deux angles alternes-internes marqués](figures/alternes-internes.svg)

Les droites $(d)$ et $(d')$ sont parallèles. L'angle marqué en $M$ mesure $65^\circ$. Donnez la mesure de l'angle marqué en $N$, en degrés.

= 65

> Les angles alternes-internes sont égaux : $65^\circ$. L'angle supplémentaire, de l'autre côté de la sécante, mesurerait $180 - 65 = 115^\circ$.

## inscrit-appli · numeric
![Cercle de centre O avec trois points A, B et C sur le cercle ; l'angle inscrit en C et l'angle au centre en O interceptent le même arc AB](figures/angle-inscrit.svg)

Dans la figure, $\widehat{AOB} = 100^\circ$. Donnez la mesure de l'angle inscrit $\widehat{ACB}$ en degrés.

= 50

> $\widehat{ACB} = \dfrac{1}{2}\,\widehat{AOB} = 50^\circ$.

## inscrit-inverse · numeric
Dans la même figure, $\widehat{ACB} = 35^\circ$. Donnez la mesure de l'angle au centre $\widehat{AOB}$ en degrés.

= 70

> L'angle au centre est le **double** de l'angle inscrit : $2 \times 35 = 70$.
