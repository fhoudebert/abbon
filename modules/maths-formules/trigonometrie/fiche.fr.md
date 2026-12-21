## Cercle trigonométrique

![Cercle trigonométrique avec les angles remarquables en radians, de 0 à 11π/6](figures/cercle.svg)

Le point $M$ du cercle de rayon $1$ associé à l'angle $x$ a pour coordonnées $(\cos x\,;\sin x)$. D'où $\cos^2 x + \sin^2 x = 1$.

![Cercle trigonométrique avec un point M, ses projections cos x sur l'axe horizontal et sin x sur l'axe vertical](figures/cos-sin.svg)

Conversion : $180^\circ = \pi$ rad, donc $x^\circ = x \times \dfrac{\pi}{180}$ rad.

## Valeurs remarquables

| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- | --- |
| degrés | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $180^\circ$ |
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |

Mnémotechnique : $\sin x$ vaut $\dfrac{\sqrt{0}}{2}, \dfrac{\sqrt{1}}{2}, \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{3}}{2}, \dfrac{\sqrt{4}}{2}$ pour $x = 0, \dfrac{\pi}{6}, \dfrac{\pi}{4}, \dfrac{\pi}{3}, \dfrac{\pi}{2}$ ; $\cos x$ lit la ligne à l'envers.

## Relations entre angles

| Angle | $\cos$ | $\sin$ |
| --- | --- | --- |
| $-x$ | $\cos x$ | $-\sin x$ |
| $\pi - x$ | $-\cos x$ | $\sin x$ |
| $\pi + x$ | $-\cos x$ | $-\sin x$ |
| $\dfrac{\pi}{2} - x$ | $\sin x$ | $\cos x$ |
| $x + 2\pi$ | $\cos x$ | $\sin x$ |

## Formules d'addition et de duplication

$$\cos(a + b) = \cos a\cos b - \sin a\sin b \qquad \sin(a + b) = \sin a\cos b + \cos a\sin b$$

$$\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a \qquad \sin 2a = 2\sin a\cos a$$

## Équations

- $\cos x = \cos a \iff x = a + 2k\pi$ ou $x = -a + 2k\pi$.
- $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$.

## Pièges

- $\cos(a + b) \neq \cos a + \cos b$.
- $\cos^2 x - \sin^2 x = \cos 2x$, et non $1$.
- Après avoir trouvé $\cos x$ par $\cos^2 x = 1 - \sin^2 x$, choisir le signe selon l'intervalle.
