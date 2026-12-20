---
id: geometrie-theoremes-01
title: { fr: "Théorèmes de géométrie : reconnaître l'énoncé" }
description: { fr: "Pythagore, Thalès, leurs réciproques, médiatrice, bissectrice, Al-Kashi, somme des angles, angles alternes-internes, angle inscrit" }
level: bases
tags: [maths, bac, formules, géométrie]
---

## pythagore · single
![Triangle ABC rectangle en B, avec les côtés a égal à BC, b égal à AC (hypoténuse) et c égal à AB](figures/pythagore.svg)

Le triangle $ABC$ est rectangle en $B$. Quelle égalité est vraie ?

- [x] $AC^2 = AB^2 + BC^2$
- [ ] $AB^2 = AC^2 + BC^2$
- [ ] $AC = AB + BC$
- [ ] $AC^2 = AB^2 - BC^2$

> Le carré de l'**hypoténuse** (le côté opposé à l'angle droit, ici $[AC]$) est égal à la somme des carrés des deux autres côtés. L'hypoténuse est toujours le plus long côté : $AC = AB + BC$ est impossible (inégalité triangulaire).

## thales · single
![Triangle ADE avec B sur le côté AD et C sur le côté AE, la droite BC étant parallèle à DE](figures/thales.svg)

Dans le triangle $ADE$, $B \in [AD]$, $C \in [AE]$ et $(BC) \parallel (DE)$. Quelle égalité est vraie ?

- [x] $\dfrac{AB}{AD} = \dfrac{AC}{AE} = \dfrac{BC}{DE}$
- [ ] $\dfrac{AB}{AD} = \dfrac{AE}{AC}$
- [ ] $\dfrac{AB}{AD} = \dfrac{AC}{CE}$
- [ ] $\dfrac{AB}{DE} = \dfrac{AC}{BC}$

> Les longueurs des côtés du petit triangle $ABC$ sont proportionnelles à celles du grand triangle $ADE$, **terme à terme** : $AB$ avec $AD$, $AC$ avec $AE$, $BC$ avec $DE$. On met toujours les segments issus de $A$ au même niveau, en partant du sommet $A$.

## reciproque-pythagore · single
Dans un triangle $ABC$, on a $AC^2 = AB^2 + BC^2$. Que peut-on conclure ?

- [x] Le triangle $ABC$ est rectangle en $B$
- [ ] Le triangle $ABC$ est rectangle en $A$
- [ ] Le triangle $ABC$ est rectangle en $C$
- [ ] Le triangle $ABC$ est isocèle en $B$

> Réciproque de Pythagore : si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle, et l'angle droit est au sommet **opposé** au plus grand côté. $[AC]$ est opposé à $B$ : l'angle droit est en $B$.

## reciproque-thales · single
Dans un triangle $ADE$, $B \in [AD]$ et $C \in [AE]$ vérifient $\dfrac{AB}{AD} = \dfrac{AC}{AE}$. Que peut-on conclure ?

- [x] $(BC) \parallel (DE)$
- [ ] $(BC) \perp (DE)$
- [ ] $BC = DE$
- [ ] $(AB) \parallel (DE)$

> Réciproque de Thalès : l'égalité des rapports, avec les points alignés **dans le même ordre** ($B \in [AD]$ et $C \in [AE]$), prouve le parallélisme des droites $(BC)$ et $(DE)$. Thalès *direct* part du parallélisme ; sa réciproque l'établit.

## mediatrice · single
![Segment AB de milieu M, droite perpendiculaire en M et point P de cette droite relié à A et à B](figures/mediatrice.svg)

$P$ appartient à la médiatrice de $[AB]$. Quelle égalité est vraie ?

- [x] $PA = PB$
- [ ] $PA = AB$
- [ ] $PM = AB$
- [ ] $PA + PB = AB$

> Tout point de la médiatrice est **équidistant** des extrémités du segment. Réciproquement, un point équidistant de $A$ et $B$ est sur la médiatrice. $PA + PB = AB$ n'arrive que si $P$ est sur le segment.

## bissectrice · single
![Triangle ABC avec la bissectrice de l'angle en A qui coupe le côté BC en D](figures/bissectrice.svg)

Dans le triangle $ABC$, $(AD)$ est la bissectrice de l'angle $\widehat{A}$, avec $D \in [BC]$. Quelle égalité est vraie ?

- [x] $\dfrac{BD}{DC} = \dfrac{AB}{AC}$
- [ ] $\dfrac{BD}{DC} = \dfrac{AC}{AB}$
- [ ] $\dfrac{BD}{DC} = \dfrac{AB}{BC}$
- [ ] $BD = DC$

> La bissectrice partage le côté opposé en deux segments proportionnels aux côtés adjacents : $D$ est plus proche du sommet dont le côté adjacent est le plus court. $BD = DC$ n'est vrai que si $AB = AC$ (triangle isocèle en $A$).

## al-kashi · single
![Triangle ABC avec l'angle en A marqué, a égal à BC, b égal à AC et c égal à AB](figures/alkashi.svg)

Dans le triangle $ABC$, avec $a = BC$, $b = AC$ et $c = AB$, quelle égalité est vraie ?

- [x] $a^2 = b^2 + c^2 - 2bc\cos\widehat{A}$
- [ ] $a^2 = b^2 + c^2 + 2bc\cos\widehat{A}$
- [ ] $a^2 = b^2 + c^2 - 2bc$
- [ ] $a^2 = b^2 + c^2 - 2bc\cos\widehat{B}$

> Théorème d'Al-Kashi : le carré d'un côté est la somme des carrés des deux autres, **moins** le double de leur produit par le cosinus de l'angle **compris** entre eux. Le côté $a$ est opposé à l'angle $\widehat{A}$, qui est compris entre $b$ et $c$.

## al-kashi-droit · single
Que devient la formule d'Al-Kashi $a^2 = b^2 + c^2 - 2bc\cos\widehat{A}$ quand $\widehat{A} = 90^\circ$ ?

- [x] $a^2 = b^2 + c^2$
- [ ] $a^2 = b^2 + c^2 - 2bc$
- [ ] $a^2 = b^2 - c^2$
- [ ] $a = b + c$

> $\cos 90^\circ = 0$ : le terme correctif disparaît, et on retrouve le théorème de Pythagore, qui est donc un cas particulier d'Al-Kashi. Si $\widehat{A}$ est aigu, $a^2 < b^2 + c^2$ ; s'il est obtus, $a^2 > b^2 + c^2$.

## angles-triangle · single
Quelle est la somme des angles intérieurs d'un triangle ?

- [x] $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$
- [ ] $\widehat{A} + \widehat{B} + \widehat{C} = 360^\circ$
- [ ] $\widehat{A} + \widehat{B} + \widehat{C} = 90^\circ$
- [ ] $\widehat{A} + \widehat{B} + \widehat{C} = 270^\circ$

> Toujours $180^\circ$, pour tout triangle. Les $360^\circ$ sont ceux d'un **quadrilatère**, ou d'un tour complet.

## alternes-internes · single
![Deux droites parallèles d et d' coupées par une sécante en M et N, avec deux angles alternes-internes marqués](figures/alternes-internes.svg)

Les droites $(d)$ et $(d')$ sont parallèles et coupées par une sécante. Que peut-on dire des deux angles marqués ?

- [x] Ils sont égaux
- [ ] Ils sont supplémentaires (somme de $180^\circ$)
- [ ] Ils sont complémentaires (somme de $90^\circ$)
- [ ] L'un est le double de l'autre

> Deux droites parallèles coupées par une sécante forment des angles **alternes-internes** égaux : de part et d'autre de la sécante, entre les deux droites. Réciproquement, des angles alternes-internes égaux prouvent le parallélisme.

## angle-inscrit · single
![Cercle de centre O avec trois points A, B et C sur le cercle ; l'angle inscrit en C et l'angle au centre en O interceptent le même arc AB](figures/angle-inscrit.svg)

Sur un cercle de centre $O$, l'angle inscrit $\widehat{ACB}$ et l'angle au centre $\widehat{AOB}$ interceptent le même arc $AB$. Quelle égalité est vraie ?

- [x] $\widehat{ACB} = \dfrac{1}{2}\,\widehat{AOB}$
- [ ] $\widehat{AOB} = \dfrac{1}{2}\,\widehat{ACB}$
- [ ] $\widehat{ACB} = \widehat{AOB}$
- [ ] $\widehat{ACB} + \widehat{AOB} = 180^\circ$

> L'angle inscrit est la **moitié** de l'angle au centre qui intercepte le même arc. Si $\widehat{AOB} = 120^\circ$, alors $\widehat{ACB} = 60^\circ$.

## thales-direct-reciproque · single
Quelle est la différence entre le théorème de Thalès et sa réciproque ?

- [x] Thalès part du parallélisme pour obtenir des rapports égaux ; la réciproque part des rapports égaux pour démontrer le parallélisme
- [ ] Thalès sert aux angles, sa réciproque aux longueurs
- [ ] Il n'y a pas de différence : les deux énoncés sont identiques
- [ ] Thalès s'applique aux triangles rectangles, sa réciproque à tous les triangles

> Même chose pour Pythagore : le théorème **calcule** une longueur dans un triangle rectangle ; la réciproque **prouve** qu'un triangle est rectangle. Pour démontrer un parallélisme ou un angle droit, on utilise donc les réciproques.

## demontrer-rectangle · single
Comment démontre-t-on qu'un triangle de côtés connus est rectangle ?

- [x] On compare le carré du plus grand côté à la somme des carrés des deux autres (réciproque de Pythagore)
- [ ] On vérifie que les trois côtés sont différents
- [ ] On vérifie que le plus grand côté est le double du plus petit
- [ ] On calcule la somme des trois côtés

> Il faut une **égalité** : $AC^2 = AB^2 + BC^2$. Si elle est fausse, le triangle n'est pas rectangle (la contraposée). Pour $4, 5, 6$ : $4^2 + 5^2 = 41 \neq 36 = 6^2$.
