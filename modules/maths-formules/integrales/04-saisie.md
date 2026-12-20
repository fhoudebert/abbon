---
id: integrales-04
title: { fr: "Primitives : écrire la formule" }
description: { fr: "Taper les primitives usuelles, avec la constante $C$" }
level: approfondissement
tags: [maths, bac, formules, analyse]
---

## xn · expression
Primitives de $x^n$ ($n \neq -1$) ?

= $\frac{x^{n+1}}{n+1} + C$

> On ajoute $1$ à l'exposant et on divise par le nouvel exposant.

## exp · expression
Primitives de $e^x$ ?

= $e^x + C$

> L'exponentielle est sa propre primitive.

## inverse · expression
Primitives de $\dfrac{1}{x}$ sur $]0\,;+\infty[$ ?

= $\ln x + C$

> $(\ln x)' = \dfrac{1}{x}$ pour $x > 0$ (sinon $\ln|x|$).

## verif · expression
Dérivée de $\dfrac{x^{n+1}}{n+1}$ ?

= $x^n$

> Vérification d'une primitive : on dérive. C'est la formule de $\int x^n\,dx$ lue à l'envers.

## definie · expression
Si $F$ est une primitive de $f$, que vaut $\displaystyle\int_a^b f(x)\,dx$ ?

= $F(b) - F(a)$

> La constante $C$ disparaît dans la différence.

## exp-2x · expression
Primitives de $e^{2x}$ ?

= $\frac{e^{2x}}{2} + C$

> $(e^{2x})' = 2e^{2x}$ : on divise par $2$.

## exp-moins · expression
Primitives de $e^{-x}$ ?

= $-e^{-x} + C$

> $(e^{-x})' = -e^{-x}$ : le signe moins se retrouve dans la primitive.

## racine · expression
Primitives de $\sqrt{x}$ sur $]0\,;+\infty[$ ?

= $\frac{2}{3}x^{\frac{3}{2}} + C$

> $\sqrt{x} = x^{1/2}$, $n + 1 = \dfrac{3}{2}$ : $\dfrac{x^{3/2}}{3/2}$.

## inverse-racine · expression
Primitives de $\dfrac{1}{\sqrt{x}}$ sur $]0\,;+\infty[$ ?

= $2\sqrt{x} + C$

> $x^{-1/2}$ donne $\dfrac{x^{1/2}}{1/2} = 2\sqrt{x}$.

## inverse-affine · expression
Primitives de $\dfrac{1}{x + 1}$ sur $]-1\,;+\infty[$ ?

= $\ln(x+1) + C$

> $u = x + 1$, $u' = 1$ : $\dfrac{u'}{u}$ a pour primitive $\ln u$.
