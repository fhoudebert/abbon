---
id: integrales-01
title: { fr: "Primitives et intégrales : reconnaître la formule" }
description: { fr: "Primitives de $x^n$, de $e^x$ et de $\\dfrac{1}{x}$, rôle de la constante, calcul d'intégrales" }
level: bases
tags: [maths, bac, formules, analyse]
---

## xn · single
Pour $n \neq -1$, quelles sont les primitives de $x \mapsto x^n$ ?

- [x] $\dfrac{x^{n+1}}{n+1} + C$
- [ ] $\dfrac{x^{n+1}}{n} + C$
- [ ] $\dfrac{x^{n}}{n+1} + C$
- [ ] $n\,x^{n-1} + C$

> On **augmente** l'exposant de 1 et on divise par le **nouvel** exposant. Vérification en dérivant : $\left(\dfrac{x^{n+1}}{n+1}\right)' = \dfrac{(n+1)\,x^{n}}{n+1} = x^n$. $n\,x^{n-1}$ est la dérivée de $x^n$, pas sa primitive.

## n-different-moins-un · single
Pourquoi la formule $\displaystyle\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ exige-t-elle $n \neq -1$ ?

- [x] Pour $n = -1$, le dénominateur $n + 1$ vaudrait $0$ ; c'est le cas de $\dfrac{1}{x}$, dont la primitive est $\ln|x|$
- [ ] Parce que $x^{-1}$ n'est pas défini pour $x \neq 0$
- [ ] Parce que l'exposant $n$ doit être positif
- [ ] Parce que la constante $C$ serait alors nulle

> Pour $n = -1$, on diviserait par $0$. La formule marche pour tous les autres exposants, négatifs compris : $\displaystyle\int x^{-2}\,dx = \dfrac{x^{-1}}{-1} + C = -\dfrac{1}{x} + C$.

## exp · single
Quelles sont les primitives de $x \mapsto e^x$ ?

- [x] $e^x + C$
- [ ] $x\,e^{x} + C$
- [ ] $\dfrac{e^{x+1}}{x+1} + C$
- [ ] $\dfrac{e^{x}}{x} + C$

> L'exponentielle est sa propre dérivée, donc sa propre primitive (à une constante près). $\dfrac{e^{x+1}}{x+1}$ est un mélange avec la formule de $x^n$ : elle ne s'applique pas, car ici la variable est dans l'**exposant**.

## inverse · single
Quelles sont les primitives de $x \mapsto \dfrac{1}{x}$ ?

- [x] $\ln|x| + C$
- [ ] $-\dfrac{1}{x^2} + C$
- [ ] $\dfrac{1}{x^2} + C$
- [ ] $\dfrac{x^0}{0} + C$

> $(\ln|x|)' = \dfrac{1}{x}$ pour tout $x \neq 0$. Sur $]0\,;+\infty[$, on peut écrire $\ln x$ ; la valeur absolue sert à couvrir aussi $]-\infty\,;0[$. $-\dfrac{1}{x^2}$ est la **dérivée** de $\dfrac{1}{x}$, pas sa primitive.

## inverse-intervalles · single
Sur quel(s) ensemble(s) l'égalité $\displaystyle\int \dfrac{1}{x}\,dx = \ln|x| + C$ est-elle valable ?

- [x] Séparément sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$
- [ ] Sur $\mathbb{R}$ tout entier
- [ ] Sur $[0\,;+\infty[$
- [ ] Seulement sur $]0\,;+\infty[$

> $\dfrac{1}{x}$ n'est pas définie en $0$ : on travaille sur un intervalle qui ne contient pas $0$, et la constante $C$ peut être différente sur chacun des deux intervalles.

## constante · single
Que représente $C$ dans $\displaystyle\int f(x)\,dx = F(x) + C$ ?

- [x] Une constante réelle quelconque : deux primitives d'une même fonction sur un intervalle diffèrent d'une constante
- [ ] Le coefficient directeur de la tangente
- [ ] Toujours la valeur $0$
- [ ] La valeur de $F$ en $0$

> Dériver supprime les constantes : $x^2$, $x^2 + 5$ et $x^2 - 1$ ont la même dérivée $2x$. Pour fixer $C$, il faut une condition, par exemple $F(0) = 3$.

## verifier · single
Laquelle de ces fonctions est une primitive de $f(x) = x^2$ sur $\mathbb{R}$ ?

- [x] $F(x) = \dfrac{x^3}{3} + 5$
- [ ] $F(x) = \dfrac{x^3}{2}$
- [ ] $F(x) = 3x^3$
- [ ] $F(x) = 2x$

> Pour vérifier une primitive, on **dérive** : $\left(\dfrac{x^3}{3} + 5\right)' = x^2$. Les autres donnent $\dfrac{3x^2}{2}$, $9x^2$ et $2$.

## vrai-faux · multiple
Quelles égalités sont correctes (sur un intervalle où tout est défini) ?

- [x] $\displaystyle\int x^{-2}\,dx = -\dfrac{1}{x} + C$
- [x] $\displaystyle\int \dfrac{1}{x}\,dx = \ln|x| + C$
- [ ] $\displaystyle\int e^{x}\,dx = x\,e^{x} + C$
- [ ] $\displaystyle\int x^3\,dx = x^4 + C$
- [ ] $\displaystyle\int x^2\,dx = \dfrac{x^3}{2} + C$

> Il faut diviser par le nouvel exposant : $\displaystyle\int x^3\,dx = \dfrac{x^4}{4} + C$ et $\displaystyle\int x^2\,dx = \dfrac{x^3}{3} + C$. Quant à $x\,e^{x}$, sa dérivée est $e^x + x\,e^x$ : ce n'est pas $e^x$.

## int-exp · numeric
Calculez $\displaystyle\int_0^1 e^{x}\,dx$. Donnez une valeur approchée à $0{,}001$ près.

= 1,718 ± 0,001

> $\displaystyle\int_0^1 e^{x}\,dx = \big[e^{x}\big]_0^1 = e - 1 \approx 1{,}718$. Dans une intégrale définie, la constante $C$ disparaît : $F(b) + C - (F(a) + C) = F(b) - F(a)$.

## int-inverse · numeric
Calculez $\displaystyle\int_1^e \dfrac{1}{x}\,dx$.

= 1

> $\displaystyle\int_1^e \dfrac{1}{x}\,dx = \big[\ln x\big]_1^e = \ln e - \ln 1 = 1 - 0 = 1$.

## int-carre · numeric
Calculez $\displaystyle\int_0^2 x^2\,dx$. Donnez une valeur approchée à $0{,}001$ près.

= 2,667 ± 0,001

> $\displaystyle\int_0^2 x^2\,dx = \left[\dfrac{x^3}{3}\right]_0^2 = \dfrac{8}{3} - 0 \approx 2{,}667$.

## int-ln2 · numeric
Calculez $\displaystyle\int_1^2 \dfrac{1}{x}\,dx$. Donnez une valeur approchée à $0{,}001$ près.

= 0,693 ± 0,001

> $\big[\ln x\big]_1^2 = \ln 2 - \ln 1 = \ln 2 \approx 0{,}693$.

## int-negatif · single
Que vaut $\displaystyle\int_{-2}^{-1} \dfrac{1}{x}\,dx$ ?

- [x] $-\ln 2$
- [ ] $\ln 2$
- [ ] $0$
- [ ] Elle n'existe pas, car $\ln$ n'est pas définie sur les négatifs

> C'est la raison d'être de la valeur absolue : $\big[\ln|x|\big]_{-2}^{-1} = \ln|-1| - \ln|-2| = 0 - \ln 2 = -\ln 2$. La fonction $\dfrac{1}{x}$ est bien continue sur $[-2\,;-1]$ et négative : une intégrale négative est cohérente.

## int-cube · numeric
Calculez $\displaystyle\int_0^1 x^3\,dx$.

= 0,25

> $\left[\dfrac{x^4}{4}\right]_0^1 = \dfrac{1}{4} = 0{,}25$.
