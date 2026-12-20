---
id: derivees-02
title: { fr: "Dérivation : appliquer les formules" }
description: { fr: "Calculer la dérivée d'inverses, quotients, racines, logarithmes, exponentielles, puissances et fonctions trigonométriques" }
level: approfondissement
tags: [maths, bac, formules, analyse]
---

## inverse-x2 · expression
Donnez la dérivée de $f(x) = \dfrac{1}{x^2 + 1}$.

= $-\frac{2x}{(x^2+1)^2}$

> Avec $u = x^2 + 1$ et $u' = 2x$ : $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2} = -\dfrac{2x}{(x^2+1)^2}$.

## quotient-simple · expression
Donnez la dérivée de $f(x) = \dfrac{x}{x + 1}$.

= $\frac{1}{(x+1)^2}$

> $u = x$, $v = x + 1$ : $\dfrac{u'v - uv'}{v^2} = \dfrac{1 \times (x+1) - x \times 1}{(x+1)^2} = \dfrac{1}{(x+1)^2}$. Le numérateur se simplifie : $x + 1 - x = 1$.

## quotient · expression
Donnez la dérivée de $f(x) = \dfrac{2x + 1}{x - 3}$.

= $-\frac{7}{(x-3)^2}$

> $u = 2x + 1$, $u' = 2$, $v = x - 3$, $v' = 1$ : $\dfrac{2(x-3) - (2x+1) \times 1}{(x-3)^2} = \dfrac{2x - 6 - 2x - 1}{(x-3)^2} = \dfrac{-7}{(x-3)^2}$. La dérivée est négative : $f$ est décroissante sur chaque intervalle où elle est définie.

## racine-affine · expression
Donnez la dérivée de $f(x) = \sqrt{2x + 1}$ sur $\left]-\dfrac{1}{2}\,;+\infty\right[$.

= $\frac{1}{\sqrt{2x+1}}$

> $u = 2x + 1$, $u' = 2$ : $\dfrac{u'}{2\sqrt{u}} = \dfrac{2}{2\sqrt{2x+1}} = \dfrac{1}{\sqrt{2x+1}}$. Le $2$ du numérateur et le $2$ du dénominateur se simplifient.

## racine-carre · expression
Donnez la dérivée de $f(x) = \sqrt{x^2 + 4}$.

= $\frac{x}{\sqrt{x^2+4}}$

> $u = x^2 + 4$, $u' = 2x$ : $\dfrac{2x}{2\sqrt{x^2+4}} = \dfrac{x}{\sqrt{x^2+4}}$. Ici $u > 0$ pour tout $x$ : $f$ est dérivable sur $\mathbb{R}$.

## ln-carre · expression
Donnez la dérivée de $f(x) = \ln(x^2 + 1)$.

= $\frac{2x}{x^2+1}$

> $u = x^2 + 1 > 0$ et $u' = 2x$ : $(\ln u)' = \dfrac{u'}{u} = \dfrac{2x}{x^2+1}$.

## ln-affine · expression
Donnez la dérivée de $f(x) = \ln(3x - 2)$ sur $\left]\dfrac{2}{3}\,;+\infty\right[$.

= $\frac{3}{3x-2}$

> $u = 3x - 2$, $u' = 3$ : $\dfrac{u'}{u} = \dfrac{3}{3x-2}$. Ne pas simplifier par $3$ : on ne peut pas, $3x - 2$ n'est pas multiple de $3$.

## exp-affine · expression
Donnez la dérivée de $f(x) = e^{3x}$.

= $3e^{3x}$

> $u = 3x$, $u' = 3$ : $(e^u)' = u'\,e^u = 3e^{3x}$.

## exp-carre · expression
Donnez la dérivée de $f(x) = e^{-x^2}$.

= $-2x\,e^{-x^2}$

> $u = -x^2$, $u' = -2x$ : $(e^u)' = u'\,e^u = -2x\,e^{-x^2}$. Le signe moins vient de $u'$, pas de l'exponentielle.

## puissance-affine · expression
Donnez la dérivée de $f(x) = (2x + 1)^5$.

= $10(2x+1)^4$

> $u = 2x + 1$, $u' = 2$, $n = 5$ : $n\,u'\,u^{n-1} = 5 \times 2 \times (2x+1)^4 = 10(2x+1)^4$.

## puissance-carre · expression
Donnez la dérivée de $f(x) = (x^2 + 1)^3$.

= $6x(x^2+1)^2$

> $u = x^2 + 1$, $u' = 2x$, $n = 3$ : $3 \times 2x \times (x^2+1)^2 = 6x(x^2+1)^2$.

## sin-affine · expression
Donnez la dérivée de $f(x) = \sin(3x)$.

= $3\cos(3x)$

> $u = 3x$, $u' = 3$ : $(\sin u)' = u'\cos u = 3\cos(3x)$.

## cos-carre · expression
Donnez la dérivée de $f(x) = \cos(x^2)$.

= $-2x\sin(x^2)$

> $u = x^2$, $u' = 2x$ : $(\cos u)' = -u'\sin u = -2x\sin(x^2)$.

## ln-valeur · numeric
Soit $f(x) = \ln(x^2 + 1)$. Calculez $f'(1)$.

= 1

> $f'(x) = \dfrac{2x}{x^2+1}$, donc $f'(1) = \dfrac{2}{2} = 1$. La tangente au point d'abscisse $1$ a pour pente $1$.

## inverse-valeur · numeric
Soit $f(x) = \dfrac{1}{x^2 + 1}$. Calculez $f'(1)$.

= -0,5

> $f'(x) = -\dfrac{2x}{(x^2+1)^2}$, donc $f'(1) = -\dfrac{2}{4} = -0{,}5$. Un résultat positif trahirait un signe moins oublié dans la formule de l'inverse.
