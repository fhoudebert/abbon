## Formule du binôme de Newton

Pour tout $n \in \mathbb{N}$ :

$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k}\,a^{n-k}\,b^{k}$$

Il y a $n + 1$ termes. Le terme de rang $k + 1$ est $\dbinom{n}{k}\,a^{n-k}\,b^{k}$. Pour $(a - b)^n$, on remplace $b$ par $-b$ : les signes alternent.

## Coefficients binomiaux

$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$

| Propriété | Formule |
| --- | --- |
| Valeurs | $\dbinom{n}{0} = 1$, $\dbinom{n}{1} = n$, $\dbinom{n}{2} = \dfrac{n(n-1)}{2}$, $\dbinom{n}{n} = 1$ |
| Symétrie | $\dbinom{n}{k} = \dbinom{n}{n-k}$ |
| Pascal | $\dbinom{n}{k} + \dbinom{n}{k+1} = \dbinom{n+1}{k+1}$ |
| Somme | $\displaystyle\sum_{k=0}^{n}\binom{n}{k} = 2^n$ |
| Somme alternée ($n \geq 1$) | $\displaystyle\sum_{k=0}^{n}(-1)^k\binom{n}{k} = 0$ |

## Triangle de Pascal

| $n$ | Coefficients |
| --- | --- |
| 2 | $1\ 2\ 1$ |
| 3 | $1\ 3\ 3\ 1$ |
| 4 | $1\ 4\ 6\ 4\ 1$ |
| 5 | $1\ 5\ 10\ 10\ 5\ 1$ |

## Pièges

- $(a + b)^n \neq a^n + b^n$ dès que $n \geq 2$.
- Penser à mettre au carré, au cube… les coefficients de $a$ et de $b$ : $(2x + 1)^4$ contient $(2x)^4 = 16x^4$.
- Le signe de $(-b)^k$ dépend de la parité de $k$.
- $\dbinom{n}{k}$ compte des parties (sans ordre) ; les arrangements comptent des listes ordonnées.
