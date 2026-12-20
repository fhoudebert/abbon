## Somme de termes d'une suite arithmétique

$$u_1 + u_2 + \dots + u_n = \frac{n}{2}\,(u_1 + u_n)$$

En général : **(nombre de termes) $\times$ (premier + dernier) $\div\, 2$**. Le nombre de termes de $u_p$ à $u_n$ est $n - p + 1$ (de $u_0$ à $u_n$ : $n + 1$).

Cas particulier : $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.

## Somme de termes d'une suite géométrique

Pour $q \neq 1$ :

$$u_1 + u_2 + \dots + u_n = u_1\,\frac{1 - q^{n}}{1 - q}$$

En général : **(premier terme) $\times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$**. Cas particulier :

$$1 + q + q^2 + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}$$

Pour $q = 1$, la somme de $n$ termes vaut $n\,u_1$.

Si $|q| < 1$, $1 + q + \dots + q^n \to \dfrac{1}{1 - q}$ quand $n \to +\infty$.

## Pièges

- Le facteur $\dfrac{1}{2}$ dans la somme arithmétique.
- Compter les termes : $n - p + 1$, pas $n - p$.
- L'exposant de $q$ est le **nombre de termes**.
- Diviser par $1 - q$ quand $q = 1$ est impossible : traiter ce cas à part.
