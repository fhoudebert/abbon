## Variable aléatoire discrète

$X$ prend les valeurs $x_1, \dots, x_n$ avec les probabilités $p_1, \dots, p_n$ (de somme $1$).

| Grandeur | Formule |
| --- | --- |
| Espérance | $E(X) = \displaystyle\sum_{i=1}^{n} p_i x_i$ |
| Variance | $V(X) = \displaystyle\sum_{i=1}^{n} p_i\,(x_i - E(X))^2 = E(X^2) - \big(E(X)\big)^2$ |
| Écart-type | $\sigma(X) = \sqrt{V(X)}$ |

**Linéarité :** $E(aX + b) = a\,E(X) + b$ ; $V(aX + b) = a^2\,V(X)$ ; $E(X + Y) = E(X) + E(Y)$ ; $V(X + Y) = V(X) + V(Y)$ si $X$ et $Y$ sont indépendantes.

## Schéma de Bernoulli et loi binomiale

![Arbre de Bernoulli à trois épreuves : à chaque étape un succès S ou un échec E, avec le nombre de succès k à droite](figures/arbre-bernoulli.svg)

$n$ épreuves identiques, indépendantes, à deux issues (succès de probabilité $p$). Le nombre de succès $X$ suit la loi binomiale $\mathcal{B}(n\,;p)$ :

$$P(X = k) = \binom{n}{k}\,p^k\,(1 - p)^{n-k} \qquad 0 \leq k \leq n$$

| Grandeur | Formule |
| --- | --- |
| Espérance | $E(X) = np$ |
| Variance | $V(X) = np(1 - p)$ |
| Écart-type | $\sigma(X) = \sqrt{np(1 - p)}$ |
| Aucun succès | $P(X = 0) = (1 - p)^n$ |
| Au moins un succès | $P(X \geq 1) = 1 - (1 - p)^n$ |

La loi de Bernoulli est le cas $n = 1$ : $E(X) = p$, $V(X) = p(1 - p)$.

## Inégalité de Bienaymé-Tchebychev

Pour tout $\delta > 0$ :

$$P\big(|X - E(X)| \geq \delta\big) \leq \frac{V(X)}{\delta^2}$$

## Pièges

- Un tirage **sans remise** n'est pas binomial (épreuves dépendantes).
- $V(aX + b) = a^2 V(X)$ : le $b$ disparaît, le $a$ est au carré.
- $P(X = k)$ contient le coefficient $\dbinom{n}{k}$ : sans lui, on a la probabilité d'un seul chemin.
- Pour « au moins un », passer par le contraire : $1 - P(X = 0)$.
