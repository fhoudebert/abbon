---
id: loi-binomiale-03
title: { fr: "Variables aléatoires et loi binomiale : cartes à retenir" }
description: { fr: "Une carte par formule : lisez le recto, répondez de tête, retournez" }
level: bases
tags: [maths, bac, formules, probabilités]
---

## c-esperance · flashcard
$E(X) = \;?$

> $\displaystyle\sum_{i=1}^{n} p_i x_i$

## c-variance · flashcard
$V(X)$ : définition et formule de König-Huygens ?

> $V(X) = \displaystyle\sum_{i=1}^{n} p_i (x_i - E(X))^2 = E(X^2) - \big(E(X)\big)^2$

## c-ecart-type · flashcard
$\sigma(X) = \;?$

> $\sqrt{V(X)}$

## c-lineaire · flashcard
$E(aX + b)$ et $V(aX + b)$ ?

> $a\,E(X) + b$ et $a^2\,V(X)$

## c-bernoulli · flashcard
Variable de Bernoulli de paramètre $p$ : $E(X)$ et $V(X)$ ?

> $E(X) = p$ et $V(X) = p(1 - p)$

## c-schema · flashcard
![Arbre de Bernoulli à trois épreuves : à chaque étape un succès S ou un échec E, avec le nombre de succès k à droite](figures/arbre-bernoulli.svg)

Conditions d'un schéma de Bernoulli ?

> $n$ épreuves **identiques** et **indépendantes**, chacune à deux issues (succès $p$, échec $1 - p$).

## c-binomiale · flashcard
$X \sim \mathcal{B}(n\,;p)$ : $P(X = k) = \;?$

> $\dbinom{n}{k}\,p^k\,(1 - p)^{n-k}$

## c-moments · flashcard
$X \sim \mathcal{B}(n\,;p)$ : $E(X)$, $V(X)$, $\sigma(X)$ ?

> $np$ ; $np(1 - p)$ ; $\sqrt{np(1 - p)}$

## c-au-moins-un · flashcard
$X \sim \mathcal{B}(n\,;p)$ : $P(X \geq 1)$ et $P(X = 0)$ ?

> $1 - (1 - p)^n$ et $(1 - p)^n$

## c-tchebychev · flashcard
Inégalité de Bienaymé-Tchebychev ?

> $P\big(|X - E(X)| \geq \delta\big) \leq \dfrac{V(X)}{\delta^2}$ pour $\delta > 0$
