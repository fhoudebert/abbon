---
id: binome-02
title: { fr: "Binôme de Newton : appliquer la formule" }
description: { fr: "Développer, extraire un coefficient, calculer des coefficients binomiaux et des sommes" }
level: approfondissement
tags: [maths, bac, formules, dénombrement]
---

## developper-1 · expression
Complétez : $(x + 1)^4 = x^4 + 4x^3 + \dots + 4x + 1$. Écrivez le terme manquant.

= $6x^2$

> Ligne $1, 4, 6, 4, 1$ du triangle de Pascal, avec $1^k = 1$.

## developper-2 · expression
Complétez : $(x - 1)^5 = x^5 - 5x^4 + 10x^3 \dots + 5x - 1$. Écrivez le terme manquant, avec son signe.

= $-10x^2$

> Ligne $1, 5, 10, 10, 5, 1$ avec les signes qui alternent : $(-1)^k$.

## developper-3 · expression
Complétez : $(2x + 1)^4 = 16x^4 + 32x^3 + \dots + 8x + 1$. Écrivez le terme manquant.

= $24x^2$

> $\dbinom{4}{k}(2x)^{4-k} \times 1^k$ : $1 \times 16x^4$, $4 \times 8x^3 = 32x^3$, $6 \times 4x^2 = 24x^2$, $4 \times 2x = 8x$, $1$. N'oubliez pas de mettre $2$ aussi à la puissance.

## coefficient-6-3 · numeric
Calculez $\dbinom{6}{3}$.

= 20

> $\dfrac{6!}{3!\,3!} = \dfrac{720}{36} = 20$.

## coefficient-10-2 · numeric
Calculez $\dbinom{10}{2}$.

= 45

> $\dfrac{10 \times 9}{2} = 45$ (formule $\dfrac{n(n-1)}{2}$).

## pascal-appli · numeric
Calculez $\dbinom{5}{2} + \dbinom{5}{3}$ sans développer les factorielles, en utilisant la relation de Pascal.

= 20

> $\dbinom{5}{2} + \dbinom{5}{3} = \dbinom{6}{3} = 20$ (et en effet $10 + 10$).

## coefficient-x3 · numeric
Quel est le coefficient de $x^3$ dans le développement de $(2x + 1)^5$ ?

= 80

> Terme en $x^3$ : $k = 2$ dans $\dbinom{5}{k}(2x)^{5-k}$ (donc $(2x)^3$) : $\dbinom{5}{2} \times 2^3 = 10 \times 8 = 80$.

## coefficient-x2 · numeric
Quel est le coefficient de $x^2$ dans le développement de $(x - 2)^4$ ?

= 24

> $\dbinom{4}{2}\,x^2\,(-2)^2 = 6 \times 4 = 24$ (le signe est positif car l'exposant $2$ de $-2$ est pair).

## terme-constant · numeric
Quel est le terme constant dans le développement de $\left(x + \dfrac{1}{x}\right)^4$ ?

= 6

> Terme général : $\dbinom{4}{k}\,x^{4-k}\left(\dfrac{1}{x}\right)^k = \dbinom{4}{k}\,x^{4-2k}$. Il est constant pour $4 - 2k = 0$, soit $k = 2$ : $\dbinom{4}{2} = 6$.

## somme-64 · numeric
Calculez $\displaystyle\sum_{k=0}^{6} \binom{6}{k}$.

= 64

> $2^6 = 64$.

## somme-alternee · numeric
Calculez $\displaystyle\sum_{k=0}^{7} (-1)^k \binom{7}{k}$.

= 0

> $(1 - 1)^7 = 0$.

## approximation · numeric
Avec le binôme, calculez $(1 + 0{,}01)^3$. Donnez la valeur exacte.

= 1,030301

> $1 + 3 \times 0{,}01 + 3 \times 0{,}01^2 + 0{,}01^3 = 1 + 0{,}03 + 0{,}0003 + 0{,}000001 = 1{,}030301$. Les premiers termes suffisent pour une approximation : $1{,}03$.
