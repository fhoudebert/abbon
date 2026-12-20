## Trinôme du second degré $ax^2 + bx + c$ ($a \neq 0$)

Discriminant : $\Delta = b^2 - 4ac$.

![Trois paraboles : deux points d'intersection avec l'axe des abscisses, un seul point de tangence, aucun point commun](figures/delta.svg)

| Cas | Racines réelles | Factorisation |
| --- | --- | --- |
| $\Delta > 0$ | $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ | $a(x - x_1)(x - x_2)$ |
| $\Delta = 0$ | $x_0 = -\dfrac{b}{2a}$ | $a(x - x_0)^2$ |
| $\Delta < 0$ | aucune | aucune dans $\mathbb{R}$ |

Dans $\mathbb{C}$, si $\Delta < 0$ : $z_{1,2} = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ (conjuguées).

## Somme et produit des racines

$$x_1 + x_2 = -\frac{b}{a} \qquad\qquad x_1 x_2 = \frac{c}{a}$$

## Signe et forme canonique

- Le trinôme est du signe de $a$ à l'extérieur des racines, du signe contraire entre elles.
- Forme canonique : $a\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{\Delta}{4a}$ ; sommet $\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)$.

## Racine d'un polynôme

$P(\alpha) = 0 \iff P(x) = (x - \alpha)\,Q(x)$. Avec une racine évidente, on factorise puis on résout le second degré.

Exemple : $x^3 - 6x^2 + 11x - 6 = (x - 1)(x - 2)(x - 3)$.

## Pièges

- $b^2$ est positif même si $b < 0$.
- Au dénominateur, c'est $2a$ et non $a$.
- Ne pas oublier le facteur $a$ dans la factorisation.
- La somme est $-\dfrac{b}{a}$ (avec le signe moins), le produit $\dfrac{c}{a}$.
