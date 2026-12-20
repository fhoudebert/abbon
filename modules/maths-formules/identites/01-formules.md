---
id: identites-01
title: { fr: "Identités remarquables : reconnaître la formule" }
description: { fr: "Carrés, différence de deux carrés, cubes, coefficients $1\\,3\\,3\\,1$, factorisation de $a^3 \\pm b^3$" }
level: bases
tags: [maths, bac, formules, algèbre]
---

## carre-somme · single
Que vaut $(a + b)^2$ ?

- [x] $a^2 + 2ab + b^2$
- [ ] $a^2 + b^2$
- [ ] $a^2 + ab + b^2$
- [ ] $a^2 + 2ab - b^2$

> Le double produit $2ab$ ne s'oublie pas : $(a+b)^2 = (a+b)(a+b) = a^2 + ab + ba + b^2$. L'erreur $a^2 + b^2$ est la plus fréquente ; $(3+4)^2 = 49$ alors que $3^2 + 4^2 = 25$.

## carre-difference · single
Que vaut $(a - b)^2$ ?

- [x] $a^2 - 2ab + b^2$
- [ ] $a^2 - b^2$
- [ ] $a^2 - 2ab - b^2$
- [ ] $a^2 + 2ab + b^2$

> Seul le double produit change de signe ; $b^2$ reste **positif** (c'est un carré). $a^2 - b^2$ est le développement de $(a-b)(a+b)$, un autre produit.

## difference-carres · single
Que vaut $(a - b)(a + b)$ ?

- [x] $a^2 - b^2$
- [ ] $a^2 + b^2$
- [ ] $a^2 - 2ab + b^2$
- [ ] $a^2 - ab + b^2$

> Les termes croisés $+ab$ et $-ab$ s'annulent. Lue de droite à gauche, $a^2 - b^2 = (a-b)(a+b)$ est la **factorisation** d'une différence de deux carrés : par exemple $x^2 - 9 = (x-3)(x+3)$.

## cube-somme · single
Que vaut $(a + b)^3$ ?

- [x] $a^3 + 3a^2b + 3ab^2 + b^3$
- [ ] $a^3 + b^3$
- [ ] $a^3 + 2a^2b + 2ab^2 + b^3$
- [ ] $a^3 + 3a^2b + 3ab^2 - b^3$

> $(a+b)^3 = (a+b)(a^2 + 2ab + b^2)$ ; en développant, on trouve les coefficients $1, 3, 3, 1$. Les puissances de $a$ décroissent et celles de $b$ croissent.

## cube-difference · single
Que vaut $(a - b)^3$ ?

- [x] $a^3 - 3a^2b + 3ab^2 - b^3$
- [ ] $a^3 - b^3$
- [ ] $a^3 - 3a^2b - 3ab^2 - b^3$
- [ ] $a^3 - 3a^2b + 3ab^2 + b^3$

> Les signes **alternent** : $+\,-\,+\,-$. On obtient la formule de $(a+b)^3$ en remplaçant $b$ par $-b$ : $(-b)^2 = b^2$ reste positif, $(-b)^3 = -b^3$ devient négatif.

## coefficients · single
Quels sont les coefficients du développement de $(a + b)^3$, dans l'ordre ?

- [x] $1,\ 3,\ 3,\ 1$
- [ ] $1,\ 2,\ 2,\ 1$
- [ ] $1,\ 2,\ 1$
- [ ] $1,\ 4,\ 6,\ 4,\ 1$

> C'est la ligne du triangle de Pascal : $1\ 2\ 1$ pour la puissance 2, $1\ 3\ 3\ 1$ pour la puissance 3, $1\ 4\ 6\ 4\ 1$ pour la puissance 4. Chaque nombre est la somme des deux qui sont au-dessus de lui.

## somme-cubes · single
Comment se factorise $a^3 + b^3$ ?

- [x] $(a + b)(a^2 - ab + b^2)$
- [ ] $(a + b)(a^2 + ab + b^2)$
- [ ] $(a - b)(a^2 + ab + b^2)$
- [ ] $(a + b)^3$

> On vérifie en développant : $(a+b)(a^2 - ab + b^2) = a^3 - a^2b + ab^2 + a^2b - ab^2 + b^3 = a^3 + b^3$. Le premier facteur a le **même signe** que la somme, le trinôme a un **signe moins** au milieu.

## difference-cubes · single
Comment se factorise $a^3 - b^3$ ?

- [x] $(a - b)(a^2 + ab + b^2)$
- [ ] $(a - b)(a^2 - ab + b^2)$
- [ ] $(a + b)(a^2 - ab + b^2)$
- [ ] $(a - b)^3$

> Le premier facteur a le même signe que la différence, le trinôme a un signe **plus** au milieu. Règle pour les deux factorisations : au milieu du trinôme, on met le signe **contraire** de celui du premier facteur ; le dernier terme est toujours $+b^2$. On vérifie avec $a = 2$, $b = 1$ : $8 - 1 = 7 = 1 \times (4 + 2 + 1)$.

## vrai-faux · multiple
Quelles égalités sont vraies pour tous réels $a$ et $b$ ?

- [x] $(a - b)^2 = a^2 - 2ab + b^2$
- [x] $(a + b)(a - b) = a^2 - b^2$
- [x] $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
- [ ] $(a + b)^2 = a^2 + b^2$
- [ ] $(a - b)^3 = a^3 - b^3$

> Un contre-exemple suffit : avec $a = 2$ et $b = 1$, $(a+b)^2 = 9 \neq 5 = a^2 + b^2$ et $(a-b)^3 = 1 \neq 7 = a^3 - b^3$.

## oppose · single
Que peut-on dire de $(a - b)^2$ et de $(b - a)^2$ ?

- [x] Elles sont égales
- [ ] Elles sont opposées
- [ ] Elles sont égales seulement si $a = b$
- [ ] Elles sont égales seulement si $a$ et $b$ sont positifs

> $b - a = -(a - b)$ et le carré d'un opposé est le carré du nombre : $(b-a)^2 = (a-b)^2$. Ce n'est plus vrai pour les cubes : $(b-a)^3 = -(a-b)^3$.

## b-moins-b · single
Comment passe-t-on de la formule de $(a + b)^3$ à celle de $(a - b)^3$ ?

- [x] En remplaçant $b$ par $-b$
- [ ] En remplaçant $a$ par $-a$
- [ ] En changeant tous les signes
- [ ] En échangeant $a$ et $b$

> $(a + (-b))^3 = a^3 + 3a^2(-b) + 3a(-b)^2 + (-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$. Le même principe donne $(a-b)^2$ à partir de $(a+b)^2$.
