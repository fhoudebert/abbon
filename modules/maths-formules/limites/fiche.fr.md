## Les deux limites à connaître

$$\lim_{x \to 0}\frac{1 - \cos x}{x^2} = \frac{1}{2} \qquad\qquad \lim_{x \to 0}\frac{e^x - 1 - x}{x^2} = \frac{1}{2}$$

Ce sont des formes indéterminées « $\dfrac{0}{0}$ » : numérateur et dénominateur s'annulent en $0$.

## Les approximations qui les expliquent

Au voisinage de $0$ :

| Fonction | Approximation |
| --- | --- |
| $\cos x$ | $1 - \dfrac{x^2}{2}$ |
| $e^x$ | $1 + x + \dfrac{x^2}{2}$ |

d'où $1 - \cos x \approx \dfrac{x^2}{2}$ et $e^x - 1 - x \approx \dfrac{x^2}{2}$.

## Variantes utiles

- $\dfrac{1 - \cos(kx)}{x^2} \to \dfrac{k^2}{2}$ ; $\dfrac{e^{kx} - 1 - kx}{x^2} \to \dfrac{k^2}{2}$.
- $\dfrac{\cos x - 1}{x^2} \to -\dfrac{1}{2}$ ; $\dfrac{x^2}{1 - \cos x} \to 2$.
- $\dfrac{1 - \cos x}{x} \to 0$ ; $\dfrac{e^x - 1 - x}{x} \to 0$.
- Voisines : $\dfrac{\sin x}{x} \to 1$, $\dfrac{e^x - 1}{x} \to 1$, $\dfrac{\ln(1+x)}{x} \to 1$ (nombres dérivés en $0$).

## Démonstration de la limite du cosinus

$1 - \cos x = 2\sin^2\dfrac{x}{2}$, donc

$$\frac{1 - \cos x}{x^2} = \frac{1}{2}\left(\frac{\sin\frac{x}{2}}{\frac{x}{2}}\right)^2 \longrightarrow \frac{1}{2}.$$

## Attention

Ces valeurs ne sont valables **qu'en $0$**. En $+\infty$ : $\dfrac{1 - \cos x}{x^2} \to 0$ (gendarmes) et $\dfrac{e^x - 1 - x}{x^2} \to +\infty$ (croissances comparées).
