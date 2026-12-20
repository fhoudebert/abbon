---
id: proba-conditionnelle-02
title: { fr: "Probabilités conditionnelles : appliquer les formules" }
description: { fr: "Lire un arbre pondéré, probabilités totales, formule de Bayes, indépendance" }
level: approfondissement
tags: [maths, bac, formules, probabilités]
---

## complementaire · numeric
![Arbre pondéré : P de A vaut 0,3 ; sachant A, B vaut 0,6 ; sachant non A, B vaut 0,2](figures/arbre.svg)

Dans cet arbre, $P(A) = 0{,}3$, $P_A(B) = 0{,}6$ et $P_{\overline{A}}(B) = 0{,}2$. Que vaut $P(\overline{A})$ ?

= 0,7

> $1 - 0{,}3 = 0{,}7$, qui est bien le poids de la branche du bas.

## intersection · numeric
Dans le même arbre, calculez $P(A \cap B)$.

= 0,18

> Produit le long du chemin $A \to B$ : $0{,}3 \times 0{,}6 = 0{,}18$.

## intersection-bas · numeric
Dans le même arbre, calculez $P(\overline{A} \cap B)$.

= 0,14

> $0{,}7 \times 0{,}2 = 0{,}14$.

## totales · numeric
Dans le même arbre, calculez $P(B)$.

= 0,32

> Probabilités totales : $P(B) = 0{,}18 + 0{,}14 = 0{,}32$ (somme des deux chemins qui mènent à $B$).

## bayes · numeric
Dans le même arbre, calculez $P_B(A)$.

= 0,5625

> $P_B(A) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{0{,}18}{0{,}32} = 0{,}5625$. Ce n'est pas $P_A(B) = 0{,}6$ : les deux probabilités conditionnelles diffèrent.

## chemin-non-b · numeric
Dans le même arbre, calculez $P(A \cap \overline{B})$.

= 0,12

> $P_A(\overline{B}) = 1 - 0{,}6 = 0{,}4$, donc $0{,}3 \times 0{,}4 = 0{,}12$. Vérification : $0{,}18 + 0{,}12 = 0{,}3 = P(A)$.

## union · numeric
Dans le même arbre, calculez $P(A \cup B)$.

= 0,44

> $P(A) + P(B) - P(A \cap B) = 0{,}3 + 0{,}32 - 0{,}18 = 0{,}44$.

## independants · single
Dans le même arbre, les événements $A$ et $B$ sont-ils indépendants ?

- [x] Non, car $P(A) \times P(B) = 0{,}096 \neq 0{,}18 = P(A \cap B)$
- [ ] Oui, car $P_A(B) = 0{,}6$
- [ ] Oui, car $P(A) + P(\overline{A}) = 1$
- [ ] Non, car $P(A) \neq P(B)$

> Indépendance : $P(A \cap B) = P(A)\,P(B)$. Ici $0{,}3 \times 0{,}32 = 0{,}096$. Autre test : $P_A(B) = 0{,}6 \neq P(B) = 0{,}32$.

## definition-calcul · numeric
$P(A) = 0{,}5$ et $P(A \cap B) = 0{,}2$. Calculez $P_A(B)$.

= 0,4

> $P_A(B) = \dfrac{0{,}2}{0{,}5} = 0{,}4$.

## definition-calcul-bis · numeric
$P(B) = 0{,}4$ et $P(A \cap B) = 0{,}12$. Calculez $P_B(A)$.

= 0,3

> On divise par la probabilité de l'événement **connu**, $B$ : $\dfrac{0{,}12}{0{,}4} = 0{,}3$.

## independants-calcul · numeric
$A$ et $B$ sont indépendants, $P(A) = 0{,}4$ et $P(B) = 0{,}5$. Calculez $P(A \cap B)$.

= 0,2

> $0{,}4 \times 0{,}5 = 0{,}2$ (et $P_A(B) = P(B) = 0{,}5$).

## test · numeric
Une maladie touche $1\,\%$ de la population. Un test est positif pour $95\,\%$ des malades et pour $5\,\%$ des personnes saines. Quelle est la probabilité d'être malade sachant que le test est positif ? Donnez une valeur approchée à $0{,}001$ près.

= 0,161 ± 0,001

> $P(M \cap T) = 0{,}01 \times 0{,}95 = 0{,}0095$ et $P(T) = 0{,}0095 + 0{,}99 \times 0{,}05 = 0{,}059$. Donc $P_T(M) = \dfrac{0{,}0095}{0{,}059} \approx 0{,}161$ : malgré un test fiable, un test positif ne signale une maladie que dans $16\,\%$ des cas, car la maladie est rare.
