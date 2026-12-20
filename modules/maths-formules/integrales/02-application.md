---
id: integrales-02
title: { fr: "Primitives : appliquer les formules" }
description: { fr: "Écrire les primitives de sommes, de puissances, de $e^x$ et de $\\dfrac{1}{x}$ (terminer par $+ C$)" }
level: approfondissement
tags: [maths, bac, formules, analyse]
---

## puissance-4 · expression
Donnez les primitives de $f(x) = x^4$.

= $\frac{x^5}{5} + C$

> $\displaystyle\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ avec $n = 4$ : $\dfrac{x^5}{5} + C$.

## puissance-negative · expression
Donnez les primitives de $f(x) = \dfrac{1}{x^2}$ sur $]0\,;+\infty[$.

= $-\frac{1}{x} + C$

> $\dfrac{1}{x^2} = x^{-2}$ et $n = -2 \neq -1$ : $\dfrac{x^{-1}}{-1} + C = -\dfrac{1}{x} + C$. Vérification : $\left(-\dfrac{1}{x}\right)' = \dfrac{1}{x^2}$.

## puissance-3-negative · expression
Donnez les primitives de $f(x) = \dfrac{1}{x^3}$ sur $]0\,;+\infty[$.

= $-\frac{1}{2x^2} + C$

> $\dfrac{1}{x^3} = x^{-3}$ : $\dfrac{x^{-2}}{-2} + C = -\dfrac{1}{2x^2} + C$. On dérive pour vérifier : $\left(-\dfrac{1}{2}x^{-2}\right)' = x^{-3}$.

## somme · expression
Donnez les primitives de $f(x) = 3x^2 + 2x$.

= $x^3 + x^2 + C$

> On intègre terme à terme : $3 \times \dfrac{x^3}{3} + 2 \times \dfrac{x^2}{2} = x^3 + x^2$.

## polynome · expression
Donnez les primitives de $f(x) = 4x^3 - 3x^2 + 1$.

= $x^4 - x^3 + x + C$

> Terme à terme : $4 \times \dfrac{x^4}{4} - 3 \times \dfrac{x^3}{3} + x = x^4 - x^3 + x$. La constante $1$ a pour primitive $x$ (car $1 = x^0$).

## exp-coefficient · expression
Donnez les primitives de $f(x) = 5e^x$.

= $5e^x + C$

> Un coefficient constant se conserve : $\displaystyle\int 5e^x\,dx = 5\int e^x\,dx = 5e^x + C$.

## somme-inverse · expression
Donnez les primitives de $f(x) = x + \dfrac{1}{x}$ sur $]0\,;+\infty[$.

= $\frac{x^2}{2} + \ln x + C$

> $\dfrac{x^2}{2}$ pour $x$, et $\ln x$ pour $\dfrac{1}{x}$ (on a $x > 0$ ; sur un intervalle qui contient des nombres négatifs, on écrirait $\ln|x|$).

## coefficient-inverse · expression
Donnez les primitives de $f(x) = \dfrac{3}{x}$ sur $]0\,;+\infty[$.

= $3\ln x + C$

> $\dfrac{3}{x} = 3 \times \dfrac{1}{x}$ : on garde le coefficient et on prend la primitive de $\dfrac{1}{x}$ : $3\ln x + C$.

## demi-inverse · expression
Donnez les primitives de $f(x) = \dfrac{1}{2x}$ sur $]0\,;+\infty[$.

= $\frac{1}{2}\ln x + C$

> $\dfrac{1}{2x} = \dfrac{1}{2} \times \dfrac{1}{x}$, donc la primitive est $\dfrac{1}{2}\ln x + C$. Vérification : $\left(\dfrac{1}{2}\ln x\right)' = \dfrac{1}{2x}$.

## exp-moins-inverse · expression
Donnez les primitives de $f(x) = e^x - \dfrac{1}{x}$ sur $]0\,;+\infty[$.

= $e^x - \ln x + C$

> Terme à terme : $e^x$ pour $e^x$ et $-\ln x$ pour $-\dfrac{1}{x}$.

## exp-puissance · expression
Donnez les primitives de $f(x) = x^2 + e^x$.

= $\frac{x^3}{3} + e^x + C$

> $\dfrac{x^3}{3}$ pour $x^2$ (formule de $x^n$) et $e^x$ pour $e^x$ : les deux formules ne se mélangent pas.
