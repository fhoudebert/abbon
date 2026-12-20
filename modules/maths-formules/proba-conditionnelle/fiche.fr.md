## Probabilité conditionnelle

Pour $P(A) \neq 0$ :

$$P_A(B) = \frac{P(A \cap B)}{P(A)} \qquad\text{donc}\qquad P(A \cap B) = P(A) \times P_A(B)$$

On a aussi $P(A \cap B) = P(B) \times P_B(A)$.

## Probabilités totales

$$P(B) = P(A)\,P_A(B) + P(\overline{A})\,P_{\overline{A}}(B)$$

## Formule de Bayes

$$P_B(A) = \frac{P(A) \times P_A(B)}{P(B)}$$

## Indépendance

$A$ et $B$ sont indépendants si et seulement si $P(A \cap B) = P(A) \times P(B)$, soit $P_A(B) = P(B)$.

## Autres formules

$P(\overline{A}) = 1 - P(A)$ ; $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

## Arbre pondéré

![Arbre pondéré : P de A vaut 0,3 ; sachant A, B vaut 0,6 ; sachant non A, B vaut 0,2](figures/arbre.svg)

- La somme des probabilités des branches issues d'un même nœud vaut $1$.
- On **multiplie** le long d'un chemin, on **additionne** entre chemins.
- Sur cet arbre : $P(A \cap B) = 0{,}3 \times 0{,}6 = 0{,}18$ ; $P(B) = 0{,}18 + 0{,}7 \times 0{,}2 = 0{,}32$ ; $P_B(A) = \dfrac{0{,}18}{0{,}32} = 0{,}5625$.

## Pièges

- $P_A(B) \neq P_B(A)$ en général : on divise par la probabilité de ce qui est **connu**.
- Incompatibles $\neq$ indépendants.
- $P_A(B) + P_{\overline{A}}(B)$ n'est pas égal à $1$ ; c'est $P_A(B) + P_A(\overline{B})$ qui l'est.
