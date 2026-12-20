---
id: derivees-04
title: { fr: "Dérivation : écrire la formule" }
description: { fr: "Taper la dérivée de fonctions composées avec une fonction affine, sans choix de réponses" }
level: approfondissement
tags: [maths, bac, formules, analyse]
---

## puissance-x · expression
Dérivée de $x^n$ ?

= $n x^{n-1}$

> On descend l'exposant et on le diminue de $1$.

## exp-ax · expression
Dérivée de $e^{ax}$ ?

= $a\,e^{ax}$

> $u = ax$, $u' = a$ : $(e^u)' = u'e^u$.

## ln-ax-b · expression
Dérivée de $\ln(ax + b)$ ?

= $\frac{a}{ax+b}$

> $u = ax + b$, $u' = a$ : $\dfrac{u'}{u}$.

## racine-ax-b · expression
Dérivée de $\sqrt{ax + b}$ ?

= $\frac{a}{2\sqrt{ax+b}}$

> $\dfrac{u'}{2\sqrt{u}}$ avec $u' = a$.

## inverse-ax-b · expression
Dérivée de $\dfrac{1}{ax + b}$ ?

= $-\frac{a}{(ax+b)^2}$

> $-\dfrac{u'}{u^2}$ avec $u' = a$.

## sin-ax-b · expression
Dérivée de $\sin(ax + b)$ ?

= $a\cos(ax+b)$

> $(\sin u)' = u'\cos u$.

## cos-ax-b · expression
Dérivée de $\cos(ax + b)$ ?

= $-a\sin(ax+b)$

> $(\cos u)' = -u'\sin u$ : le signe moins ne s'oublie pas.

## puissance-affine · expression
Dérivée de $(ax + b)^n$ ?

= $n\,a\,(ax+b)^{n-1}$

> $n\,u'\,u^{n-1}$ avec $u' = a$.

## quotient-affine · expression
Dérivée de $\dfrac{ax + b}{cx + d}$ ?

= $\frac{ad - bc}{(cx+d)^2}$

> $\dfrac{u'v - uv'}{v^2} = \dfrac{a(cx+d) - c(ax+b)}{(cx+d)^2} = \dfrac{ad - bc}{(cx+d)^2}$.

## inverse-x · expression
Dérivée de $\dfrac{1}{x}$ ?

= $-\frac{1}{x^2}$

> Cas $u = x$ de la dérivée de l'inverse.
