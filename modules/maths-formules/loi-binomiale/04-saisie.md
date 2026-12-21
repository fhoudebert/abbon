---
id: loi-binomiale-04
title: { fr: "Variables aléatoires et loi binomiale : écrire la formule" }
description: { fr: "Taper chaque formule avec n, p, a, b, m = E(X) et v = V(X)" }
level: approfondissement
tags: [maths, bac, formules, probabilités]
---

## esperance-affine · expression
On note $m = E(X)$. Écrivez $E(aX + b)$ en fonction de $a$, $b$ et $m$.

= $am + b$

> Linéarité de l'espérance.

## variance-affine · expression
On note $v = V(X)$. Écrivez $V(aX + b)$ en fonction de $a$, $b$ et $v$.

= $a^2 v$

> Le décalage $b$ ne change pas la dispersion ; le facteur $a$ est élevé au carré.

## koenig · expression
On note $m = E(X)$ et $t = E(X^2)$. Écrivez $V(X)$ en fonction de $t$ et $m$.

= $t - m^2$

> Formule de König-Huygens : moyenne des carrés moins carré de la moyenne.

## bernoulli-variance · expression
Variable de Bernoulli de paramètre $p$. Écrivez $V(X)$.

= $p(1 - p)$

> $E(X^2) - E(X)^2 = p - p^2$.

## binomiale-esperance · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $E(X)$.

= $np$

> $n$ variables de Bernoulli d'espérance $p$.

## binomiale-variance · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $V(X)$.

= $np(1 - p)$

> $n$ variables de Bernoulli indépendantes de variance $p(1 - p)$.

## binomiale-n-moins-un · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $P(X = n - 1)$ (le coefficient $\dbinom{n}{n-1}$ vaut $n$).

= $np^{n-1}(1 - p)$

> $\dbinom{n}{n-1}\,p^{n-1}\,(1 - p)^{1}$ avec $\dbinom{n}{n-1} = n$ (par symétrie, c'est $\dbinom{n}{1}$).

## binomiale-zero · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $P(X = 0)$.

= $(1 - p)^n$

> Un seul chemin : $n$ échecs.

## binomiale-n · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $P(X = n)$.

= $p^n$

> Un seul chemin : $n$ succès.

## binomiale-au-moins-un · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $P(X \geq 1)$.

= $1 - (1 - p)^n$

> Événement contraire de « aucun succès ».

## binomiale-un · expression
Loi $\mathcal{B}(n\,;p)$. Écrivez $P(X = 1)$ (le coefficient $\dbinom{n}{1}$ vaut $n$).

= $np(1 - p)^{n-1}$

> $\dbinom{n}{1}\,p^1\,(1 - p)^{n-1}$ avec $\dbinom{n}{1} = n$.

## tchebychev · expression
On note $v = V(X)$. Écrivez la majoration de $P\big(|X - E(X)| \geq \delta\big)$ en fonction de $v$ et $\delta$.

= $\frac{v}{\delta^2}$

> Inégalité de Bienaymé-Tchebychev.
