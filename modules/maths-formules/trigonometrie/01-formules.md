---
id: trigonometrie-01
title: { fr: "Trigonométrie : reconnaître la formule" }
description: { fr: "Cercle trigonométrique, valeurs remarquables, relations entre angles, formules d'addition et de duplication" }
level: bases
tags: [maths, bac, formules, trigonométrie]
---

## identite · single
![Cercle trigonométrique avec un point M, ses projections cos x sur l'axe horizontal et sin x sur l'axe vertical](figures/cos-sin.svg)

Quelle relation lie $\cos x$ et $\sin x$, pour tout réel $x$ ?

- [x] $\cos^2 x + \sin^2 x = 1$
- [ ] $\cos x + \sin x = 1$
- [ ] $\cos^2 x - \sin^2 x = 1$
- [ ] $\cos x \times \sin x = 1$

> Le point $M(\cos x\,;\sin x)$ est sur le cercle de rayon $1$ : c'est le théorème de Pythagore, $OM^2 = \cos^2 x + \sin^2 x = 1$. On en déduit $-1 \leq \cos x \leq 1$ et $-1 \leq \sin x \leq 1$.

## conversion · single
Comment convertit-on $x$ degrés en radians ?

- [x] $x \times \dfrac{\pi}{180}$
- [ ] $x \times \dfrac{180}{\pi}$
- [ ] $\dfrac{x}{\pi}$
- [ ] $x \times \pi$

> $180^\circ = \pi$ rad. Ainsi $90^\circ = \dfrac{\pi}{2}$, $60^\circ = \dfrac{\pi}{3}$, $45^\circ = \dfrac{\pi}{4}$, $30^\circ = \dfrac{\pi}{6}$. Dans l'autre sens, on multiplie par $\dfrac{180}{\pi}$.

## pi-sur-6 · single
![Cercle trigonométrique avec les angles remarquables en radians, de 0 à 11π/6](figures/cercle.svg)

Quelles sont les valeurs de $\cos\dfrac{\pi}{6}$ et de $\sin\dfrac{\pi}{6}$ ?

- [x] $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$
- [ ] $\cos\dfrac{\pi}{6} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$
- [ ] $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{2}}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{\sqrt{2}}{2}$
- [ ] $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{3}$ et $\sin\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$

> Pour $30^\circ$ (petit angle), le cosinus est proche de $1$ et le sinus est petit : $\dfrac{\sqrt{3}}{2} \approx 0{,}87$ et $\dfrac{1}{2}$. Vérification : $\dfrac{3}{4} + \dfrac{1}{4} = 1$.

## pi-sur-4 · single
Quelles sont les valeurs de $\cos\dfrac{\pi}{4}$ et de $\sin\dfrac{\pi}{4}$ ?

- [x] Toutes deux égales à $\dfrac{\sqrt{2}}{2}$
- [ ] Toutes deux égales à $\dfrac{1}{2}$
- [ ] $\cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$ et $\sin\dfrac{\pi}{4} = 1$
- [ ] Toutes deux égales à $\dfrac{\sqrt{3}}{2}$

> À $45^\circ$, le point est sur la bissectrice : abscisse et ordonnée sont égales, et $2c^2 = 1$ donne $c = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.

## pi-sur-3 · single
Quelles sont les valeurs de $\cos\dfrac{\pi}{3}$ et de $\sin\dfrac{\pi}{3}$ ?

- [x] $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$
- [ ] $\cos\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{1}{2}$
- [ ] $\cos\dfrac{\pi}{3} = \dfrac{\sqrt{2}}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{2}}{2}$
- [ ] $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{1}{2}$

> $\dfrac{\pi}{3}$ et $\dfrac{\pi}{6}$ sont complémentaires ($\dfrac{\pi}{3} + \dfrac{\pi}{6} = \dfrac{\pi}{2}$) : les valeurs de $\cos$ et $\sin$ sont échangées. Moyen mnémotechnique : $\cos$ de $0, \dfrac{\pi}{6}, \dfrac{\pi}{4}, \dfrac{\pi}{3}, \dfrac{\pi}{2}$ vaut $\dfrac{\sqrt{4}}{2}, \dfrac{\sqrt{3}}{2}, \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{1}}{2}, \dfrac{\sqrt{0}}{2}$.

## pi-sur-2 · single
Quelles sont les valeurs de $\cos\dfrac{\pi}{2}$ et de $\sin\dfrac{\pi}{2}$ ?

- [x] $\cos\dfrac{\pi}{2} = 0$ et $\sin\dfrac{\pi}{2} = 1$
- [ ] $\cos\dfrac{\pi}{2} = 1$ et $\sin\dfrac{\pi}{2} = 0$
- [ ] $\cos\dfrac{\pi}{2} = 0$ et $\sin\dfrac{\pi}{2} = -1$
- [ ] $\cos\dfrac{\pi}{2} = -1$ et $\sin\dfrac{\pi}{2} = 0$

> Le point d'angle $\dfrac{\pi}{2}$ est tout en haut, de coordonnées $(0\,;1)$. Inversement $\cos 0 = 1$, $\sin 0 = 0$, $\cos\pi = -1$, $\sin\pi = 0$.

## parite · single
Que valent $\cos(-x)$ et $\sin(-x)$ ?

- [x] $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$
- [ ] $\cos(-x) = -\cos x$ et $\sin(-x) = \sin x$
- [ ] $\cos(-x) = \cos x$ et $\sin(-x) = \sin x$
- [ ] $\cos(-x) = -\cos x$ et $\sin(-x) = -\sin x$

> Un angle opposé donne un point **symétrique par rapport à l'axe des abscisses** : même abscisse (cosinus pair), ordonnée opposée (sinus impair).

## pi-moins-x · single
Que valent $\cos(\pi - x)$ et $\sin(\pi - x)$ ?

- [x] $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$
- [ ] $\cos(\pi - x) = \cos x$ et $\sin(\pi - x) = -\sin x$
- [ ] $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = -\sin x$
- [ ] $\cos(\pi - x) = \sin x$ et $\sin(\pi - x) = \cos x$

> $\pi - x$ donne le point **symétrique par rapport à l'axe des ordonnées** : abscisse opposée, même ordonnée. Exemple : $\cos\dfrac{5\pi}{6} = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$.

## pi-plus-x · single
Que valent $\cos(x + \pi)$ et $\sin(x + \pi)$ ?

- [x] $\cos(x + \pi) = -\cos x$ et $\sin(x + \pi) = -\sin x$
- [ ] $\cos(x + \pi) = \cos x$ et $\sin(x + \pi) = \sin x$
- [ ] $\cos(x + \pi) = -\cos x$ et $\sin(x + \pi) = \sin x$
- [ ] $\cos(x + \pi) = \sin x$ et $\sin(x + \pi) = -\cos x$

> Ajouter $\pi$ (un demi-tour) donne le point **symétrique par rapport à l'origine** : les deux coordonnées changent de signe. Ajouter $2\pi$ (un tour) ne change rien : $\cos(x + 2\pi) = \cos x$.

## complementaire · single
Que valent $\cos\left(\dfrac{\pi}{2} - x\right)$ et $\sin\left(\dfrac{\pi}{2} - x\right)$ ?

- [x] $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$ et $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$
- [ ] $\cos\left(\dfrac{\pi}{2} - x\right) = \cos x$ et $\sin\left(\dfrac{\pi}{2} - x\right) = \sin x$
- [ ] $\cos\left(\dfrac{\pi}{2} - x\right) = -\sin x$ et $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$
- [ ] $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$ et $\sin\left(\dfrac{\pi}{2} - x\right) = -\cos x$

> Le point d'angle $\dfrac{\pi}{2} - x$ est le symétrique de celui d'angle $x$ par rapport à la droite $y = x$ : on échange abscisse et ordonnée. Exemple : $\cos\dfrac{\pi}{3} = \sin\dfrac{\pi}{6}$.

## addition · single
Quelle est la formule d'addition pour $\cos(a + b)$ ?

- [x] $\cos a\cos b - \sin a\sin b$
- [ ] $\cos a\cos b + \sin a\sin b$
- [ ] $\sin a\cos b + \cos a\sin b$
- [ ] $\cos a + \cos b$

> $\cos(a + b) = \cos a\cos b - \sin a\sin b$ (signe moins), et $\sin(a + b) = \sin a\cos b + \cos a\sin b$ (signe plus). Pour $\cos(a - b)$, les signes s'inversent : $\cos a\cos b + \sin a\sin b$. Ne jamais écrire $\cos(a + b) = \cos a + \cos b$.

## duplication · single
Quelle égalité est correcte (formules de duplication) ?

- [x] $\cos 2a = 2\cos^2 a - 1$
- [ ] $\cos 2a = 2\cos a$
- [ ] $\cos 2a = \cos^2 a + \sin^2 a$
- [ ] $\cos 2a = 2\sin^2 a - 1$

> On prend $b = a$ dans la formule d'addition : $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$ et $\sin 2a = 2\sin a\cos a$. Avec $a = 0$ : $2\sin^2 0 - 1 = -1 \neq \cos 0 = 1$, ce qui exclut la dernière réponse.

## vrai-faux · multiple
Quelles égalités sont vraies pour tout réel $x$ ?

- [x] $\cos(\pi - x) = -\cos x$
- [x] $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$
- [x] $\cos(-x) = \cos x$
- [ ] $\sin(-x) = \sin x$
- [ ] $\cos^2 x - \sin^2 x = 1$

> $\sin(-x) = -\sin x$, et $\cos^2 x - \sin^2 x = \cos 2x$ (qui n'est pas toujours égal à $1$ : pour $x = \dfrac{\pi}{2}$, c'est $-1$). C'est $\cos^2 x + \sin^2 x$ qui vaut $1$.
