---
id: derivees-01
title: { fr: "Dérivation : reconnaître la formule" }
description: { fr: "Inverse, quotient, racine, logarithme, exponentielle, puissance, sinus et cosinus de $u$" }
level: bases
tags: [maths, bac, formules, analyse]
---

## inverse · single
Quelle est la dérivée de $\dfrac{1}{u}$, où $u$ est dérivable et ne s'annule pas ?

- [x] $-\dfrac{u'}{u^2}$
- [ ] $\dfrac{u'}{u^2}$
- [ ] $-\dfrac{1}{u^2}$
- [ ] $\dfrac{-1}{u'}$

> $\dfrac{1}{u} = u^{-1}$ ; avec $(u^n)' = n\,u'\,u^{n-1}$ et $n = -1$, on obtient $-u'\,u^{-2} = -\dfrac{u'}{u^2}$. Deux oublis classiques : le signe moins, et le facteur $u'$ (qui fait écrire $-\dfrac{1}{u^2}$, vrai seulement si $u(x) = x$).

## quotient · single
Quelle est la dérivée de $\dfrac{u}{v}$, où $v$ ne s'annule pas ?

- [x] $\dfrac{u'v - uv'}{v^2}$
- [ ] $\dfrac{u'v + uv'}{v^2}$
- [ ] $\dfrac{uv' - u'v}{v^2}$
- [ ] $\dfrac{u'}{v'}$

> Numérateur : « dérivée du haut × le bas **moins** le haut × dérivée du bas », sur le bas au carré. L'ordre compte : $\dfrac{uv' - u'v}{v^2}$ est l'opposé de la bonne réponse. Avec $u = 1$, on retrouve la dérivée de l'inverse : $\dfrac{-v'}{v^2}$.

## racine · single
Quelle est la dérivée de $\sqrt{u}$, là où $u > 0$ ?

- [x] $\dfrac{u'}{2\sqrt{u}}$
- [ ] $\dfrac{1}{2\sqrt{u}}$
- [ ] $\dfrac{u'}{\sqrt{u}}$
- [ ] $\dfrac{2u'}{\sqrt{u}}$

> Pour $u(x) = x$, on retrouve $\dfrac{1}{2\sqrt{x}}$ ; en général, il faut le facteur $u'$ de la fonction composée, et le $2$ reste au dénominateur.

## racine-domaine · single
En quels points la fonction $\sqrt{u}$ est-elle dérivable ?

- [x] Là où $u(x) > 0$
- [ ] Là où $u(x) \geq 0$
- [ ] Partout où $u$ est dérivable
- [ ] Là où $u'(x) > 0$

> $\sqrt{x}$ est définie en $0$ mais pas dérivable en $0$ : sa courbe y a une tangente verticale (le quotient $\dfrac{1}{2\sqrt{x}}$ n'existe pas pour $x = 0$). La condition est donc stricte : $u > 0$.

## ln · single
Quelle est la dérivée de $\ln u$, là où $u > 0$ ?

- [x] $\dfrac{u'}{u}$
- [ ] $\dfrac{1}{u}$
- [ ] $\dfrac{u'}{u^2}$
- [ ] $u'\ln u$

> $(\ln u)' = \dfrac{u'}{u}$ : c'est la dérivée de $u$ divisée par $u$. Pour $u(x) = x$, on retrouve $\dfrac{1}{x}$.

## ln-domaine · single
Que faut-il pour que $\ln u(x)$ existe ?

- [x] $u(x) > 0$
- [ ] $u(x) \neq 0$
- [ ] $u(x) \geq 0$
- [ ] $u'(x) > 0$

> Le logarithme népérien n'est défini que sur $]0\,;+\infty[$ : $\ln(-3)$ n'existe pas, $\ln 0$ non plus. Avec la valeur absolue, $(\ln|u|)' = \dfrac{u'}{u}$ vaut pour tout $u \neq 0$ : c'est le lien avec la primitive $\ln|x|$ de $\dfrac{1}{x}$.

## exp · single
Quelle est la dérivée de $e^{u}$ ?

- [x] $u'\,e^{u}$
- [ ] $e^{u}$
- [ ] $u\,e^{u-1}$
- [ ] $e^{u'}$

> L'exponentielle est « sa propre dérivée », mais pour une fonction composée il faut multiplier par $u'$ : $(e^{3x})' = 3e^{3x}$. $u\,e^{u-1}$ est un mélange avec la dérivée d'une puissance.

## puissance · single
Quelle est la dérivée de $u^n$ ($n$ entier) ?

- [x] $n\,u'\,u^{n-1}$
- [ ] $n\,u^{n-1}$
- [ ] $n\,u'\,u^{n}$
- [ ] $(n-1)\,u'\,u^{n-1}$

> On descend l'exposant, on le diminue de 1, et on multiplie par $u'$ : $\big((2x+1)^5\big)' = 5 \times 2 \times (2x+1)^4$. Sans le facteur $u'$, on retrouve seulement la dérivée de $x^n$.

## sinus · single
Quelle est la dérivée de $\sin u$ ?

- [x] $u'\cos u$
- [ ] $\cos u$
- [ ] $-u'\cos u$
- [ ] $u'\sin u$

> $(\sin u)' = u'\cos u$ : le sinus devient un cosinus, sans signe moins. Exemple : $\big(\sin(3x)\big)' = 3\cos(3x)$.

## cosinus · single
Quelle est la dérivée de $\cos u$ ?

- [x] $-u'\sin u$
- [ ] $u'\sin u$
- [ ] $-\sin u$
- [ ] $-u'\cos u$

> $(\cos u)' = -u'\sin u$ : le cosinus devient un **moins** sinus. Pour retenir : le signe moins n'apparaît que dans la dérivée du cosinus ; exemple $\big(\cos(x^2)\big)' = -2x\sin(x^2)$.

## vrai-faux · multiple
Quelles égalités sont vraies (là où tout est défini) ?

- [x] $(\ln u)' = \dfrac{u'}{u}$
- [x] $(\cos u)' = -u'\sin u$
- [x] $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$
- [ ] $(e^{u})' = u\,e^{u}$
- [ ] $(\sqrt{u})' = \dfrac{u'}{\sqrt{u}}$

> $(e^u)' = u'\,e^u$ (et non $u\,e^u$), et $(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}}$ : le facteur $2$ ne s'oublie pas.

## puissance-inverse · single
En appliquant la formule $(u^n)' = n\,u'\,u^{n-1}$ avec $n = -1$, on retrouve la dérivée de quelle expression ?

- [x] $\dfrac{1}{u}$
- [ ] $\sqrt{u}$
- [ ] $\ln u$
- [ ] $e^{u}$

> $u^{-1} = \dfrac{1}{u}$ et $-1 \times u' \times u^{-2} = -\dfrac{u'}{u^2}$. De même, avec $n = \dfrac{1}{2}$ (valable pour $u > 0$), $u^{1/2} = \sqrt{u}$ donne $\dfrac{1}{2}\,u'\,u^{-1/2} = \dfrac{u'}{2\sqrt{u}}$ : une seule formule pour trois cas.

## racine-puissance · single
En appliquant $(u^n)' = n\,u'\,u^{n-1}$ avec $n = \dfrac{1}{2}$ et $u > 0$, que retrouve-t-on ?

- [x] $\dfrac{u'}{2\sqrt{u}}$
- [ ] $\dfrac{u'}{\sqrt{u}}$
- [ ] $-\dfrac{u'}{2\sqrt{u}}$
- [ ] $\dfrac{1}{2}\,u'\sqrt{u}$

> $\dfrac{1}{2}\,u'\,u^{\frac{1}{2} - 1} = \dfrac{1}{2}\,u'\,u^{-1/2} = \dfrac{u'}{2\sqrt{u}}$. L'exposant $n - 1 = -\dfrac{1}{2}$ est négatif : $\sqrt{u}$ se retrouve au **dénominateur**.
