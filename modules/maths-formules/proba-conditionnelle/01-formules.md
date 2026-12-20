---
id: proba-conditionnelle-01
title: { fr: "Probabilités conditionnelles : reconnaître la formule" }
description: { fr: "Probabilité conditionnelle, formule des probabilités totales, indépendance, arbres pondérés" }
level: bases
tags: [maths, bac, formules, probabilités]
---

## definition · single
Soit $A$ et $B$ deux événements avec $P(A) \neq 0$. Que vaut $P_A(B)$, la probabilité de $B$ sachant $A$ ?

- [x] $\dfrac{P(A \cap B)}{P(A)}$
- [ ] $\dfrac{P(A \cap B)}{P(B)}$
- [ ] $P(A) \times P(B)$
- [ ] $\dfrac{P(A)}{P(A \cap B)}$

> On se place dans l'univers réduit à $A$ : on divise par $P(A)$, probabilité de l'événement **qui est connu**. Diviser par $P(B)$ donnerait $P_B(A)$.

## produit · single
Quelle égalité est vraie (avec $P(A) \neq 0$) ?

- [x] $P(A \cap B) = P(A) \times P_A(B)$
- [ ] $P(A \cap B) = P(A) + P_A(B)$
- [ ] $P(A \cap B) = P(A) \times P(B)$ dans tous les cas
- [ ] $P(A \cap B) = \dfrac{P_A(B)}{P(A)}$

> C'est la définition réécrite : c'est le produit des probabilités le long d'un chemin de l'arbre. Le produit $P(A) \times P(B)$ ne vaut $P(A \cap B)$ que pour des événements indépendants.

## symetrie · single
Laquelle de ces expressions est aussi égale à $P(A \cap B)$ ?

- [x] $P(B) \times P_B(A)$
- [ ] $P(B) \times P_A(B)$
- [ ] $\dfrac{P_B(A)}{P(B)}$
- [ ] $P(A) \times P_B(A)$

> $A \cap B = B \cap A$ : on peut conditionner par $A$ ou par $B$. Chaque fois, c'est $P(\text{l'événement connu}) \times P_{\text{connu}}(\text{l'autre})$.

## totales · single
Quelle est la formule des probabilités totales, avec la partition $\{A, \overline{A}\}$ ?

- [x] $P(B) = P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)$
- [ ] $P(B) = P_A(B) + P_{\overline{A}}(B)$
- [ ] $P(B) = P(A) + P(\overline{A})$
- [ ] $P(B) = P(A)\,P_A(B) \times P(\overline{A})\,P_{\overline{A}}(B)$

> On additionne les probabilités des chemins de l'arbre qui aboutissent à $B$. Il s'agit d'une **somme** de deux **produits** : $P(A \cap B) + P(\overline{A} \cap B)$.

## somme-un · single
Quelle égalité est toujours vraie (avec $P(A) \neq 0$ et $P(\overline{A}) \neq 0$) ?

- [x] $P_A(B) + P_A(\overline{B}) = 1$
- [ ] $P_A(B) + P_{\overline{A}}(B) = 1$
- [ ] $P_A(B) + P_B(A) = 1$
- [ ] $P(A) + P_A(B) = 1$

> Les deux branches qui partent d'un même nœud forment une partition : leurs probabilités ont pour somme $1$. $P_A(B)$ et $P_{\overline{A}}(B)$ sont sur deux nœuds différents.

## arbre · single
Dans un arbre pondéré, que vaut la probabilité d'un chemin (suite de branches) ?

- [x] Le produit des probabilités portées par ses branches
- [ ] La somme des probabilités portées par ses branches
- [ ] La plus petite des probabilités de ses branches
- [ ] La probabilité de sa dernière branche

> Chaque branche est une probabilité conditionnelle : $P(A) \times P_A(B) = P(A \cap B)$. On **multiplie** le long d'un chemin et on **additionne** entre chemins.

## independance · single
Quand dit-on que $A$ et $B$ sont indépendants ?

- [x] Quand $P(A \cap B) = P(A) \times P(B)$
- [ ] Quand $P(A \cap B) = 0$
- [ ] Quand $P(A \cup B) = P(A) + P(B)$
- [ ] Quand $P(A) = P(B)$

> De façon équivalente $P_A(B) = P(B)$ : savoir $A$ ne change pas la probabilité de $B$. $P(A \cap B) = 0$ définit des événements **incompatibles**.

## incompatibles · single
Deux événements incompatibles $A$ et $B$ de probabilités non nulles sont-ils indépendants ?

- [x] Non : $P(A \cap B) = 0 \neq P(A) \times P(B)$
- [ ] Oui, car ils n'ont aucun point commun
- [ ] Oui, car $P(A \cup B) = P(A) + P(B)$
- [ ] Oui si $P(A) = P(B)$

> Si $A$ est réalisé, $B$ ne peut pas l'être : savoir $A$ donne beaucoup d'information sur $B$ ($P_A(B) = 0$). Incompatibles et indépendants sont deux notions différentes.

## bayes · single
Quelle formule exprime $P_B(A)$ à partir de $P_A(B)$ (formule de Bayes) ?

- [x] $P_B(A) = \dfrac{P(A) \times P_A(B)}{P(B)}$
- [ ] $P_B(A) = \dfrac{P(B) \times P_A(B)}{P(A)}$
- [ ] $P_B(A) = P_A(B)$
- [ ] $P_B(A) = \dfrac{P_A(B)}{P(B)}$

> $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$ avec $P(A \cap B) = P(A)\,P_A(B)$, et $P(B)$ se calcule par les probabilités totales.

## union · single
Que vaut $P(A \cup B)$ ?

- [x] $P(A) + P(B) - P(A \cap B)$
- [ ] $P(A) + P(B)$
- [ ] $P(A) \times P(B)$
- [ ] $P(A) + P(B) + P(A \cap B)$

> On retire une fois l'intersection, comptée deux fois. Sans le terme $P(A \cap B)$, on obtient $P(A \cup B)$ seulement pour des événements incompatibles.

## complementaire · single
Que vaut $P(\overline{A})$ ?

- [x] $1 - P(A)$
- [ ] $-P(A)$
- [ ] $\dfrac{1}{P(A)}$
- [ ] $P(A) - 1$

> $A$ et $\overline{A}$ forment une partition de l'univers : $P(A) + P(\overline{A}) = 1$. Une probabilité n'est jamais négative, ce qui exclut $-P(A)$ et $P(A) - 1$.

## vrai-faux · multiple
Quelles égalités sont vraies (avec les dénominateurs non nuls) ?

- [x] $P_A(B) = \dfrac{P(A \cap B)}{P(A)}$
- [x] $P(A \cap B) = P(A)\,P_A(B)$
- [x] $P(B) = P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)$
- [ ] $P_A(B) = P_B(A)$
- [ ] $P(A \cup B) = P(A) + P(B)$

> En général $P_A(B) \neq P_B(A)$ : « la probabilité d'être malade sachant le test positif » n'est pas « la probabilité d'un test positif sachant malade ». Et la dernière ne vaut que si $A$ et $B$ sont incompatibles.
