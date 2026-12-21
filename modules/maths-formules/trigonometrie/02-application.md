---
id: trigonometrie-02
title: { fr: "Trigonométrie : appliquer les formules" }
description: { fr: "Conversions, valeurs de cosinus et de sinus, équations trigonométriques, duplication" }
level: approfondissement
tags: [maths, bac, formules, trigonométrie]
---

## degres-radians · single
Quelle est la mesure en radians de $135^\circ$ ?

- [x] $\dfrac{3\pi}{4}$
- [ ] $\dfrac{2\pi}{3}$
- [ ] $\dfrac{5\pi}{6}$
- [ ] $\dfrac{3\pi}{2}$

> $135 \times \dfrac{\pi}{180} = \dfrac{3\pi}{4}$ ($135 = 3 \times 45$ et $45^\circ = \dfrac{\pi}{4}$).

## radians-degres · numeric
Quelle est la mesure en degrés de $\dfrac{5\pi}{6}$ ?

= 150

> $\dfrac{5\pi}{6} \times \dfrac{180}{\pi} = 5 \times 30 = 150$.

## cos-deux-tiers · numeric
Calculez $\cos\dfrac{2\pi}{3}$.

= -0,5

> $\dfrac{2\pi}{3} = \pi - \dfrac{\pi}{3}$ : $\cos(\pi - x) = -\cos x$ donne $-\cos\dfrac{\pi}{3} = -\dfrac{1}{2}$.

## sin-cinq-sixiemes · numeric
Calculez $\sin\dfrac{5\pi}{6}$.

= 0,5

> $\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}$ : $\sin(\pi - x) = \sin x$ donne $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$.

## sin-sept-sixiemes · numeric
Calculez $\sin\dfrac{7\pi}{6}$.

= -0,5

> $\dfrac{7\pi}{6} = \dfrac{\pi}{6} + \pi$ : $\sin(x + \pi) = -\sin x$ donne $-\dfrac{1}{2}$.

## cos-moins · numeric
Calculez $\cos\left(-\dfrac{\pi}{3}\right)$.

= 0,5

> Le cosinus est pair : $\cos\left(-\dfrac{\pi}{3}\right) = \cos\dfrac{\pi}{3} = \dfrac{1}{2}$.

## cos-trois-quarts · single
Que vaut $\cos\dfrac{3\pi}{4}$ ?

- [x] $-\dfrac{\sqrt{2}}{2}$
- [ ] $\dfrac{\sqrt{2}}{2}$
- [ ] $-\dfrac{1}{2}$
- [ ] $-\dfrac{\sqrt{3}}{2}$

> $\dfrac{3\pi}{4} = \pi - \dfrac{\pi}{4}$ : $\cos(\pi - x) = -\cos x$ donne $-\cos\dfrac{\pi}{4} = -\dfrac{\sqrt{2}}{2}$. L'angle est dans le deuxième quadrant : le cosinus y est négatif.

## sin-moins · single
Que vaut $\sin\left(-\dfrac{\pi}{4}\right)$ ?

- [x] $-\dfrac{\sqrt{2}}{2}$
- [ ] $\dfrac{\sqrt{2}}{2}$
- [ ] $-\dfrac{1}{2}$
- [ ] $0$

> Le sinus est impair : $\sin\left(-\dfrac{\pi}{4}\right) = -\sin\dfrac{\pi}{4} = -\dfrac{\sqrt{2}}{2}$.

## pythagore-trigo · numeric
$x \in \left[0\,;\dfrac{\pi}{2}\right]$ et $\sin x = \dfrac{3}{5}$. Calculez $\cos x$.

= 0,8

> $\cos^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, donc $\cos x = \pm\dfrac{4}{5}$. Sur $\left[0\,;\dfrac{\pi}{2}\right]$, le cosinus est positif : $\cos x = \dfrac{4}{5} = 0{,}8$.

## carre-sinus · numeric
Sachant que $\cos x = 0{,}8$, calculez $\sin^2 x$.

= 0,36

> $\sin^2 x = 1 - \cos^2 x = 1 - 0{,}64 = 0{,}36$.

## duplication-appli · numeric
Sachant que $\cos x = \dfrac{1}{3}$, calculez $\cos 2x$. Donnez une valeur approchée à $0{,}001$ près.

= -0,778 ± 0,001

> $\cos 2x = 2\cos^2 x - 1 = \dfrac{2}{9} - 1 = -\dfrac{7}{9} \approx -0{,}778$.

## equation-cos · single
Résolvez $\cos x = \dfrac{1}{2}$ sur $[0\,;2\pi[$.

- [x] $S = \left\{\dfrac{\pi}{3}\,;\dfrac{5\pi}{3}\right\}$
- [ ] $S = \left\{\dfrac{\pi}{6}\,;\dfrac{11\pi}{6}\right\}$
- [ ] $S = \left\{\dfrac{\pi}{3}\,;\dfrac{2\pi}{3}\right\}$
- [ ] $S = \left\{\dfrac{\pi}{3}\right\}$

> $\cos x = \cos a \iff x = a + 2k\pi$ ou $x = -a + 2k\pi$. Avec $a = \dfrac{\pi}{3}$ : $x = \dfrac{\pi}{3}$ ou $-\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$ sur $[0\,;2\pi[$. Les deux solutions sont symétriques par rapport à l'axe des abscisses.

## equation-sin · single
Résolvez $\sin x = \dfrac{1}{2}$ sur $[0\,;2\pi[$.

- [x] $S = \left\{\dfrac{\pi}{6}\,;\dfrac{5\pi}{6}\right\}$
- [ ] $S = \left\{\dfrac{\pi}{6}\,;\dfrac{7\pi}{6}\right\}$
- [ ] $S = \left\{\dfrac{\pi}{3}\,;\dfrac{2\pi}{3}\right\}$
- [ ] $S = \left\{\dfrac{\pi}{6}\right\}$

> $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$. Avec $a = \dfrac{\pi}{6}$ : $x = \dfrac{\pi}{6}$ ou $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$. Les deux solutions sont symétriques par rapport à l'axe des ordonnées.

## equation-cos-negatif · single
Résolvez $\cos x = -\dfrac{\sqrt{2}}{2}$ sur $]-\pi\,;\pi]$.

- [x] $S = \left\{-\dfrac{3\pi}{4}\,;\dfrac{3\pi}{4}\right\}$
- [ ] $S = \left\{-\dfrac{\pi}{4}\,;\dfrac{\pi}{4}\right\}$
- [ ] $S = \left\{\dfrac{3\pi}{4}\,;\dfrac{5\pi}{4}\right\}$
- [ ] $S = \left\{\dfrac{3\pi}{4}\right\}$

> $-\dfrac{\sqrt{2}}{2} = \cos\dfrac{3\pi}{4}$, donc $x = \pm\dfrac{3\pi}{4} + 2k\pi$ ; dans $]-\pi\,;\pi]$ on garde $-\dfrac{3\pi}{4}$ et $\dfrac{3\pi}{4}$ ($\dfrac{5\pi}{4}$ est hors de l'intervalle).
