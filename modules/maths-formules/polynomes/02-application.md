---
id: polynomes-02
title: { fr: "Racines d'un polynôme : appliquer les formules" }
description: { fr: "Calculer discriminants et racines, somme et produit, signe, racine évidente et racines complexes" }
level: approfondissement
tags: [maths, bac, formules, algèbre]
---

## discriminant · numeric
Calculez le discriminant de $x^2 - 5x + 6$.

= 1

> $a = 1$, $b = -5$, $c = 6$ : $\Delta = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1$. Attention : $b^2$ est positif même si $b$ est négatif.

## racines-1 · single
Quelles sont les racines de $x^2 - 5x + 6$ ?

- [x] $2$ et $3$
- [ ] $-2$ et $-3$
- [ ] $1$ et $6$
- [ ] $-1$ et $6$

> $x = \dfrac{5 \pm 1}{2}$ donne $2$ et $3$. Vérification : somme $5$, produit $6$.

## racines-2 · single
Quelles sont les racines de $2x^2 + 3x - 2$ ?

- [x] $-2$ et $\dfrac{1}{2}$
- [ ] $2$ et $-\dfrac{1}{2}$
- [ ] $-2$ et $\dfrac{1}{4}$
- [ ] $-1$ et $2$

> $\Delta = 9 - 4 \times 2 \times (-2) = 25$, donc $x = \dfrac{-3 \pm 5}{4}$ : $\dfrac{2}{4} = \dfrac{1}{2}$ et $\dfrac{-8}{4} = -2$. Produit $-1 = \dfrac{c}{a} = \dfrac{-2}{2}$, somme $-\dfrac{3}{2} = -\dfrac{b}{a}$.

## double · numeric
Quelle est la racine double de $x^2 - 4x + 4$ ?

= 2

> $\Delta = 16 - 16 = 0$ et $x_0 = -\dfrac{b}{2a} = \dfrac{4}{2} = 2$. D'ailleurs $x^2 - 4x + 4 = (x - 2)^2$.

## aucune · numeric
Combien de racines réelles possède $x^2 + x + 1$ ?

= 0

> $\Delta = 1 - 4 = -3 < 0$ : aucune racine réelle (et deux racines complexes).

## somme-produit · single
Deux nombres ont pour somme $7$ et pour produit $10$. Lesquels ?

- [x] $2$ et $5$
- [ ] $3$ et $4$
- [ ] $1$ et $10$
- [ ] $-2$ et $-5$

> Ce sont les racines de $x^2 - 7x + 10$ (somme $-\dfrac{b}{a} = 7$, produit $\dfrac{c}{a} = 10$), soit $2$ et $5$. $3 + 4 = 7$ mais $3 \times 4 = 12$.

## factoriser · single
Comment se factorise $x^2 - 2x - 3$ ?

- [x] $(x - 3)(x + 1)$
- [ ] $(x + 3)(x - 1)$
- [ ] $(x - 3)(x - 1)$
- [ ] $(x + 3)(x + 1)$

> $\Delta = 4 + 12 = 16$, racines $\dfrac{2 \pm 4}{2} = 3$ et $-1$, donc $(x - 3)(x + 1)$. Développer pour vérifier : $x^2 + x - 3x - 3$.

## signe-appli · single
Pour quelles valeurs de $x$ a-t-on $-x^2 + 4x - 3 \geq 0$ ?

- [x] $x \in [1\,;3]$
- [ ] $x \in ]-\infty\,;1] \cup [3\,;+\infty[$
- [ ] $x \in [-3\,;-1]$
- [ ] $x \in \mathbb{R}$

> $\Delta = 16 - 12 = 4$ ; racines $\dfrac{-4 \pm 2}{-2}$ : $3$ et $1$. Comme $a = -1 < 0$, le trinôme est positif **entre** les racines.

## parametre · numeric
Pour quelle valeur de $m$ l'équation $x^2 + 2x + m = 0$ a-t-elle une racine double ?

= 1

> $\Delta = 4 - 4m = 0 \iff m = 1$ ; la racine est $-1$.

## sommet-appli · numeric
Quelle est l'abscisse du sommet de la parabole $y = x^2 - 6x + 5$ ?

= 3

> $-\dfrac{b}{2a} = \dfrac{6}{2} = 3$. Milieu des racines $1$ et $5$. Le minimum vaut $f(3) = 9 - 18 + 5 = -4$.

## racine-evidente · single
$P(x) = x^3 - 6x^2 + 11x - 6$ vérifie $P(1) = 0$. Quelles sont toutes ses racines ?

- [x] $1$, $2$ et $3$
- [ ] $1$ seulement
- [ ] $1$ et $6$
- [ ] $-1$, $-2$ et $-3$

> $P(x) = (x - 1)(x^2 - 5x + 6) = (x - 1)(x - 2)(x - 3)$. Après avoir trouvé une racine évidente, on factorise puis on résout le second degré. Somme des racines : $6$, produit $6$.

## complexes · single
Quelles sont les racines complexes de $z^2 - 2z + 5$ ?

- [x] $1 + 2i$ et $1 - 2i$
- [ ] $-1 + 2i$ et $-1 - 2i$
- [ ] $1 + 4i$ et $1 - 4i$
- [ ] $2 + i$ et $2 - i$

> $\Delta = 4 - 20 = -16 = (4i)^2$, donc $z = \dfrac{2 \pm 4i}{2} = 1 \pm 2i$. Elles sont conjuguées, de somme $2$ et de produit $1 + 4 = 5$.
