---
id: inequations-02
title: { fr: "Inégalités et valeur absolue : résoudre" }
description: { fr: "Inéquations du premier degré, avec valeur absolue, avec inverse, logarithme et exponentielle" }
level: approfondissement
tags: [maths, bac, formules, algèbre]
---

## signe-negatif · single
Résolvez $-2x + 3 \geq 7$.

- [x] $x \leq -2$, soit $S = ]-\infty\,;-2]$
- [ ] $x \geq -2$, soit $S = [-2\,;+\infty[$
- [ ] $x \leq 2$, soit $S = ]-\infty\,;2]$
- [ ] $x \geq 2$, soit $S = [2\,;+\infty[$

> $-2x \geq 4$, puis on divise par $-2$ **en renversant** l'inégalité : $x \leq -2$. Test : $x = -3$ donne $6 + 3 = 9 \geq 7$, vrai.

## diviser-negatif · single
Résolvez $\dfrac{x}{-2} < 3$.

- [x] $x > -6$
- [ ] $x < -6$
- [ ] $x < 6$
- [ ] $x > 6$

> On multiplie par $-2$ (négatif) : $x > -6$. Test : $x = 0$ donne $0 < 3$, vrai, et $0 > -6$.

## abs-inferieur · single
Résolvez $|x - 3| \leq 2$.

- [x] $S = [1\,;5]$
- [ ] $S = [-1\,;5]$
- [ ] $S = ]-\infty\,;1] \cup [5\,;+\infty[$
- [ ] $S = [-5\,;-1]$

> Les points à distance au plus $2$ de $3$ : $[3 - 2\,;3 + 2] = [1\,;5]$. Ou bien : $-2 \leq x - 3 \leq 2$, puis on ajoute $3$.

## abs-egal · single
Résolvez $|2x + 1| = 5$.

- [x] $S = \{-3\,;2\}$
- [ ] $S = \{2\}$
- [ ] $S = \{-3\}$
- [ ] $S = \{-2\,;3\}$

> $2x + 1 = 5$ donne $x = 2$ ; $2x + 1 = -5$ donne $x = -3$. Vérification : $|2 \times (-3) + 1| = |-5| = 5$.

## abs-superieur · single
Résolvez $|x| > 3$.

- [x] $S = ]-\infty\,;-3[ \,\cup\, ]3\,;+\infty[$
- [ ] $S = ]-3\,;3[$
- [ ] $S = ]3\,;+\infty[$
- [ ] $S = ]-\infty\,;-3]$

> $x < -3$ ou $x > 3$ : les bornes sont exclues, l'inégalité est stricte. $]-3\,;3[$ est la solution de $|x| < 3$.

## abs-vide · single
Résolvez $|x + 1| < 0$.

- [x] $S = \emptyset$
- [ ] $S = \{-1\}$
- [ ] $S = \mathbb{R}$
- [ ] $S = ]-\infty\,;-1[$

> Une valeur absolue est toujours positive ou nulle : elle ne peut pas être strictement négative. Avec $|x + 1| \leq 0$, on trouverait le seul point $x = -1$.

## entiers-abs · numeric
Combien d'entiers relatifs $x$ vérifient $|x - 2| \leq 3$ ?

= 7

> $-3 \leq x - 2 \leq 3$ donne $-1 \leq x \leq 5$, soit les entiers $-1, 0, 1, 2, 3, 4, 5$ : $7$ entiers.

## entiers-abs-bis · numeric
Combien d'entiers relatifs $x$ vérifient $|2x - 1| \leq 5$ ?

= 6

> $-5 \leq 2x - 1 \leq 5$ donne $-4 \leq 2x \leq 6$, soit $-2 \leq x \leq 3$ : les entiers $-2, -1, 0, 1, 2, 3$, soit $6$ entiers.

## inverse-ineq · single
Résolvez $\dfrac{1}{x} \geq 2$.

- [x] $S = \left]0\,;\dfrac{1}{2}\right]$
- [ ] $S = \left]-\infty\,;\dfrac{1}{2}\right]$
- [ ] $S = \left[\dfrac{1}{2}\,;+\infty\right[$
- [ ] $S = ]0\,;2]$

> Si $x < 0$, $\dfrac{1}{x}$ est négatif : aucune solution. Si $x > 0$, on peut multiplier par $x$ sans renverser : $1 \geq 2x$, soit $x \leq \dfrac{1}{2}$. D'où $]0\,;\dfrac{1}{2}]$. Multiplier par $x$ sans connaître son signe est l'erreur qui donne $x \leq \dfrac{1}{2}$ sur $\mathbb{R}^*$.

## exp-ineq · single
Résolvez $e^{2x} \geq e$.

- [x] $S = \left[\dfrac{1}{2}\,;+\infty\right[$
- [ ] $S = [2\,;+\infty[$
- [ ] $S = \left]-\infty\,;\dfrac{1}{2}\right]$
- [ ] $S = [e\,;+\infty[$

> $e = e^1$, et l'exponentielle est croissante : $e^{2x} \geq e^1 \iff 2x \geq 1 \iff x \geq \dfrac{1}{2}$.

## ln-ineq · single
Résolvez $\ln x \leq 1$.

- [x] $S = ]0\,;e]$
- [ ] $S = ]-\infty\,;e]$
- [ ] $S = [e\,;+\infty[$
- [ ] $S = ]0\,;1]$

> $1 = \ln e$ et $\ln$ est croissante : $\ln x \leq \ln e \iff x \leq e$, avec $x > 0$ pour que $\ln x$ existe. Toujours donner l'ensemble de définition.

## carre-ineq · single
Résolvez $x^2 - 4 \leq 0$.

- [x] $S = [-2\,;2]$
- [ ] $S = ]-\infty\,;-2] \cup [2\,;+\infty[$
- [ ] $S = ]-\infty\,;2]$
- [ ] $S = [0\,;2]$

> $x^2 \leq 4 \iff |x| \leq 2 \iff -2 \leq x \leq 2$. Le trinôme $x^2 - 4 = (x-2)(x+2)$ est négatif entre ses racines, car son coefficient dominant est positif.

## calcul-abs · numeric
Calculez $|-7| + |3| - |-2|$.

= 8

> $|-7| = 7$, $|3| = 3$, $|-2| = 2$ : $7 + 3 - 2 = 8$. Chaque valeur absolue se calcule avant les additions.
