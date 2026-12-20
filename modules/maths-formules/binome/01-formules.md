---
id: binome-01
title: { fr: "Binôme de Newton : reconnaître la formule" }
description: { fr: "Formule du binôme, coefficients binomiaux, symétrie, triangle de Pascal, sommes de coefficients" }
level: bases
tags: [maths, bac, formules, dénombrement]
---

## formule · single
Quelle est la formule du binôme de Newton pour $(a + b)^n$, $n \in \mathbb{N}$ ?

- [x] $(a + b)^n = \displaystyle\sum_{k=0}^{n} \binom{n}{k}\,a^{n-k}\,b^{k}$
- [ ] $(a + b)^n = \displaystyle\sum_{k=0}^{n} \binom{n}{k}\,a^{k}\,b^{k}$
- [ ] $(a + b)^n = \displaystyle\sum_{k=1}^{n} \binom{n}{k}\,a^{n-k}\,b^{k}$
- [ ] $(a + b)^n = a^n + b^n$

> Les exposants de $a$ **décroissent** de $n$ à $0$ pendant que ceux de $b$ **croissent** de $0$ à $n$, avec toujours $(n - k) + k = n$. La somme commence à $k = 0$ (terme en $a^n$) et finit à $k = n$ (terme en $b^n$).

## coefficient · single
Que vaut le coefficient binomial $\dbinom{n}{k}$, pour $0 \leq k \leq n$ ?

- [x] $\dfrac{n!}{k!\,(n-k)!}$
- [ ] $\dfrac{n!}{k!}$
- [ ] $\dfrac{n!}{(n-k)!}$
- [ ] $\dfrac{n!}{k\,(n-k)}$

> C'est le nombre de façons de choisir $k$ éléments parmi $n$ : on retire l'ordre ($k!$) et l'ordre des $n - k$ autres éléments. $\dbinom{5}{2} = \dfrac{120}{2 \times 6} = 10$.

## symetrie · single
Quelle relation de symétrie vérifient les coefficients binomiaux ?

- [x] $\dbinom{n}{k} = \dbinom{n}{n-k}$
- [ ] $\dbinom{n}{k} = \dbinom{n}{k+1}$
- [ ] $\dbinom{n}{k} = -\dbinom{n}{n-k}$
- [ ] $\dbinom{n}{k} = \dbinom{k}{n}$

> Choisir $k$ éléments à garder revient à choisir les $n - k$ à écarter. Les lignes du triangle de Pascal se lisent donc de la même façon dans les deux sens ($1, 4, 6, 4, 1$).

## pascal · single
Quelle est la relation de Pascal ?

- [x] $\dbinom{n}{k} + \dbinom{n}{k+1} = \dbinom{n+1}{k+1}$
- [ ] $\dbinom{n}{k} + \dbinom{n}{k+1} = \dbinom{n}{k+1}$
- [ ] $\dbinom{n}{k} \times \dbinom{n}{k+1} = \dbinom{n+1}{k+1}$
- [ ] $\dbinom{n}{k} + \dbinom{n}{k+1} = \dbinom{n+1}{k}$

> Chaque nombre du triangle est la somme des deux qui sont au-dessus. Exemple : $\dbinom{4}{1} + \dbinom{4}{2} = 4 + 6 = 10 = \dbinom{5}{2}$. En bas, l'indice supérieur augmente de $1$ **et** l'indice du bas aussi.

## valeurs · single
Quelles sont les valeurs de $\dbinom{n}{0}$, $\dbinom{n}{1}$ et $\dbinom{n}{n}$ ?

- [x] $1$, $n$ et $1$
- [ ] $0$, $n$ et $1$
- [ ] $1$, $1$ et $n$
- [ ] $1$, $n$ et $n$

> Il y a une seule façon de ne rien choisir, $n$ façons de choisir un élément, une seule façon de tout choisir. Aussi $\dbinom{n}{2} = \dfrac{n(n-1)}{2}$.

## somme · single
Que vaut $\displaystyle\sum_{k=0}^{n} \binom{n}{k}$ ?

- [x] $2^n$
- [ ] $n^2$
- [ ] $2n$
- [ ] $n!$

> On prend $a = b = 1$ dans $(a + b)^n$ : $(1 + 1)^n = 2^n$. C'est aussi le nombre de sous-ensembles d'un ensemble à $n$ éléments.

## somme-alternee · single
Pour $n \geq 1$, que vaut $\displaystyle\sum_{k=0}^{n} (-1)^k \binom{n}{k}$ ?

- [x] $0$
- [ ] $1$
- [ ] $2^n$
- [ ] $(-1)^n$

> On prend $a = 1$ et $b = -1$ : $(1 - 1)^n = 0$ (pour $n \geq 1$). Pour $n = 3$ : $1 - 3 + 3 - 1 = 0$.

## nombre-termes · single
Combien de termes y a-t-il dans le développement de $(a + b)^n$ ?

- [x] $n + 1$
- [ ] $n$
- [ ] $2n$
- [ ] $n - 1$

> De $k = 0$ à $k = n$ : $n + 1$ termes. $(a + b)^3$ en a $4$ : $a^3$, $3a^2b$, $3ab^2$, $b^3$.

## terme-general · single
Quel est le terme de rang $k + 1$ du développement de $(a + b)^n$ ?

- [x] $\dbinom{n}{k}\,a^{n-k}\,b^{k}$
- [ ] $\dbinom{n}{k}\,a^{k}\,b^{n-k}$
- [ ] $\dbinom{n}{k+1}\,a^{n-k}\,b^{k}$
- [ ] $k\,a^{n-k}\,b^{k}$

> Le terme de **rang** $k + 1$ correspond à l'indice $k$, car $k$ commence à $0$ : le premier terme est $a^n$ ($k = 0$). Utile pour chercher le coefficient d'une puissance donnée.

## difference · single
Quelle est la formule de $(a - b)^n$ ?

- [x] $\displaystyle\sum_{k=0}^{n} \binom{n}{k}\,(-1)^k\,a^{n-k}\,b^{k}$
- [ ] $\displaystyle\sum_{k=0}^{n} \binom{n}{k}\,a^{n-k}\,b^{k}$
- [ ] $\displaystyle\sum_{k=0}^{n} \binom{n}{k}\,(-1)^n\,a^{n-k}\,b^{k}$
- [ ] $a^n - b^n$

> On remplace $b$ par $-b$ : $(-b)^k = (-1)^k b^k$. Les signes alternent : $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$. Le signe dépend de $k$, pas de $n$.

## sens · single
Que compte le nombre $\dbinom{n}{k}$ ?

- [x] Le nombre de parties à $k$ éléments d'un ensemble à $n$ éléments (ou de chemins à $k$ succès dans l'arbre de $n$ épreuves)
- [ ] Le nombre de façons d'ordonner $k$ éléments parmi $n$
- [ ] Le nombre d'éléments d'un ensemble à $n + k$ éléments
- [ ] Le nombre de façons d'ordonner $n$ éléments

> Parties : l'ordre ne compte pas. Les arrangements $\dfrac{n!}{(n-k)!}$ comptent les listes ordonnées. En probabilités, c'est le nombre de chemins avec $k$ succès dans un schéma de Bernoulli : $P(X = k) = \dbinom{n}{k}p^k(1-p)^{n-k}$.

## vrai-faux · multiple
Quelles égalités sont vraies pour $0 \leq k \leq n$ ?

- [x] $\dbinom{n}{k} = \dbinom{n}{n-k}$
- [x] $\displaystyle\sum_{k=0}^{n}\binom{n}{k} = 2^n$
- [x] $\dbinom{n}{0} = \dbinom{n}{n} = 1$
- [ ] $(a + b)^n = a^n + b^n$
- [ ] $\dbinom{n}{k} = \dfrac{n!}{k!}$

> $(a + b)^2 = a^2 + 2ab + b^2 \neq a^2 + b^2$ : il manque les termes du milieu, qui portent les coefficients binomiaux.
