---
id: inequations-04
title: { fr: "Inégalités et valeur absolue : les cinq règles du cours" }
description: { fr: "Coefficient négatif, $|x| = a$, $|x| < a$, $|x| > a$ et $|ax + b| = c$" }
level: bases
tags: [maths, bac, formules, algèbre]
---

## coef-negatif · single
Soit $a < 0$. À quoi équivaut $ax \leq b$ ?

- [x] $x \geq \dfrac{b}{a}$
- [ ] $x \leq \dfrac{b}{a}$
- [ ] $x \geq -\dfrac{b}{a}$
- [ ] $x \leq \dfrac{a}{b}$

> On divise les deux membres par $a$, qui est **négatif** : le sens de l'inégalité est renversé. Exemple : $-3x \leq 12 \iff x \geq \dfrac{12}{-3} = -4$.

## coef-negatif-appli · single
Résolvez $-3x \leq 12$.

- [x] $S = [-4\,;+\infty[$
- [ ] $S = ]-\infty\,;-4]$
- [ ] $S = [4\,;+\infty[$
- [ ] $S = ]-\infty\,;4]$

> $x \geq \dfrac{12}{-3} = -4$. Test : $x = 0$ donne $0 \leq 12$, vrai, et $0 \geq -4$. Avec $x = -5$ : $15 \leq 12$ est faux, et $-5 < -4$.

## abs-egal · single
Soit $a \geq 0$. À quoi équivaut $|x| = a$ ?

- [x] $x = a$ ou $x = -a$
- [ ] $x = a$
- [ ] $x = a$ et $x = -a$
- [ ] $x = a^2$

> Deux nombres sont à la distance $a$ de $0$ : $a$ et $-a$. Quand $a = 0$, les deux coïncident : la seule solution est $x = 0$.

## abs-negatif · single
Résolvez $|x| = -2$.

- [x] Aucune solution
- [ ] $x = 2$ ou $x = -2$
- [ ] $x = -2$
- [ ] $x = 2$

> La règle $|x| = a$ suppose $a \geq 0$. Une valeur absolue est toujours positive ou nulle : elle ne peut pas valoir $-2$. Les nombres $2$ et $-2$ sont les solutions de $|x| = 2$.

## abs-strict-inf · single
Soit $a > 0$. À quoi équivaut $|x| < a$ ?

- [x] $-a < x < a$
- [ ] $x < -a$ ou $x > a$
- [ ] $x < a$
- [ ] $-a \leq x \leq a$

> Les nombres à une distance **strictement** inférieure à $a$ de $0$ forment l'intervalle ouvert $]-a\,;a[$. Avec $\leq$, les bornes seraient incluses.

## abs-strict-sup · single
Soit $a > 0$. À quoi équivaut $|x| > a$ ?

- [x] $x < -a$ ou $x > a$
- [ ] $-a < x < a$
- [ ] $x < -a$ et $x > a$
- [ ] $x > a$

> À une distance strictement supérieure à $a$ de $0$ : à gauche de $-a$ ou à droite de $a$, soit $]-\infty\,;-a[ \cup ]a\,;+\infty[$. Le « et » donnerait un ensemble vide.

## equation-affine · single
Soit $c \geq 0$. À quoi équivaut $|ax + b| = c$ ?

- [x] $ax + b = c$ ou $ax + b = -c$
- [ ] $ax + b = c$
- [ ] $ax + b = c$ et $ax + b = -c$
- [ ] $ax = c$ ou $ax = -c$

> C'est la règle $|X| = c$ avec $X = ax + b$. Oublier le $b$ dans la seconde branche est l'erreur typique : $ax + b = -c$, et non $ax = -c$.

## equation-appli · single
Résolvez $|3x - 2| = 7$.

- [x] $S = \left\{-\dfrac{5}{3}\,;3\right\}$
- [ ] $S = \{3\}$
- [ ] $S = \left\{-\dfrac{5}{3}\right\}$
- [ ] $S = \left\{-3\,;\dfrac{5}{3}\right\}$

> $3x - 2 = 7$ donne $x = 3$ ; $3x - 2 = -7$ donne $3x = -5$, soit $x = -\dfrac{5}{3}$. Vérification : $\left|3 \times \left(-\dfrac{5}{3}\right) - 2\right| = |-7| = 7$.

## inf-appli · single
Résolvez $|2x - 1| < 3$.

- [x] $S = ]-1\,;2[$
- [ ] $S = ]-\infty\,;-1[ \cup ]2\,;+\infty[$
- [ ] $S = [-1\,;2]$
- [ ] $S = ]-2\,;1[$

> $-3 < 2x - 1 < 3$ donne $-2 < 2x < 4$, soit $-1 < x < 2$. Les bornes sont exclues car l'inégalité est stricte.

## sup-appli · single
Résolvez $|x + 4| > 1$.

- [x] $S = ]-\infty\,;-5[ \cup ]-3\,;+\infty[$
- [ ] $S = ]-5\,;-3[$
- [ ] $S = ]-\infty\,;-3[ \cup ]5\,;+\infty[$
- [ ] $S = ]-3\,;+\infty[$

> $x + 4 < -1$ donne $x < -5$ ; $x + 4 > 1$ donne $x > -3$. L'intervalle $]-5\,;-3[$ est la solution de $|x + 4| < 1$.

## plus-petit-entier · numeric
Quel est le plus petit entier relatif solution de $-5x \leq 10$ ?

= -2

> $x \geq \dfrac{10}{-5} = -2$ : le plus petit entier est $-2$. Sans renverser le sens, on trouverait $x \leq -2$ et il n'y aurait pas de plus petit entier.

## regles-vrai-faux · multiple
Quelles équivalences sont correctes ?

- [x] $|x| < a \iff -a < x < a$ (avec $a > 0$)
- [x] $|ax + b| = c \iff ax + b = c$ ou $ax + b = -c$ (avec $c \geq 0$)
- [ ] $|x| > a \iff -a < x < a$ (avec $a > 0$)
- [ ] $ax \leq b \iff x \leq \dfrac{b}{a}$ (avec $a < 0$)
- [ ] $|x| = a \iff x = a$ (avec $a \geq 0$)

> Les trois pièges : $|x| > a$ décrit l'**extérieur** de $[-a\,;a]$ ; diviser par $a < 0$ renverse le sens ; $|x| = a$ a deux solutions dès que $a > 0$.
