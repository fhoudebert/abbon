## Dérivées de fonctions composées

Dans tout le tableau, $u$ et $v$ sont dérivables sur l'intervalle étudié.

| Fonction | Dérivée | Condition |
| --- | --- | --- |
| $\dfrac{1}{u}$ | $-\dfrac{u'}{u^2}$ | $u \neq 0$ |
| $\dfrac{u}{v}$ | $\dfrac{u'v - uv'}{v^2}$ | $v \neq 0$ |
| $\sqrt{u}$ | $\dfrac{u'}{2\sqrt{u}}$ | $u > 0$ |
| $\ln u$ | $\dfrac{u'}{u}$ | $u > 0$ |
| $e^{u}$ | $u'\,e^{u}$ | |
| $u^n$ | $n\,u'\,u^{n-1}$ | |
| $\sin u$ | $u'\cos u$ | |
| $\cos u$ | $-u'\sin u$ | |

## Pour s'y retrouver

- Toutes ces formules sont des **cas particuliers de $(g \circ u)' = u' \times (g' \circ u)$** : on dérive « l'extérieur » en laissant $u$ à l'intérieur, puis on **multiplie par $u'$**. Le facteur $u'$ est l'oubli le plus fréquent.
- Avec $u(x) = x$, $u' = 1$ : on retrouve $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$, $(\sqrt{x})' = \dfrac{1}{2\sqrt{x}}$, $(\ln x)' = \dfrac{1}{x}$.
- $\dfrac{1}{u}$ se déduit du quotient ($u = 1$) **et** de la puissance ($n = -1$) ; $\sqrt{u}$ de la puissance avec $n = \dfrac{1}{2}$.
- Seule la dérivée du **cosinus** porte un signe moins.
- Au numérateur du quotient, **le haut dérivé d'abord** : $u'v - uv'$.

## Exemples résolus

- $\left(\dfrac{1}{x^2+1}\right)' = -\dfrac{2x}{(x^2+1)^2}$
- $\left(\sqrt{2x+1}\right)' = \dfrac{1}{\sqrt{2x+1}}$
- $\left(\ln(x^2+1)\right)' = \dfrac{2x}{x^2+1}$
- $\left(e^{-x^2}\right)' = -2x\,e^{-x^2}$
- $\left((2x+1)^5\right)' = 10(2x+1)^4$
- $\left(\cos(x^2)\right)' = -2x\sin(x^2)$
