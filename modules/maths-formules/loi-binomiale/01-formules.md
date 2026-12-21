---
id: loi-binomiale-01
title: { fr: "Variables aléatoires et loi binomiale : reconnaître la formule" }
description: { fr: "Espérance, variance, écart-type, linéarité, schéma de Bernoulli, loi binomiale, inégalité de Bienaymé-Tchebychev" }
level: bases
tags: [maths, bac, formules, probabilités]
---

## esperance · single
Soit $X$ une variable aléatoire prenant les valeurs $x_1, \dots, x_n$ avec les probabilités $p_1, \dots, p_n$. Que vaut l'espérance $E(X)$ ?

- [x] $E(X) = \displaystyle\sum_{i=1}^{n} p_i x_i$
- [ ] $E(X) = \displaystyle\sum_{i=1}^{n} p_i$
- [ ] $E(X) = \dfrac{x_1 + \dots + x_n}{n}$
- [ ] $E(X) = \displaystyle\sum_{i=1}^{n} \dfrac{x_i}{p_i}$

> C'est une **moyenne pondérée** par les probabilités. La moyenne arithmétique $\dfrac{x_1 + \dots + x_n}{n}$ ne vaut que si les $n$ valeurs sont équiprobables.

## variance · single
Quelle est la définition de la variance $V(X)$, avec $m = E(X)$ ?

- [x] $V(X) = \displaystyle\sum_{i=1}^{n} p_i\,(x_i - m)^2$
- [ ] $V(X) = \displaystyle\sum_{i=1}^{n} p_i\,(x_i - m)$
- [ ] $V(X) = \displaystyle\sum_{i=1}^{n} p_i\,x_i^2$
- [ ] $V(X) = \sqrt{\displaystyle\sum_{i=1}^{n} p_i\,(x_i - m)^2}$

> C'est la moyenne des carrés des écarts à l'espérance. Sans le carré, la somme vaudrait $0$ (écarts positifs et négatifs se compensent). Avec la racine carrée, on obtient l'écart-type $\sigma(X)$.

## koenig · single
Quelle est la formule de König-Huygens ?

- [x] $V(X) = E(X^2) - \big(E(X)\big)^2$
- [ ] $V(X) = E(X^2) + \big(E(X)\big)^2$
- [ ] $V(X) = \big(E(X)\big)^2 - E(X^2)$
- [ ] $V(X) = E\big(X^2\big) \times \big(E(X)\big)^2$

> « Moyenne des carrés moins carré de la moyenne ». Comme $V(X) \geq 0$, on a toujours $E(X^2) \geq \big(E(X)\big)^2$ : la réponse à l'envers donnerait une variance négative.

## ecart-type · single
Quelle est la définition de l'écart-type $\sigma(X)$ ?

- [x] $\sigma(X) = \sqrt{V(X)}$
- [ ] $\sigma(X) = V(X)^2$
- [ ] $\sigma(X) = \dfrac{V(X)}{2}$
- [ ] $\sigma(X) = E(X)^2$

> L'écart-type a la **même unité** que $X$ (la variance a l'unité au carré), d'où l'intérêt de prendre la racine carrée.

## lineaire-esperance · single
Soit $a$ et $b$ deux réels. Que vaut $E(aX + b)$ ?

- [x] $a\,E(X) + b$
- [ ] $a\,E(X + b)$
- [ ] $a^2 E(X) + b$
- [ ] $a\,E(X)$

> L'espérance est **linéaire** : on multiplie par $a$ et on ajoute $b$. Aussi $E(X + Y) = E(X) + E(Y)$, que $X$ et $Y$ soient indépendantes ou non.

## lineaire-variance · single
Soit $a$ et $b$ deux réels. Que vaut $V(aX + b)$ ?

- [x] $a^2\,V(X)$
- [ ] $a\,V(X) + b$
- [ ] $a^2\,V(X) + b$
- [ ] $a\,V(X)$

> Ajouter une constante $b$ décale toutes les valeurs sans changer leur dispersion : $b$ disparaît. Multiplier par $a$ multiplie les écarts par $a$, donc la variance par $a^2$ (et l'écart-type par $|a|$).

## bernoulli · single
Soit $X$ une variable de Bernoulli de paramètre $p$ (elle vaut $1$ avec la probabilité $p$ et $0$ sinon). Que valent $E(X)$ et $V(X)$ ?

- [x] $E(X) = p$ et $V(X) = p(1 - p)$
- [ ] $E(X) = p$ et $V(X) = p^2$
- [ ] $E(X) = 1 - p$ et $V(X) = p(1 - p)$
- [ ] $E(X) = p(1 - p)$ et $V(X) = p$

> $E(X) = 0 \times (1 - p) + 1 \times p = p$ et $E(X^2) = p$ (car $X^2 = X$), donc $V(X) = p - p^2 = p(1 - p)$.

## conditions · single
![Arbre de Bernoulli à trois épreuves : à chaque étape un succès S ou un échec E, avec le nombre de succès k à droite](figures/arbre-bernoulli.svg)

Quelles sont les conditions d'un schéma de Bernoulli de paramètres $n$ et $p$ ?

- [x] $n$ épreuves identiques et indépendantes, chacune ayant deux issues (succès de probabilité $p$, échec)
- [ ] $n$ épreuves successives où la probabilité de succès change à chaque fois
- [ ] $n$ épreuves où chaque résultat dépend du précédent
- [ ] une seule épreuve à $n$ issues équiprobables

> Exemple : lancer 10 fois une pièce. Un tirage **sans remise** dans une urne ne convient pas : la composition change, donc les épreuves ne sont pas indépendantes.

## formule · single
$X$ suit la loi binomiale $\mathcal{B}(n\,;p)$. Que vaut $P(X = k)$, pour $0 \leq k \leq n$ ?

- [x] $\dbinom{n}{k}\,p^k\,(1 - p)^{n-k}$
- [ ] $\dbinom{n}{k}\,p^{n-k}\,(1 - p)^{k}$
- [ ] $\dbinom{n}{k}\,p^k$
- [ ] $p^k\,(1 - p)^{n-k}$

> $\dbinom{n}{k}$ compte les chemins de l'arbre à $k$ succès (trois chemins pour $k = 2$ avec $n = 3$ sur la figure), et chaque chemin a pour probabilité $p^k(1-p)^{n-k}$. Sans le coefficient binomial, on obtient la probabilité d'**un seul** chemin.

## esperance-variance · single
$X$ suit la loi $\mathcal{B}(n\,;p)$. Que valent $E(X)$ et $V(X)$ ?

- [x] $E(X) = np$ et $V(X) = np(1 - p)$
- [ ] $E(X) = np$ et $V(X) = np$
- [ ] $E(X) = p$ et $V(X) = np(1 - p)$
- [ ] $E(X) = n(1 - p)$ et $V(X) = np(1 - p)$

> $X$ est la somme de $n$ variables de Bernoulli indépendantes : espérances et variances s'additionnent, $n \times p$ et $n \times p(1 - p)$. L'écart-type vaut $\sqrt{np(1 - p)}$.

## au-moins-un · single
$X$ suit la loi $\mathcal{B}(n\,;p)$. Que vaut $P(X \geq 1)$ ?

- [x] $1 - (1 - p)^n$
- [ ] $1 - p^n$
- [ ] $(1 - p)^n$
- [ ] $np$

> L'événement contraire de « au moins un succès » est « aucun succès » : $P(X = 0) = (1 - p)^n$. D'où $P(X \geq 1) = 1 - (1 - p)^n$.

## tchebychev · single
Quelle est l'inégalité de Bienaymé-Tchebychev, pour $\delta > 0$ ?

- [x] $P\big(|X - E(X)| \geq \delta\big) \leq \dfrac{V(X)}{\delta^2}$
- [ ] $P\big(|X - E(X)| \geq \delta\big) \leq \dfrac{V(X)}{\delta}$
- [ ] $P\big(|X - E(X)| \leq \delta\big) \leq \dfrac{V(X)}{\delta^2}$
- [ ] $P\big(|X - E(X)| \geq \delta\big) \leq V(X)\,\delta^2$

> Plus la variance est petite, plus il est improbable que $X$ s'écarte de son espérance de $\delta$ ou plus. Le carré de $\delta$ se trouve au dénominateur : un écart deux fois plus grand est quatre fois moins probable (au plus).

## somme-variables · single
Si $X$ et $Y$ sont des variables aléatoires **indépendantes**, que vaut $V(X + Y)$ ?

- [x] $V(X) + V(Y)$
- [ ] $V(X) \times V(Y)$
- [ ] $\sqrt{V(X) + V(Y)}$
- [ ] $V(X) - V(Y)$

> Pour des variables indépendantes, les variances s'ajoutent (c'est ce qui donne $np(1-p)$ pour la loi binomiale). Les écarts-types, eux, ne s'ajoutent pas.

## vrai-faux · multiple
Quelles affirmations sont vraies ?

- [x] $E(X) = np$ pour $X \sim \mathcal{B}(n\,;p)$
- [x] $V(aX + b) = a^2 V(X)$
- [x] $P(X \geq 1) = 1 - (1 - p)^n$ pour $X \sim \mathcal{B}(n\,;p)$
- [ ] $V(aX + b) = a V(X) + b$
- [ ] Un tirage sans remise de $n$ boules suit toujours une loi binomiale

> La variance n'est pas linéaire : $V(aX + b) = a^2 V(X)$. Et un tirage sans remise n'est pas un schéma de Bernoulli : les épreuves sont dépendantes (on parle de loi hypergéométrique).
