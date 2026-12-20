---
id: complexes-01
title: { fr: "Nombres complexes : reconnaître la formule" }
description: { fr: "Produit, quotient et puissances en forme trigonométrique, formule de Moivre, formules d'Euler" }
level: bases
tags: [maths, bac, formules, complexes]
---

## module-argument · single
On écrit $z = r(\cos\theta + i\sin\theta)$ avec $r > 0$. Que représentent $r$ et $\theta$ ?

- [x] $r = |z|$ est le module de $z$ et $\theta$ un de ses arguments
- [ ] $r = \arg z$ et $\theta = |z|$
- [ ] $r = \mathrm{Re}(z)$ et $\theta = \mathrm{Im}(z)$
- [ ] $r$ est le conjugué de $z$

> $r$ est la distance de l'origine au point d'affixe $z$ ; $\theta$ est l'angle orienté entre l'axe des réels et ce point, défini à $2\pi$ près. On a $\mathrm{Re}(z) = r\cos\theta$ et $\mathrm{Im}(z) = r\sin\theta$.

## produit · single
Soit $z' = r'(\cos\theta' + i\sin\theta')$ et $z'' = r''(\cos\theta'' + i\sin\theta'')$. Que vaut $z'z''$ ?

- [x] $r'r''\big(\cos(\theta' + \theta'') + i\sin(\theta' + \theta'')\big)$
- [ ] $r'r''\big(\cos(\theta' - \theta'') + i\sin(\theta' - \theta'')\big)$
- [ ] $(r' + r'')\big(\cos(\theta' + \theta'') + i\sin(\theta' + \theta'')\big)$
- [ ] $r'r''\big(\cos(\theta'\theta'') + i\sin(\theta'\theta'')\big)$

> **Les modules se multiplient, les arguments s'additionnent.** Cela vient des formules d'addition de $\cos$ et $\sin$ ; en exponentielle, $r'e^{i\theta'} \times r''e^{i\theta''} = r'r''e^{i(\theta' + \theta'')}$.

## quotient · single
Avec les mêmes notations ($z'' \neq 0$), que vaut $\dfrac{z'}{z''}$ ?

- [x] $\dfrac{r'}{r''}\big(\cos(\theta' - \theta'') + i\sin(\theta' - \theta'')\big)$
- [ ] $\dfrac{r'}{r''}\big(\cos(\theta' + \theta'') + i\sin(\theta' + \theta'')\big)$
- [ ] $\dfrac{r''}{r'}\big(\cos(\theta' - \theta'') + i\sin(\theta' - \theta'')\big)$
- [ ] $\dfrac{r'}{r''}\big(\cos\dfrac{\theta'}{\theta''} + i\sin\dfrac{\theta'}{\theta''}\big)$

> **Les modules se divisent, les arguments se soustraient**, dans l'ordre du quotient : $\theta' - \theta''$ (numérateur moins dénominateur). Par exemple $\left|\dfrac{z'}{z''}\right| = \dfrac{|z'|}{|z''|}$.

## regle-mots · single
Quelle règle résume le produit et le quotient en forme trigonométrique ?

- [x] Produit : modules multipliés, arguments additionnés ; quotient : modules divisés, arguments soustraits
- [ ] Produit : modules additionnés, arguments multipliés ; quotient : modules soustraits, arguments divisés
- [ ] Produit : modules multipliés, arguments multipliés ; quotient : modules divisés, arguments divisés
- [ ] Produit et quotient : seuls les modules changent

> C'est la même logique que les puissances : $a^m a^n = a^{m+n}$ (les exposants s'additionnent), car l'argument joue le rôle d'un exposant dans $e^{i\theta}$.

## moivre · single
Soit $z = r(\cos\theta + i\sin\theta)$ et $n \in \mathbb{Z}$. Que vaut $z^n$ ?

- [x] $r^n\big(\cos(n\theta) + i\sin(n\theta)\big)$
- [ ] $r\big(\cos(n\theta) + i\sin(n\theta)\big)$
- [ ] $r^n\big(\cos^n\theta + i\sin^n\theta\big)$
- [ ] $nr\big(\cos\theta + i\sin\theta\big)$

> Formule de Moivre : le module est élevé à la puissance $n$ et l'argument est **multiplié** par $n$. L'erreur $\cos^n\theta + i\sin^n\theta$ est fréquente : ce n'est pas $\cos(n\theta)$ ; avec $n = 2$, $\cos(2\theta) \neq \cos^2\theta$.

## moivre-arg · single
Si $\arg z = \dfrac{\pi}{6}$, quel est un argument de $z^4$ ?

- [x] $\dfrac{2\pi}{3}$
- [ ] $\dfrac{\pi}{24}$
- [ ] $\dfrac{\pi}{6} + 4$
- [ ] $\dfrac{\pi}{6}$

> $\arg(z^4) = 4\arg z = \dfrac{4\pi}{6} = \dfrac{2\pi}{3}$ (à $2\pi$ près). $\dfrac{\pi}{24}$ viendrait d'une division au lieu d'une multiplication.

## inverse · single
Soit $z = r(\cos\theta + i\sin\theta)$ non nul. Que vaut $z^{-1} = \dfrac{1}{z}$ ?

- [x] $\dfrac{1}{r}\big(\cos\theta - i\sin\theta\big)$
- [ ] $\dfrac{1}{r}\big(\cos\theta + i\sin\theta\big)$
- [ ] $r\big(\cos\theta - i\sin\theta\big)$
- [ ] $-r\big(\cos\theta + i\sin\theta\big)$

> Moivre avec $n = -1$ : $r^{-1}\big(\cos(-\theta) + i\sin(-\theta)\big) = \dfrac{1}{r}(\cos\theta - i\sin\theta)$, car $\cos$ est paire et $\sin$ est impaire. L'inverse a le module inverse et l'argument **opposé**.

## euler-definition · single
Que vaut $e^{i\theta}$ ?

- [x] $\cos\theta + i\sin\theta$
- [ ] $\cos\theta - i\sin\theta$
- [ ] $\sin\theta + i\cos\theta$
- [ ] $e^{\theta}\,(\cos\theta + i\sin\theta)$

> $e^{i\theta}$ est de module $1$ et d'argument $\theta$. Du coup $r(\cos\theta + i\sin\theta) = re^{i\theta}$, $e^{i\pi/2} = i$, $e^{i\pi} = -1$, et $\overline{e^{i\theta}} = e^{-i\theta} = \cos\theta - i\sin\theta$.

## euler-cos · single
Quelle formule d'Euler donne $\cos\theta$ ?

- [x] $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$
- [ ] $\cos\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2}$
- [ ] $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2i}$
- [ ] $\cos\theta = e^{i\theta} + e^{-i\theta}$

> En additionnant $e^{i\theta} = \cos\theta + i\sin\theta$ et $e^{-i\theta} = \cos\theta - i\sin\theta$, les sinus s'annulent : $e^{i\theta} + e^{-i\theta} = 2\cos\theta$. C'est la partie réelle de $e^{i\theta}$, et le résultat est bien réel.

## euler-sin · single
Quelle formule d'Euler donne $\sin\theta$ ?

- [x] $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$
- [ ] $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2}$
- [ ] $\sin\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2i}$
- [ ] $\sin\theta = \dfrac{e^{-i\theta} - e^{i\theta}}{2i}$

> En soustrayant, les cosinus s'annulent : $e^{i\theta} - e^{-i\theta} = 2i\sin\theta$, d'où la division par $2i$ (et non par $2$). L'ordre compte : $e^{-i\theta} - e^{i\theta} = -2i\sin\theta$.

## vrai-faux · multiple
Quelles égalités sont vraies pour tout réel $\theta$ ?

- [x] $e^{i\theta} + e^{-i\theta} = 2\cos\theta$
- [x] $e^{i\theta} - e^{-i\theta} = 2i\sin\theta$
- [x] $\left(e^{i\theta}\right)^n = e^{in\theta}$ pour $n \in \mathbb{Z}$
- [ ] $e^{i\theta} + e^{-i\theta} = 2i\cos\theta$
- [ ] $|e^{i\theta}| = e^{\theta}$

> $|e^{i\theta}| = 1$ pour tout réel $\theta$, car $\cos^2\theta + \sin^2\theta = 1$. La formule $\left(e^{i\theta}\right)^n = e^{in\theta}$ est celle de Moivre, écrite en exponentielle.

## forme-exponentielle · single
Quelle est la forme exponentielle de $z = r(\cos\theta + i\sin\theta)$ ?

- [x] $z = re^{i\theta}$
- [ ] $z = e^{ir\theta}$
- [ ] $z = r^{\,i\theta}$
- [ ] $z = e^{r}\,e^{i\theta}$

> $r$ est le module et $\theta$ l'argument : $z = re^{i\theta}$. Le produit $re^{i\theta} \times r'e^{i\theta'} = rr'e^{i(\theta + \theta')}$ redonne la règle du produit.
