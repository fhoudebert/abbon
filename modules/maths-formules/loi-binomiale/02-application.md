---
id: loi-binomiale-02
title: { fr: "Variables aléatoires et loi binomiale : appliquer les formules" }
description: { fr: "Espérance, variance et écart-type d'une loi donnée, calculs avec la loi binomiale, inégalité de Bienaymé-Tchebychev" }
level: approfondissement
tags: [maths, bac, formules, probabilités]
---

## esperance · numeric
$X$ prend les valeurs $0$, $1$ et $2$ avec les probabilités $0{,}2$, $0{,}5$ et $0{,}3$. Calculez $E(X)$.

= 1,1

> $E(X) = 0 \times 0{,}2 + 1 \times 0{,}5 + 2 \times 0{,}3 = 0{,}5 + 0{,}6 = 1{,}1$.

## variance · numeric
Pour la même variable $X$ ($0$, $1$, $2$ avec les probabilités $0{,}2$, $0{,}5$, $0{,}3$), calculez $V(X)$.

= 0,49

> $E(X^2) = 0 + 1 \times 0{,}5 + 4 \times 0{,}3 = 1{,}7$ et $V(X) = 1{,}7 - 1{,}1^2 = 1{,}7 - 1{,}21 = 0{,}49$.

## ecart-type · numeric
Pour la même variable, calculez l'écart-type $\sigma(X)$.

= 0,7

> $\sigma(X) = \sqrt{0{,}49} = 0{,}7$.

## affine-esperance · numeric
Pour la même variable, calculez $E(2X + 3)$.

= 5,2

> $2E(X) + 3 = 2 \times 1{,}1 + 3 = 5{,}2$.

## affine-variance · numeric
Pour la même variable, calculez $V(2X + 3)$.

= 1,96

> $2^2 \times V(X) = 4 \times 0{,}49 = 1{,}96$. Le $+3$ n'intervient pas.

## binomiale-esperance · numeric
$X$ suit la loi $\mathcal{B}(5\,;0{,}4)$. Calculez $E(X)$.

= 2

> $np = 5 \times 0{,}4 = 2$.

## binomiale-variance · numeric
$X$ suit la loi $\mathcal{B}(5\,;0{,}4)$. Calculez $V(X)$.

= 1,2

> $np(1 - p) = 5 \times 0{,}4 \times 0{,}6 = 1{,}2$.

## binomiale-ecart-type · numeric
$X$ suit la loi $\mathcal{B}(100\,;0{,}5)$. Calculez $\sigma(X)$.

= 5

> $V(X) = 100 \times 0{,}5 \times 0{,}5 = 25$ et $\sigma(X) = \sqrt{25} = 5$.

## probabilite-4 · numeric
$X$ suit la loi $\mathcal{B}(4\,;0{,}5)$. Calculez $P(X = 2)$.

= 0,375

> $\dbinom{4}{2} \times 0{,}5^2 \times 0{,}5^2 = 6 \times 0{,}0625 = 0{,}375$.

## probabilite-3 · numeric
$X$ suit la loi $\mathcal{B}(3\,;0{,}2)$. Calculez $P(X = 2)$.

= 0,096

> $\dbinom{3}{2} \times 0{,}2^2 \times 0{,}8 = 3 \times 0{,}04 \times 0{,}8 = 0{,}096$.

## au-moins-un · numeric
$X$ suit la loi $\mathcal{B}(3\,;0{,}5)$. Calculez $P(X \geq 1)$.

= 0,875

> $1 - P(X = 0) = 1 - 0{,}125 = 0{,}875$.

## au-moins-un-dix · numeric
$X$ suit la loi $\mathcal{B}(10\,;0{,}3)$. Calculez $P(X \geq 1)$. Donnez une valeur approchée à $0{,}001$ près.

= 0,972 ± 0,001

> $1 - 0{,}7^{10} \approx 1 - 0{,}0282 = 0{,}9718$, soit $0{,}972$.

## qcm-hasard · numeric
Un questionnaire de $10$ questions propose chacune $4$ réponses dont une seule est juste. On répond au hasard. Quelle est la probabilité d'avoir exactement $3$ bonnes réponses ? Donnez une valeur approchée à $0{,}001$ près.

= 0,250 ± 0,001

> $X \sim \mathcal{B}\left(10\,;\dfrac{1}{4}\right)$ : $P(X = 3) = \dbinom{10}{3}\left(\dfrac{1}{4}\right)^3\left(\dfrac{3}{4}\right)^7 = 120 \times \dfrac{1}{64} \times 0{,}1335 \approx 0{,}250$.

## tchebychev-appli · numeric
$X$ a pour espérance $10$ et pour variance $4$. Quelle majoration l'inégalité de Bienaymé-Tchebychev donne-t-elle pour $P\big(|X - 10| \geq 4\big)$ ?

= 0,25

> $\dfrac{V(X)}{\delta^2} = \dfrac{4}{16} = 0{,}25$ : la probabilité est au plus $25\,\%$.

## sans-remise · single
Une urne contient $3$ boules rouges et $7$ noires. On tire $3$ boules **sans remise** et $X$ est le nombre de boules rouges. $X$ suit-elle une loi binomiale ?

- [x] Non : les tirages ne sont pas indépendants, la composition de l'urne change
- [ ] Oui, $\mathcal{B}(3\,;0{,}3)$
- [ ] Oui, $\mathcal{B}(10\,;0{,}3)$
- [ ] Oui, $\mathcal{B}(3\,;0{,}7)$

> Avec remise, on aurait $\mathcal{B}(3\,;0{,}3)$. Sans remise, la probabilité de la deuxième boule dépend de la première (loi hypergéométrique).
