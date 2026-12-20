---
id: inequations-01
title: { fr: "Inégalités et valeur absolue : reconnaître la règle" }
description: { fr: "Opérations sur les inégalités, fonctions croissantes, définition et propriétés de la valeur absolue" }
level: bases
tags: [maths, bac, formules, algèbre]
---

## multiplication-negatif · single
On sait que $a < b$ et que $c < 0$. Que peut-on dire de $ac$ et $bc$ ?

- [x] $ac > bc$
- [ ] $ac < bc$
- [ ] $ac = bc$
- [ ] On ne peut rien dire

> Multiplier (ou diviser) par un nombre **négatif** change le sens de l'inégalité. Exemple : $2 < 5$, mais $2 \times (-3) = -6 > -15 = 5 \times (-3)$. Pour un nombre positif, le sens est conservé.

## proprietes · multiple
Pour $a < b$, quelles propriétés sont vraies ?

- [x] $a + c < b + c$ pour tout réel $c$
- [x] $ac < bc$ pour tout réel $c > 0$
- [ ] $ac < bc$ pour tout réel $c$
- [ ] $a^2 < b^2$ dans tous les cas
- [ ] $\dfrac{1}{a} > \dfrac{1}{b}$ dans tous les cas

> Contre-exemples : avec $a = -3 < b = 1$, $a^2 = 9 > b^2 = 1$ ; avec $a = -1 < b = 1$, $\dfrac{1}{a} = -1 < 1 = \dfrac{1}{b}$. Le carré et l'inverse ne conservent l'ordre (ou ne l'inversent) que sous condition de signe.

## carre · single
Pour $a$ et $b$ **positifs**, que vaut l'équivalence « $a \leq b$ » ?

- [x] $a^2 \leq b^2$
- [ ] $a^2 \geq b^2$
- [ ] $-a \leq -b$
- [ ] $\sqrt{a} \geq \sqrt{b}$

> La fonction carré est croissante sur $[0\,;+\infty[$ : elle conserve l'ordre. Sur les négatifs, elle l'inverse ($-3 < -2$ mais $9 > 4$). La racine carrée est aussi croissante : $a \leq b \iff \sqrt{a} \leq \sqrt{b}$.

## inverse-positifs · single
Si $0 < a \leq b$, que peut-on dire de $\dfrac{1}{a}$ et de $\dfrac{1}{b}$ ?

- [x] $\dfrac{1}{a} \geq \dfrac{1}{b}$
- [ ] $\dfrac{1}{a} \leq \dfrac{1}{b}$
- [ ] $\dfrac{1}{a} = \dfrac{1}{b}$
- [ ] On ne peut rien dire

> La fonction inverse est **décroissante** sur $]0\,;+\infty[$ : elle renverse l'ordre. Exemple : $2 \leq 4$ et $\dfrac{1}{2} \geq \dfrac{1}{4}$.

## inverse-signes · single
Si $a < 0 < b$, que peut-on dire de $\dfrac{1}{a}$ et de $\dfrac{1}{b}$ ?

- [x] $\dfrac{1}{a} < \dfrac{1}{b}$
- [ ] $\dfrac{1}{a} > \dfrac{1}{b}$
- [ ] $\dfrac{1}{a} = \dfrac{1}{b}$
- [ ] On ne peut rien dire

> $\dfrac{1}{a}$ est négatif et $\dfrac{1}{b}$ est positif, donc $\dfrac{1}{a} < \dfrac{1}{b}$. La règle « l'inverse renverse l'ordre » ne vaut que pour deux nombres **de même signe** : la fonction inverse n'est pas décroissante sur $\mathbb{R}^*$ tout entier.

## ln · single
Pour $a > 0$ et $b > 0$, à quelle inégalité équivaut $\ln a \leq \ln b$ ?

- [x] $a \leq b$
- [ ] $a \geq b$
- [ ] $a \leq \ln b$
- [ ] $a + b \leq 0$

> La fonction $\ln$ est strictement croissante sur $]0\,;+\infty[$ : elle conserve l'ordre dans les deux sens. Les nombres doivent être strictement positifs pour que $\ln a$ et $\ln b$ existent. Exemple : $\ln x \leq 1 \iff 0 < x \leq e$.

## exp · single
À quelle inégalité équivaut $e^{a} \leq e^{b}$ ?

- [x] $a \leq b$
- [ ] $a \geq b$
- [ ] $|a| \leq |b|$
- [ ] $a \leq e^{b}$

> L'exponentielle est strictement croissante sur $\mathbb{R}$ : $e^a \leq e^b \iff a \leq b$, pour **tous** réels. $|a| \leq |b|$ est faux : avec $a = -3$ et $b = 1$, $e^{-3} \leq e$ mais $|a| > |b|$.

## definition · single
Quelle est la définition de $|x|$ pour un réel $x$ ?

- [x] $|x| = x$ si $x \geq 0$ et $|x| = -x$ si $x \leq 0$
- [ ] $|x| = x$ pour tout réel $x$
- [ ] $|x| = -x$ si $x \geq 0$ et $|x| = x$ si $x \leq 0$
- [ ] $|x| = x^2$

> La valeur absolue est la **distance** de $x$ à $0$ : toujours positive ou nulle. $|-4| = -(-4) = 4$. Elle vaut $\sqrt{x^2}$, et non $x^2$ : $|-4| = 4$ alors que $(-4)^2 = 16$.

## equation · single
Pour $a > 0$, quelles sont les solutions de $|x| = a$ ?

- [x] $x = a$ ou $x = -a$
- [ ] $x = a$ seulement
- [ ] $x = a$ et $x = -a$ à la fois
- [ ] $x = a^2$

> Deux nombres sont à la distance $a$ de $0$ : $a$ et $-a$. On écrit « ou », pas « et » : $x$ prend l'une ou l'autre valeur. Si $a = 0$ il y a une seule solution ; si $a < 0$, aucune.

## inferieur · single
Pour $a \geq 0$, à quoi équivaut $|x| \leq a$ ?

- [x] $-a \leq x \leq a$
- [ ] $x \leq -a$ ou $x \geq a$
- [ ] $x \leq a$
- [ ] $x \geq -a$

> Les points à une distance d'au plus $a$ de l'origine forment l'intervalle $[-a\,;a]$. Écrire seulement $x \leq a$ oublie la borne $-a$ : $x = -10$ vérifie $x \leq 3$, mais $|-10| = 10 > 3$.

## superieur · single
Pour $a \geq 0$, à quoi équivaut $|x| \geq a$ ?

- [x] $x \leq -a$ ou $x \geq a$
- [ ] $-a \leq x \leq a$
- [ ] $x \geq a$
- [ ] $x \leq -a$ et $x \geq a$

> Les points à une distance d'au moins $a$ de l'origine sont à gauche de $-a$ **ou** à droite de $a$ : $]-\infty\,;-a] \cup [a\,;+\infty[$. Le « et » donnerait un ensemble vide.

## distance · single
Pour $r \geq 0$, à quel ensemble appartient $x$ si $|x - a| \leq r$ ?

- [x] $[a - r\,;a + r]$
- [ ] $[r - a\,;r + a]$
- [ ] $[-r\,;r]$
- [ ] $]-\infty\,;a - r] \cup [a + r\,;+\infty[$

> $|x - a|$ est la distance entre $x$ et $a$ : les nombres à distance au plus $r$ de $a$ forment l'intervalle de centre $a$ et de rayon $r$. On passe de $|X| \leq r$ à $-r \leq X \leq r$ avec $X = x - a$, puis on ajoute $a$.

## proprietes-abs · multiple
Quelles propriétés de la valeur absolue sont vraies pour tous réels $x$ et $y$ ?

- [x] $|xy| = |x|\,|y|$
- [x] $|x + y| \leq |x| + |y|$
- [x] $|x| = \sqrt{x^2}$
- [ ] $|x + y| = |x| + |y|$
- [ ] $|-x| = -|x|$

> $|x+y| \leq |x| + |y|$ est l'**inégalité triangulaire**, avec égalité seulement si $x$ et $y$ ont le même signe : $|3 + (-5)| = 2 < 8 = |3| + |-5|$. Et $|-x| = |x|$ (positif) : $|-x| = -|x|$ est faux dès que $x \neq 0$.

## racine-carre · numeric
Calculez $\sqrt{(-4)^2}$.

= 4

> $\sqrt{x^2} = |x|$, donc $\sqrt{(-4)^2} = |-4| = 4$ (et non $-4$). La racine carrée d'un nombre est toujours positive ou nulle.
