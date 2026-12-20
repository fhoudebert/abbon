---
id: complexes-02
title: { fr: "Nombres complexes : appliquer les formules" }
description: { fr: "Produits, quotients, puissances et formules d'Euler sur des exemples" }
level: approfondissement
tags: [maths, bac, formules, complexes]
---

## produit-module · numeric
Soit $z_1 = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$ et $z_2 = 3\left(\cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6}\right)$. Quel est le module de $z_1z_2$ ?

= 6

> Les modules se multiplient : $2 \times 3 = 6$.

## produit-arg · single
Avec les mêmes $z_1$ et $z_2$, quel est un argument de $z_1z_2$ ?

- [x] $\dfrac{\pi}{2}$
- [ ] $\dfrac{\pi}{6}$
- [ ] $\dfrac{\pi}{18}$
- [ ] $\dfrac{2\pi}{3}$

> Les arguments s'additionnent : $\dfrac{\pi}{3} + \dfrac{\pi}{6} = \dfrac{\pi}{2}$. $\dfrac{\pi}{18}$ vient d'un produit des arguments ; $\dfrac{\pi}{6}$ est la **différence**, argument du quotient $\dfrac{z_1}{z_2}$.

## produit-algebrique · numeric
Toujours avec $z_1$ et $z_2$, quelle est la partie imaginaire de $z_1z_2$ ?

= 6

> $z_1z_2 = 6\left(\cos\dfrac{\pi}{2} + i\sin\dfrac{\pi}{2}\right) = 6i$ : la partie réelle est nulle, la partie imaginaire est $6$.

## quotient-module · numeric
Toujours avec $z_1$ et $z_2$, quel est le module de $\dfrac{z_1}{z_2}$ ? Donnez une valeur approchée à $0{,}001$ près.

= 0,667 ± 0,001

> Les modules se divisent : $\dfrac{2}{3} \approx 0{,}667$.

## quotient-arg · single
Toujours avec $z_1$ et $z_2$, quel est un argument de $\dfrac{z_1}{z_2}$ ?

- [x] $\dfrac{\pi}{6}$
- [ ] $\dfrac{\pi}{2}$
- [ ] $\dfrac{\pi}{18}$
- [ ] $-\dfrac{\pi}{6}$

> Les arguments se soustraient, numérateur moins dénominateur : $\dfrac{\pi}{3} - \dfrac{\pi}{6} = \dfrac{\pi}{6}$. En échangeant les rôles, on aurait obtenu $-\dfrac{\pi}{6}$.

## moivre-huit · numeric
Calculez $\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)^8$.

= 1

> $\cos\dfrac{8\pi}{4} + i\sin\dfrac{8\pi}{4} = \cos 2\pi + i\sin 2\pi = 1$.

## un-plus-i · numeric
Calculez $(1 + i)^8$.

= 16

> $1 + i = \sqrt{2}\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$, donc $(1 + i)^8 = \left(\sqrt{2}\right)^8(\cos 2\pi + i\sin 2\pi) = 16$.

## racine-trois-moins-i · numeric
Calculez $\left(\sqrt{3} - i\right)^6$.

= -64

> $\sqrt{3} - i = 2\left(\cos\left(-\dfrac{\pi}{6}\right) + i\sin\left(-\dfrac{\pi}{6}\right)\right)$ ; $6 \times \left(-\dfrac{\pi}{6}\right) = -\pi$, donc le résultat est $2^6(\cos(-\pi) + i\sin(-\pi)) = 64 \times (-1) = -64$.

## un-plus-i-racine-trois · numeric
Calculez $\left(1 + i\sqrt{3}\right)^3$.

= -8

> $1 + i\sqrt{3} = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$ ; $z^3 = 2^3(\cos\pi + i\sin\pi) = -8$.

## puissance-negative · numeric
Soit $z = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$. Calculez $z^{-3}$.

= -0,125

> Moivre avec $n = -3$ : $2^{-3}\big(\cos(-\pi) + i\sin(-\pi)\big) = \dfrac{1}{8} \times (-1) = -\dfrac{1}{8} = -0{,}125$.

## euler-sinus · numeric
En utilisant $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$ avec $\theta = \dfrac{\pi}{2}$, calculez $\sin\dfrac{\pi}{2}$.

= 1

> $e^{i\pi/2} = i$ et $e^{-i\pi/2} = -i$ : $\dfrac{i - (-i)}{2i} = \dfrac{2i}{2i} = 1$.

## euler-difference · single
Que vaut $e^{i\theta} - e^{-i\theta}$ ?

- [x] $2i\sin\theta$
- [ ] $2\sin\theta$
- [ ] $2\cos\theta$
- [ ] $-2i\sin\theta$

> $(\cos\theta + i\sin\theta) - (\cos\theta - i\sin\theta) = 2i\sin\theta$. Le résultat est **imaginaire pur**, ce qui explique le $2i$ au dénominateur de la formule d'Euler pour $\sin$.

## linearisation · single
En partant de $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$, quelle égalité obtient-on pour $\cos^2\theta$ ?

- [x] $\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$
- [ ] $\cos^2\theta = \dfrac{1 - \cos 2\theta}{2}$
- [ ] $\cos^2\theta = \dfrac{\cos 2\theta}{2}$
- [ ] $\cos^2\theta = 1 + \cos 2\theta$

> $\cos^2\theta = \dfrac{e^{2i\theta} + 2 + e^{-2i\theta}}{4} = \dfrac{2 + 2\cos 2\theta}{4} = \dfrac{1 + \cos 2\theta}{2}$. Test : $\theta = 0$ donne $1 = \dfrac{1 + 1}{2}$. Avec le signe moins, on obtiendrait $\sin^2\theta$.
