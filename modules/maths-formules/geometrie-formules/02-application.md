---
id: geometrie-formules-02
title: { fr: "Distances, aires et volumes : appliquer les formules" }
description: { fr: "Calculs numériques de distance, de milieu, d'aire et de volume" }
level: approfondissement
tags: [maths, bac, formules, géométrie]
---

## distance-1 · numeric
Dans un repère orthonormé, calculez $AB$ pour $A(1\,;2)$ et $B(4\,;6)$.

= 5

> $AB = \sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$ (triplet pythagoricien $3, 4, 5$).

## distance-2 · numeric
Dans un repère orthonormé, calculez $AB$ pour $A(-2\,;3)$ et $B(4\,;-5)$.

= 10

> $x_B - x_A = 6$ et $y_B - y_A = -8$ : $AB = \sqrt{36 + 64} = \sqrt{100} = 10$. Le signe moins disparaît dans le carré : $(-8)^2 = 64$.

## milieu-1 · single
Quelles sont les coordonnées du milieu de $[AB]$ avec $A(2\,;-1)$ et $B(6\,;5)$ ?

- [x] $(4\,;2)$
- [ ] $(8\,;4)$
- [ ] $(2\,;3)$
- [ ] $(4\,;3)$

> $\dfrac{2 + 6}{2} = 4$ et $\dfrac{-1 + 5}{2} = 2$. $(8\,;4)$ est la somme sans division ; $(2\,;3)$ est la moitié des écarts.

## milieu-2 · single
$M(4\,;2)$ est le milieu de $[AB]$ et $A(1\,;3)$. Quelles sont les coordonnées de $B$ ?

- [x] $(7\,;1)$
- [ ] $(2{,}5\,;2{,}5)$
- [ ] $(3\,;-1)$
- [ ] $(5\,;-1)$

> $x_M = \dfrac{x_A + x_B}{2}$ donne $x_B = 2x_M - x_A = 8 - 1 = 7$ ; de même $y_B = 2 \times 2 - 3 = 1$. $(2{,}5\,;2{,}5)$ est le milieu de $[AM]$.

## rectangle · numeric
Calculez l'aire d'un rectangle de longueur $7$ et de largeur $3$.

= 21

> $7 \times 3 = 21$ (son périmètre serait $2 \times 10 = 20$).

## triangle · numeric
Calculez l'aire d'un triangle de base $6$ et de hauteur $4$.

= 12

> $\dfrac{6 \times 4}{2} = 12$.

## triangle-repere · numeric
Dans un repère orthonormé, $A(0\,;0)$, $B(3\,;0)$ et $C(0\,;4)$. Calculez l'aire du triangle $ABC$.

= 6

> Le triangle est rectangle en $A$ : base $AB = 3$, hauteur $AC = 4$, aire $\dfrac{3 \times 4}{2} = 6$. Son hypoténuse vaut $BC = \sqrt{9 + 16} = 5$.

## disque-3 · numeric
Calculez l'aire d'un disque de rayon $3$. Donnez une valeur approchée à $0{,}001$ près.

= 28,274 ± 0,001

> $\pi \times 3^2 = 9\pi \approx 28{,}274$.

## disque-diametre · numeric
Calculez l'aire d'un disque de diamètre $10$. Donnez une valeur approchée à $0{,}001$ près.

= 78,540 ± 0,001

> Le rayon est la moitié du diamètre : $r = 5$ et $A = 25\pi \approx 78{,}540$. Prendre $r = 10$ donnerait $100\pi$, quatre fois trop.

## cube · numeric
Calculez le volume d'un cube d'arête $3$.

= 27

> $3^3 = 27$.

## pave · numeric
Calculez le volume d'un pavé droit de dimensions $2$, $3$ et $4$.

= 24

> $2 \times 3 \times 4 = 24$.

## cylindre · numeric
Calculez le volume d'un cylindre de rayon $2$ et de hauteur $5$. Donnez une valeur approchée à $0{,}001$ près.

= 62,832 ± 0,001

> $\pi \times 2^2 \times 5 = 20\pi \approx 62{,}832$.

## double-arete · single
On double l'arête d'un cube. Par combien son volume est-il multiplié ?

- [x] $8$
- [ ] $2$
- [ ] $4$
- [ ] $6$

> $(2a)^3 = 8a^3$. Le facteur $4$ est celui de l'aire d'une face : $(2a)^2 = 4a^2$.

## double-hauteur · single
Un cylindre a pour volume $V$. On double sa hauteur sans changer son rayon. Que devient son volume ?

- [x] $2V$
- [ ] $4V$
- [ ] $V + 2$
- [ ] Il ne change pas

> $V = \pi r^2 h$ est proportionnel à $h$ : $\pi r^2 (2h) = 2V$. En doublant le **rayon** (sans changer $h$), on aurait $4V$.
