---
id: polynomes-01
title: { fr: "Racines d'un polynôme : reconnaître la formule" }
description: { fr: "Discriminant, racines du second degré, somme et produit, factorisation, signe, forme canonique, racine et facteur" }
level: bases
tags: [maths, bac, formules, algèbre]
---

## discriminant · single
Quel est le discriminant de $ax^2 + bx + c$ (avec $a \neq 0$) ?

- [x] $\Delta = b^2 - 4ac$
- [ ] $\Delta = b^2 + 4ac$
- [ ] $\Delta = 4ac - b^2$
- [ ] $\Delta = b - 4ac$

> Mémo : $b$ au carré **moins** quatre fois $a$ fois $c$. Pour $x^2 - 5x + 6$ : $25 - 24 = 1$.

## deux-racines · single
![Trois paraboles : deux points d'intersection avec l'axe des abscisses, un seul point de tangence, aucun point commun](figures/delta.svg)

Si $\Delta > 0$, quelles sont les deux racines réelles ?

- [x] $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$
- [ ] $x_{1,2} = \dfrac{b \pm \sqrt{\Delta}}{2a}$
- [ ] $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{a}$
- [ ] $x_{1,2} = \dfrac{-b \pm \Delta}{2a}$

> L'opposé de $b$, plus ou moins la racine carrée de $\Delta$ (pas $\Delta$ lui-même), le tout divisé par $2a$ (et non par $a$). La parabole coupe alors l'axe des abscisses en deux points, comme sur la figure à gauche.

## racine-double · single
Si $\Delta = 0$, quelle est l'unique racine réelle ?

- [x] $x_0 = -\dfrac{b}{2a}$
- [ ] $x_0 = \dfrac{b}{2a}$
- [ ] $x_0 = -\dfrac{b}{a}$
- [ ] $x_0 = 0$

> Les deux solutions se confondent : $\dfrac{-b \pm 0}{2a}$. La parabole est tangente à l'axe, sur la figure du milieu, et $ax^2 + bx + c = a(x - x_0)^2$.

## pas-de-racine · single
Si $\Delta < 0$, que peut-on dire de l'équation $ax^2 + bx + c = 0$ dans $\mathbb{R}$ ?

- [x] Elle n'a aucune solution réelle
- [ ] Elle a une solution double
- [ ] Elle a deux solutions de signes opposés
- [ ] Elle a une solution négative

> $\sqrt{\Delta}$ n'existe pas dans $\mathbb{R}$ : la parabole ne coupe pas l'axe des abscisses (figure de droite). Dans $\mathbb{C}$, il y a deux racines conjuguées.

## racines-complexes · single
Si $\Delta < 0$, quelles sont les deux racines complexes ?

- [x] $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$
- [ ] $\dfrac{-b \pm i\sqrt{\Delta}}{2a}$
- [ ] $\dfrac{b \pm i\sqrt{-\Delta}}{2a}$
- [ ] $\dfrac{-b \pm \sqrt{-\Delta}}{2a}$

> On écrit $\Delta = (i\sqrt{-\Delta})^2$ puisque $-\Delta > 0$. Exemple : $z^2 + z + 1 = 0$ avec $\Delta = -3$ : $z = \dfrac{-1 \pm i\sqrt{3}}{2}$.

## somme · single
Si $x_1$ et $x_2$ sont les racines de $ax^2 + bx + c$, que vaut $x_1 + x_2$ ?

- [x] $-\dfrac{b}{a}$
- [ ] $\dfrac{b}{a}$
- [ ] $\dfrac{c}{a}$
- [ ] $-\dfrac{c}{a}$

> $x_1 + x_2 = \dfrac{-b + \sqrt{\Delta}}{2a} + \dfrac{-b - \sqrt{\Delta}}{2a} = \dfrac{-2b}{2a} = -\dfrac{b}{a}$.

## produit · single
Avec les mêmes notations, que vaut $x_1 \times x_2$ ?

- [x] $\dfrac{c}{a}$
- [ ] $-\dfrac{c}{a}$
- [ ] $\dfrac{b}{a}$
- [ ] $\dfrac{a}{c}$

> $x_1x_2 = \dfrac{b^2 - \Delta}{4a^2} = \dfrac{4ac}{4a^2} = \dfrac{c}{a}$. Pour $x^2 - 7x + 10$ : somme $7$ et produit $10$, d'où les racines $2$ et $5$.

## factorisation · single
Si $\Delta > 0$, comment se factorise $ax^2 + bx + c$ ?

- [x] $a(x - x_1)(x - x_2)$
- [ ] $(x - x_1)(x - x_2)$
- [ ] $a(x + x_1)(x + x_2)$
- [ ] $a(x - x_1)^2$

> Il ne faut pas oublier le coefficient $a$ devant. Les signes sont **moins** : $x - x_1$ s'annule en $x = x_1$. Pour $\Delta = 0$ : $a(x - x_0)^2$.

## signe · single
Si $\Delta > 0$ et $a > 0$, quel est le signe de $ax^2 + bx + c$ ?

- [x] Positif à l'extérieur des racines, négatif entre elles
- [ ] Négatif à l'extérieur des racines, positif entre elles
- [ ] Toujours positif
- [ ] Du signe de $b$

> **Signe de $a$ à l'extérieur des racines**, signe contraire entre elles. Pour $a < 0$ on inverse : positif entre les racines.

## sommet · single
Quelle est l'abscisse du sommet de la parabole d'équation $y = ax^2 + bx + c$ ?

- [x] $-\dfrac{b}{2a}$
- [ ] $\dfrac{b}{2a}$
- [ ] $-\dfrac{b}{a}$
- [ ] $-\dfrac{\Delta}{4a}$

> C'est le milieu des racines : $\dfrac{x_1 + x_2}{2} = -\dfrac{b}{2a}$. L'ordonnée du sommet est $-\dfrac{\Delta}{4a}$ (c'est le piège de la dernière réponse).

## canonique · single
Quelle est la forme canonique de $ax^2 + bx + c$ ?

- [x] $a\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{\Delta}{4a}$
- [ ] $a\left(x - \dfrac{b}{2a}\right)^2 - \dfrac{\Delta}{4a}$
- [ ] $a\left(x + \dfrac{b}{2a}\right)^2 + \dfrac{\Delta}{4a}$
- [ ] $a\left(x + \dfrac{b}{a}\right)^2 - \Delta$

> En développant, $a\left(x + \dfrac{b}{2a}\right)^2 = ax^2 + bx + \dfrac{b^2}{4a}$, puis on retranche $\dfrac{b^2}{4a} - c = \dfrac{\Delta}{4a}$. Le sommet est $\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)$.

## racine-facteur · single
Soit $P$ un polynôme et $\alpha$ un réel. Que dit-on de $\alpha$ si $P(\alpha) = 0$ ?

- [x] $\alpha$ est une racine de $P$, et $P(x) = (x - \alpha)\,Q(x)$ avec $Q$ un polynôme
- [ ] $\alpha$ est le coefficient dominant de $P$
- [ ] $P$ est nul pour tout réel
- [ ] $(x + \alpha)$ divise $P$

> $P(\alpha) = 0 \iff (x - \alpha)$ divise $P(x)$. Exemple : $P(x) = x^3 - 6x^2 + 11x - 6$ vérifie $P(1) = 0$, donc $P(x) = (x - 1)(x^2 - 5x + 6)$.

## vrai-faux · multiple
Quelles affirmations sont vraies ?

- [x] $x_1 + x_2 = -\dfrac{b}{a}$
- [x] $x_1 x_2 = \dfrac{c}{a}$
- [x] $\Delta < 0$ n'a aucune racine réelle
- [ ] $x_1 + x_2 = \dfrac{c}{a}$
- [ ] $x_1 + x_2 = \dfrac{b}{a}$

> Pour retenir : la somme porte le $-\dfrac{b}{a}$, le produit porte $\dfrac{c}{a}$. Vérifier sur $x^2 - 5x + 6$ : somme $5 = -\dfrac{-5}{1}$ et produit $6 = \dfrac{6}{1}$.
