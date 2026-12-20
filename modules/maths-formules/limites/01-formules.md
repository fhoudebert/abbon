---
id: limites-01
title: { fr: "Limites en 0 : reconnaître la formule" }
description: { fr: "$\\dfrac{1 - \\cos x}{x^2}$ et $\\dfrac{e^x - 1 - x}{x^2}$ en $0$, équivalents de $\\cos x$ et de $e^x$" }
level: bases
tags: [maths, bac, formules, analyse]
---

## cosinus · single
Quelle est la limite de $\dfrac{1 - \cos x}{x^2}$ quand $x$ tend vers $0$ ?

- [x] $\dfrac{1}{2}$
- [ ] $0$
- [ ] $1$
- [ ] $2$

> $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos x}{x^2} = \dfrac{1}{2}$. Numériquement : pour $x = 0{,}1$, $1 - \cos(0{,}1) \approx 0{,}004996$, et $\dfrac{0{,}004996}{0{,}01} \approx 0{,}4996$.

## exponentielle · single
Quelle est la limite de $\dfrac{e^x - 1 - x}{x^2}$ quand $x$ tend vers $0$ ?

- [x] $\dfrac{1}{2}$
- [ ] $0$
- [ ] $1$
- [ ] $+\infty$

> $\displaystyle\lim_{x \to 0}\dfrac{e^x - 1 - x}{x^2} = \dfrac{1}{2}$. Numériquement : pour $x = 0{,}1$, $e^{0{,}1} - 1{,}1 \approx 0{,}005171$, et $\dfrac{0{,}005171}{0{,}01} \approx 0{,}517$. Attention : la limite est en $0$ ; en $+\infty$, ce quotient tend vers $+\infty$.

## forme-indeterminee · single
Quelle est la forme de $\dfrac{1 - \cos x}{x^2}$ quand $x \to 0$ ?

- [x] Une forme indéterminée « $\dfrac{0}{0}$ »
- [ ] Une limite évidente égale à $0$
- [ ] Une limite évidente égale à $+\infty$
- [ ] Une forme indéterminée « $\dfrac{\infty}{\infty}$ »

> Le numérateur $1 - \cos 0 = 0$ et le dénominateur $0^2 = 0$ : on ne peut rien conclure directement, d'où la formule à connaître. Même situation pour $\dfrac{e^x - 1 - x}{x^2}$ : $e^0 - 1 - 0 = 0$.

## equivalent-cos · single
Au voisinage de $0$, que vaut approximativement $\cos x$ ?

- [x] $1 - \dfrac{x^2}{2}$
- [ ] $1 + \dfrac{x^2}{2}$
- [ ] $1 - x$
- [ ] $\dfrac{x^2}{2}$

> $\cos x \approx 1 - \dfrac{x^2}{2}$, ce qui s'écrit aussi $1 - \cos x \approx \dfrac{x^2}{2}$ et redonne la limite $\dfrac{1}{2}$. Le cosinus est une fonction paire, qui vaut $1$ en $0$ avec une tangente horizontale : il n'y a pas de terme en $x$.

## equivalent-exp · single
Au voisinage de $0$, que vaut approximativement $e^x$ ?

- [x] $1 + x + \dfrac{x^2}{2}$
- [ ] $1 + x - \dfrac{x^2}{2}$
- [ ] $1 + x + x^2$
- [ ] $1 + \dfrac{x^2}{2}$

> $e^x \approx 1 + x + \dfrac{x^2}{2}$, donc $e^x - 1 - x \approx \dfrac{x^2}{2}$ et $\dfrac{e^x - 1 - x}{x^2} \to \dfrac{1}{2}$. Les trois premiers termes sont $1$, $x$ et $\dfrac{x^2}{2}$ ; le terme suivant est $\dfrac{x^3}{6}$.

## cosinus-oppose · single
Quelle est la limite de $\dfrac{\cos x - 1}{x^2}$ quand $x$ tend vers $0$ ?

- [x] $-\dfrac{1}{2}$
- [ ] $\dfrac{1}{2}$
- [ ] $0$
- [ ] $-1$

> $\cos x - 1 = -(1 - \cos x)$ : la limite est l'opposée de $\dfrac{1}{2}$. Ne pas confondre les deux écritures : $1 - \cos x$ est positif, $\cos x - 1$ est négatif.

## cosinus-sur-x · single
Quelle est la limite de $\dfrac{1 - \cos x}{x}$ quand $x$ tend vers $0$ ?

- [x] $0$
- [ ] $\dfrac{1}{2}$
- [ ] $1$
- [ ] Elle n'existe pas

> $\dfrac{1 - \cos x}{x} = x \times \dfrac{1 - \cos x}{x^2} \to 0 \times \dfrac{1}{2} = 0$. Il y a aussi une explication par la dérivée : c'est le taux d'accroissement de $\cos$ en $0$, avec $\cos'(0) = -\sin 0 = 0$.

## vrai-faux · multiple
Quelles égalités sont vraies ?

- [x] $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos x}{x^2} = \dfrac{1}{2}$
- [x] $\displaystyle\lim_{x \to 0}\dfrac{e^x - 1 - x}{x^2} = \dfrac{1}{2}$
- [x] $\displaystyle\lim_{x \to 0}\dfrac{e^x - 1 - x}{x} = 0$
- [ ] $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos x}{x^2} = 1$
- [ ] $\displaystyle\lim_{x \to 0}\dfrac{e^x - 1 - x}{x^2} = 1$

> Les deux limites en $x^2$ valent $\dfrac{1}{2}$, pas $1$. Le quotient $\dfrac{e^x - 1 - x}{x}$ est le taux d'accroissement de $e^x - 1 - x$ en $0$, dont la dérivée $e^x - 1$ s'annule en $0$ : sa limite est $0$.

## exp-moins-un · single
Quelle est la limite de $\dfrac{e^x - 1}{x}$ quand $x$ tend vers $0$ ?

- [x] $1$
- [ ] $0$
- [ ] $\dfrac{1}{2}$
- [ ] $+\infty$

> C'est le nombre dérivé de $e^x$ en $0$ : $(e^x)'(0) = e^0 = 1$. Ne pas confondre avec $\dfrac{e^x - 1 - x}{x^2}$, qui vaut $\dfrac{1}{2}$ à la limite.

## sinus-sur-x · single
Quelle est la limite de $\dfrac{\sin x}{x}$ quand $x$ tend vers $0$ ?

- [x] $1$
- [ ] $0$
- [ ] $\dfrac{1}{2}$
- [ ] $+\infty$

> C'est le nombre dérivé de $\sin$ en $0$ : $\cos 0 = 1$. Cette limite sert à retrouver $\lim\limits_{x \to 0}\dfrac{1 - \cos x}{x^2}$.

## methode-angle-moitie · single
Pour retrouver $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos x}{x^2}$, quelle identité utilise-t-on ?

- [x] $1 - \cos x = 2\sin^2\dfrac{x}{2}$
- [ ] $1 - \cos x = \sin^2 x$
- [ ] $1 - \cos x = 2\cos^2\dfrac{x}{2}$
- [ ] $1 - \cos x = \tan x$

> $\dfrac{1 - \cos x}{x^2} = \dfrac{2\sin^2\frac{x}{2}}{x^2} = \dfrac{1}{2}\left(\dfrac{\sin\frac{x}{2}}{\frac{x}{2}}\right)^2 \to \dfrac{1}{2} \times 1^2 = \dfrac{1}{2}$. On a bien $\cos x = 1 - 2\sin^2\dfrac{x}{2}$ (et $\cos x = 2\cos^2\dfrac{x}{2} - 1$, d'où le piège).

## parite · single
La fonction $x \mapsto \dfrac{1 - \cos x}{x^2}$ est paire. Que peut-on en déduire sur ses limites en $0^+$ et en $0^-$ ?

- [x] Elles sont égales
- [ ] Elles sont opposées
- [ ] Seule celle en $0^+$ existe
- [ ] Elles sont toujours infinies

> Une fonction paire prend la même valeur en $x$ et en $-x$ : la courbe est symétrique par rapport à l'axe des ordonnées, donc les limites à gauche et à droite de $0$ sont les mêmes ($\dfrac{1}{2}$).
