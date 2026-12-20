---
id: suites-01
title: { fr: "Sommes de termes : reconnaître la formule" }
description: { fr: "Somme de termes consécutifs d'une suite arithmétique ou géométrique, sommes usuelles" }
level: bases
tags: [maths, bac, formules, suites]
---

## somme-arithmetique · single
Soit $(u_n)$ une suite arithmétique. Que vaut $S_n = u_1 + u_2 + \dots + u_n$ ?

- [x] $S_n = \dfrac{n}{2}\,(u_1 + u_n)$
- [ ] $S_n = \dfrac{n}{2}\,(u_1 - u_n)$
- [ ] $S_n = n\,(u_1 + u_n)$
- [ ] $S_n = \dfrac{u_1 + u_n}{2n}$

> Nombre de termes $\times$ moyenne du premier et du dernier. Preuve de Gauss : en écrivant la somme dans les deux sens, chaque paire $u_k + u_{n+1-k}$ vaut $u_1 + u_n$ ; il y a $n$ paires pour $2S_n$, donc $S_n = \dfrac{n(u_1 + u_n)}{2}$.

## nombre-termes · single
Combien y a-t-il de termes dans la somme $u_p + u_{p+1} + \dots + u_n$ ?

- [x] $n - p + 1$
- [ ] $n - p$
- [ ] $n + p + 1$
- [ ] $n - p - 1$

> Il faut compter les deux extrémités : de $u_3$ à $u_7$, il y a $7 - 3 + 1 = 5$ termes. De $u_0$ à $u_n$, il y en a $n + 1$.

## formule-generale · single
Pour une suite arithmétique, la somme de termes consécutifs de $u_p$ à $u_n$ vaut :

- [x] $(n - p + 1) \times \dfrac{u_p + u_n}{2}$
- [ ] $(n - p) \times \dfrac{u_p + u_n}{2}$
- [ ] $(n - p + 1) \times (u_p + u_n)$
- [ ] $(n + p) \times \dfrac{u_p + u_n}{2}$

> La formule générale : **(nombre de termes) $\times$ (premier + dernier) $\div\, 2$**. Elle contient $S_n = \dfrac{n}{2}(u_1 + u_n)$ pour $p = 1$.

## depuis-zero · single
Pour une suite arithmétique, que vaut $u_0 + u_1 + \dots + u_n$ ?

- [x] $\dfrac{n + 1}{2}\,(u_0 + u_n)$
- [ ] $\dfrac{n}{2}\,(u_0 + u_n)$
- [ ] $(n + 1)\,(u_0 + u_n)$
- [ ] $\dfrac{u_0 + u_n}{2}$

> Il y a $n + 1$ termes quand on part de $u_0$ : on ne peut pas utiliser $\dfrac{n}{2}$ tel quel.

## somme-entiers · single
Que vaut $1 + 2 + 3 + \dots + n$ ?

- [x] $\dfrac{n(n + 1)}{2}$
- [ ] $\dfrac{n(n - 1)}{2}$
- [ ] $n^2$
- [ ] $\dfrac{(n + 1)(n + 2)}{2}$

> C'est la formule arithmétique avec $u_1 = 1$ et $u_n = n$ : $\dfrac{n(1 + n)}{2}$. Vérification avec $n = 4$ : $1 + 2 + 3 + 4 = 10 = \dfrac{4 \times 5}{2}$.

## somme-geometrique · single
Soit $(u_n)$ géométrique de raison $q \neq 1$. Que vaut $S_n = u_1 + u_2 + \dots + u_n$ ?

- [x] $S_n = u_1\,\dfrac{1 - q^{n}}{1 - q}$
- [ ] $S_n = u_1\,\dfrac{1 - q^{n+1}}{1 - q}$
- [ ] $S_n = u_1\,\dfrac{1 - q^{n}}{1 + q}$
- [ ] $S_n = u_1\,\dfrac{q^{n} - 1}{q + 1}$

> **Premier terme $\times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$.** Ici il y a $n$ termes, donc l'exposant est $n$. Vérification avec $q = 2$, $u_1 = 1$, $n = 3$ : $1 + 2 + 4 = 7 = \dfrac{1 - 8}{1 - 2}$.

## geometrique-q-un · single
Si la raison vaut $q = 1$, que vaut $u_1 + u_2 + \dots + u_n$ pour une suite géométrique ?

- [x] $n\,u_1$
- [ ] $u_1$
- [ ] $0$
- [ ] La formule $u_1\,\dfrac{1 - q^n}{1 - q}$ s'applique encore

> Pour $q = 1$, la suite est constante, égale à $u_1$ : la somme de $n$ termes vaut $n\,u_1$. Dans la formule, $1 - q = 0$ interdirait la division : c'est pourquoi on précise $q \neq 1$.

## somme-puissances · single
Que vaut $1 + q + q^2 + \dots + q^n$, pour $q \neq 1$ ?

- [x] $\dfrac{1 - q^{n+1}}{1 - q}$
- [ ] $\dfrac{1 - q^{n}}{1 - q}$
- [ ] $\dfrac{1 - q^{n+1}}{1 + q}$
- [ ] $\dfrac{q^{n} - 1}{q - 1}$

> De $q^0$ à $q^n$, il y a $n + 1$ termes : l'exposant est $n + 1$. Test : $q = 2$, $n = 3$ : $1 + 2 + 4 + 8 = 15 = \dfrac{1 - 16}{1 - 2}$.

## forme-equivalente · single
Pour $q \neq 1$, quelle écriture est égale à $u_1\,\dfrac{1 - q^n}{1 - q}$ ?

- [x] $u_1\,\dfrac{q^n - 1}{q - 1}$
- [ ] $u_1\,\dfrac{q^n - 1}{1 - q}$
- [ ] $u_1\,\dfrac{1 - q^n}{q - 1}$
- [ ] $u_1\,\dfrac{q^n + 1}{q + 1}$

> On change le signe du numérateur **et** du dénominateur, le quotient ne change pas. Pratique quand $q > 1$ : $\dfrac{q^n - 1}{q - 1}$ est positif.

## limite-somme · single
Si $-1 < q < 1$, vers quoi tend $1 + q + q^2 + \dots + q^n$ quand $n \to +\infty$ ?

- [x] $\dfrac{1}{1 - q}$
- [ ] $\dfrac{1}{1 + q}$
- [ ] $0$
- [ ] $+\infty$

> $q^{n+1} \to 0$ car $|q| < 1$, donc $\dfrac{1 - q^{n+1}}{1 - q} \to \dfrac{1}{1 - q}$. Exemple : $1 + \dfrac{1}{2} + \dfrac{1}{4} + \dots \to \dfrac{1}{1 - 1/2} = 2$.

## vrai-faux · multiple
Quelles égalités sont vraies (suite arithmétique pour les deux premières, avec $n \geq 1$) ?

- [x] $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$
- [x] $u_1 + \dots + u_n = \dfrac{n}{2}(u_1 + u_n)$
- [x] $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$ pour $q \neq 1$
- [ ] $u_1 + \dots + u_n = n\,(u_1 + u_n)$
- [ ] Le nombre de termes de $u_0$ à $u_n$ est $n$

> Le facteur $\dfrac{1}{2}$ ne s'oublie pas, et de $u_0$ à $u_n$ il y a $n + 1$ termes.
