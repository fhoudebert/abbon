---
id: limites-02
title: { fr: "Limites en 0 : appliquer les formules" }
description: { fr: "Calculer des limites avec $\\cos(kx)$, $e^{kx}$ et des coefficients, sans refaire la démonstration" }
level: approfondissement
tags: [maths, bac, formules, analyse]
---

## cos-2x · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos(2x)}{x^2}$.

= 2

> Avec $u = 2x$ : $\dfrac{1 - \cos u}{x^2} = \dfrac{1 - \cos u}{u^2} \times \dfrac{u^2}{x^2} = \dfrac{1 - \cos u}{u^2} \times 4 \to \dfrac{1}{2} \times 4 = 2$. En général, $\dfrac{1 - \cos(kx)}{x^2} \to \dfrac{k^2}{2}$.

## cos-3x · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos(3x)}{x^2}$.

= 4,5

> $\dfrac{k^2}{2}$ avec $k = 3$ : $\dfrac{9}{2} = 4{,}5$.

## cos-demi · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos\left(\frac{x}{2}\right)}{x^2}$.

= 0,125

> $k = \dfrac{1}{2}$ : $\dfrac{k^2}{2} = \dfrac{1}{8} = 0{,}125$.

## cos-coefficient · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{1 - \cos x}{2x^2}$.

= 0,25

> $\dfrac{1}{2} \times \dfrac{1 - \cos x}{x^2} \to \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.

## cos-inverse · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{x^2}{1 - \cos x}$.

= 2

> C'est l'inverse du quotient dont la limite est $\dfrac{1}{2}$, qui est non nulle : la limite est $\dfrac{1}{1/2} = 2$.

## cos-negatif · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{\cos x - 1}{x^2}$.

= -0,5

> $\cos x - 1 = -(1 - \cos x)$, donc la limite est $-\dfrac{1}{2} = -0{,}5$.

## exp-2x · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{e^{2x} - 1 - 2x}{x^2}$.

= 2

> Avec $u = 2x$ : $\dfrac{e^u - 1 - u}{x^2} = \dfrac{e^u - 1 - u}{u^2} \times 4 \to \dfrac{1}{2} \times 4 = 2$.

## exp-moins-x · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{e^{-x} - 1 + x}{x^2}$.

= 0,5

> Avec $u = -x$ : $e^{-x} - 1 + x = e^u - 1 - u$ et $x^2 = u^2$, donc le quotient tend vers $\dfrac{1}{2}$ : le signe de $x$ n'intervient pas car $x^2$ est pair.

## exp-coefficient · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{e^x - 1 - x}{3x^2}$. Donnez une valeur approchée à $0{,}001$ près.

= 0,167 ± 0,001

> $\dfrac{1}{3} \times \dfrac{1}{2} = \dfrac{1}{6} \approx 0{,}167$.

## exp-sur-x · numeric
Calculez $\displaystyle\lim_{x \to 0}\dfrac{e^x - 1 - x}{x}$.

= 0

> $\dfrac{e^x - 1 - x}{x} = x \times \dfrac{e^x - 1 - x}{x^2} \to 0 \times \dfrac{1}{2} = 0$. Autre lecture : $\dfrac{e^x - 1}{x} - 1 \to 1 - 1 = 0$.

## cos-cube · single
Que dire de $\dfrac{1 - \cos x}{x^3}$ quand $x$ tend vers $0$ ?

- [x] Elle n'a pas de limite en $0$ : $+\infty$ à droite, $-\infty$ à gauche
- [ ] Elle tend vers $\dfrac{1}{2}$
- [ ] Elle tend vers $0$
- [ ] Elle tend vers $+\infty$ des deux côtés

> $\dfrac{1 - \cos x}{x^3} = \dfrac{1}{x} \times \dfrac{1 - \cos x}{x^2}$ ; or $\dfrac{1 - \cos x}{x^2} \to \dfrac{1}{2} > 0$ et $\dfrac{1}{x}$ tend vers $+\infty$ en $0^+$ et vers $-\infty$ en $0^-$ : les limites à droite et à gauche diffèrent.

## exp-infini · single
Que dire de $\dfrac{e^x - 1 - x}{x^2}$ quand $x$ tend vers $+\infty$ ?

- [x] Elle tend vers $+\infty$
- [ ] Elle tend vers $\dfrac{1}{2}$
- [ ] Elle tend vers $0$
- [ ] Elle tend vers $1$

> La valeur $\dfrac{1}{2}$ n'est valable qu'en $0$. En $+\infty$, la croissance comparée donne $\dfrac{e^x}{x^2} \to +\infty$, et $-\dfrac{1}{x^2} - \dfrac{1}{x} \to 0$ : le quotient tend vers $+\infty$.

## cos-infini · single
Que dire de $\dfrac{1 - \cos x}{x^2}$ quand $x$ tend vers $+\infty$ ?

- [x] Elle tend vers $0$
- [ ] Elle tend vers $\dfrac{1}{2}$
- [ ] Elle tend vers $+\infty$
- [ ] Elle n'a pas de limite

> $0 \leq 1 - \cos x \leq 2$, donc $0 \leq \dfrac{1 - \cos x}{x^2} \leq \dfrac{2}{x^2}$, et $\dfrac{2}{x^2} \to 0$ : théorème des gendarmes. Encore une fois, $\dfrac{1}{2}$ n'est la limite qu'en $0$.
