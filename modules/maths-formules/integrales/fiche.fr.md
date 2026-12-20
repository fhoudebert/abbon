## Primitives usuelles

| Fonction $f(x)$ | Primitives $F(x)$ | Condition |
| --- | --- | --- |
| $x^n$ | $\dfrac{x^{n+1}}{n+1} + C$ | $n \neq -1$ |
| $e^x$ | $e^x + C$ | |
| $\dfrac{1}{x}$ | $\ln\lvert x\rvert + C$ | $x \neq 0$ |

$C$ est une constante réelle quelconque : deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.

## À retenir

- **Pour vérifier une primitive, on dérive.**
- $x^n$ : on **ajoute 1** à l'exposant et on **divise par le nouvel exposant**. Valable aussi pour $n$ négatif ($n \neq -1$) : $\displaystyle\int \dfrac{1}{x^2}\,dx = -\dfrac{1}{x} + C$.
- $n = -1$ est exclu parce que $n + 1 = 0$ : c'est le cas de $\dfrac{1}{x}$, dont la primitive est le logarithme.
- Sur $]0\,;+\infty[$, $\ln|x| = \ln x$ ; la valeur absolue permet de couvrir aussi $]-\infty\,;0[$ (séparément).
- Une constante multiplicative se conserve, une somme s'intègre terme à terme.

## Intégrale définie

$$\int_a^b f(x)\,dx = \big[F(x)\big]_a^b = F(b) - F(a)$$

La constante $C$ n'apparaît plus.

Exemples : $\displaystyle\int_0^1 e^x\,dx = e - 1$ ; $\displaystyle\int_1^e \dfrac{1}{x}\,dx = 1$ ; $\displaystyle\int_{-2}^{-1} \dfrac{1}{x}\,dx = -\ln 2$.

## Pour aller plus loin (formes composées)

| Forme | Primitive |
| --- | --- |
| $u'\,e^{u}$ | $e^{u}$ |
| $\dfrac{u'}{u}$ | $\ln\lvert u\rvert$ |
| $u'\,u^{n}$, $n \neq -1$ | $\dfrac{u^{n+1}}{n+1}$ |

Ce sont les formules de dérivation lues à l'envers.
