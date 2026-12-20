---
id: geometrie-formules-01
title: { fr: "Distances, aires et volumes : reconnaître la formule" }
description: { fr: "Distance, milieu, aires du rectangle, du triangle et du disque, volumes du cube, du pavé droit et du cylindre" }
level: bases
tags: [maths, bac, formules, géométrie]
---

## distance · single
![Repère orthonormé avec deux points A et B et le triangle rectangle formé par les écarts d'abscisses et d'ordonnées](figures/repere-distance.svg)

Dans un repère orthonormé, quelle est la distance $d = AB$ entre $A(x_1\,;y_1)$ et $B(x_2\,;y_2)$ ?

- [x] $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
- [ ] $d = (x_2 - x_1)^2 + (y_2 - y_1)^2$
- [ ] $d = \sqrt{(x_2 + x_1)^2 + (y_2 + y_1)^2}$
- [ ] $d = \sqrt{x_2 - x_1} + \sqrt{y_2 - y_1}$

> C'est le théorème de Pythagore dans le triangle rectangle de la figure : les côtés de l'angle droit mesurent $|x_2 - x_1|$ et $|y_2 - y_1|$, l'hypoténuse est $AB$. Sans la racine, on obtient $AB^2$ ; avec des sommes, ce n'est plus une distance.

## milieu · single
Quelles sont les coordonnées du milieu $M$ du segment $[AB]$ ?

- [x] $M\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$
- [ ] $M\left(\dfrac{x_B - x_A}{2}\,;\dfrac{y_B - y_A}{2}\right)$
- [ ] $M\left(x_A + x_B\,;y_A + y_B\right)$
- [ ] $M\left(\dfrac{x_A + y_A}{2}\,;\dfrac{x_B + y_B}{2}\right)$

> On prend la **moyenne** des abscisses et la moyenne des ordonnées. Le milieu de $[AB]$ avec $A(2\,;-1)$ et $B(6\,;5)$ est $M(4\,;2)$. Les écarts $x_B - x_A$ servent à la distance, pas au milieu.

## aire-rectangle · single
Quelle est l'aire d'un rectangle de longueur $L$ et de largeur $l$ ?

- [x] $A = L \times l$
- [ ] $A = 2(L + l)$
- [ ] $A = L + l$
- [ ] $A = \dfrac{L \times l}{2}$

> $2(L + l)$ est le **périmètre**. Une aire s'exprime en unités carrées (m², cm²…).

## aire-triangle · single
![Triangle avec sa base b et sa hauteur h tracée en pointillés](figures/triangle-hauteur.svg)

Quelle est l'aire d'un triangle de base $b$ et de hauteur $h$ ?

- [x] $A = \dfrac{b \times h}{2}$
- [ ] $A = b \times h$
- [ ] $A = \dfrac{b + h}{2}$
- [ ] $A = \dfrac{b \times h}{3}$

> Un triangle est la moitié d'un rectangle (ou d'un parallélogramme) de même base et de même hauteur. La hauteur est **perpendiculaire** à la base, comme le montre la figure ; ce n'est pas un côté oblique. Le facteur $\dfrac{1}{3}$ est celui du volume d'une pyramide ou d'un cône.

## aire-disque · single
Quelle est l'aire d'un disque de rayon $r$ ?

- [x] $A = \pi r^2$
- [ ] $A = 2\pi r$
- [ ] $A = \pi r$
- [ ] $A = \pi d^2$

> $2\pi r$ est le **périmètre** du cercle. $\pi d^2$ est faux : avec le diamètre $d = 2r$, l'aire vaut $\dfrac{\pi d^2}{4}$.

## volume-cube · single
Quel est le volume d'un cube d'arête $a$ ?

- [x] $V = a^3$
- [ ] $V = a^2$
- [ ] $V = 3a$
- [ ] $V = 6a^2$

> $6a^2$ est l'aire totale des six faces. $a^3 = a \times a \times a$. Un volume s'exprime en unités cubes (m³, cm³…).

## volume-pave · single
![Pavé droit de longueur L, de largeur l et de hauteur h](figures/pave.svg)

Quel est le volume d'un pavé droit de longueur $L$, de largeur $l$ et de hauteur $h$ ?

- [x] $V = L \times l \times h$
- [ ] $V = 2(L \times l + l \times h + L \times h)$
- [ ] $V = L + l + h$
- [ ] $V = \dfrac{L \times l \times h}{3}$

> Aire de la base $\times$ hauteur : $(L \times l) \times h$. La somme $2(Ll + lh + Lh)$ est l'aire totale. Le cube est le cas $L = l = h = a$.

## volume-cylindre · single
![Cylindre de rayon r et de hauteur h](figures/cylindre.svg)

Quel est le volume d'un cylindre de rayon $r$ et de hauteur $h$ ?

- [x] $V = \pi r^2 h$
- [ ] $V = 2\pi r h$
- [ ] $V = \pi r h^2$
- [ ] $V = \pi r^2$

> Aire du disque de base $\times$ hauteur : $\pi r^2 \times h$. $2\pi r h$ est l'aire de la surface latérale ; $\pi r^2$ est l'aire du disque seul.

## vrai-faux · multiple
Quelles formules sont correctes ?

- [x] Aire d'un triangle : $\dfrac{b \times h}{2}$
- [x] Aire d'un disque : $\pi r^2$
- [x] Volume d'un cylindre : $\pi r^2 h$
- [ ] Aire d'un rectangle : $2(L + l)$
- [ ] Volume d'un cube : $a^2$

> Le périmètre du rectangle est $2(L + l)$ et son aire $L \times l$. Le volume d'un cube est $a^3$ ; $a^2$ est l'aire d'une de ses faces.

## unite · single
Un cube d'arête $3$ cm. Dans quelle unité s'exprime son volume ?

- [x] En cm³
- [ ] En cm
- [ ] En cm²
- [ ] En cm⁴

> Une longueur s'exprime en cm, une aire en cm² (deux longueurs), un volume en cm³ (trois longueurs). Ici $V = 3^3 = 27$ cm³.

## double-rayon · single
On double le rayon d'un disque. Par combien son aire est-elle multipliée ?

- [x] $4$
- [ ] $2$
- [ ] $8$
- [ ] $\pi$

> $\pi(2r)^2 = 4\pi r^2$ : le rayon est élevé au carré, le facteur $2$ aussi. De même, doubler l'arête d'un cube multiplie son volume par $2^3 = 8$.

## milieu-egalite · single
Si $M$ est le milieu de $[AB]$, laquelle de ces relations est vraie ?

- [x] $x_M = \dfrac{x_A + x_B}{2}$
- [ ] $x_M = x_A + x_B$
- [ ] $x_M = x_B - x_A$
- [ ] $x_M = \dfrac{x_B - x_A}{2}$

> L'abscisse du milieu est la moyenne des abscisses. Avec $A(1\,;3)$ et $M(4\,;2)$, on retrouve $B$ par $x_B = 2x_M - x_A = 7$ et $y_B = 2y_M - y_A = 1$.
