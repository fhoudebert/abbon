---
id: suites-02
title: { fr: "Sommes de termes : appliquer les formules" }
description: { fr: "Calculer des sommes arithmétiques et géométriques" }
level: approfondissement
tags: [maths, bac, formules, suites]
---

## cent · numeric
Calculez $1 + 2 + 3 + \dots + 100$.

= 5050

> $\dfrac{100 \times 101}{2} = 5\,050$ (la somme de Gauss).

## arithmetique-3n · numeric
Soit $u_n = 3n + 2$. Calculez $u_1 + u_2 + \dots + u_{20}$.

= 670

> Suite arithmétique de raison $3$ : $u_1 = 5$, $u_{20} = 62$. $\dfrac{20}{2}(5 + 62) = 10 \times 67 = 670$.

## pairs · numeric
Calculez $2 + 4 + 6 + \dots + 50$.

= 650

> Termes pairs : $2k$ avec $k$ de $1$ à $25$, donc $25$ termes. $25 \times \dfrac{2 + 50}{2} = 25 \times 26 = 650$. On obtient aussi $2 \times (1 + \dots + 25) = 2 \times 325$.

## arithmetique-zero · numeric
$(u_n)$ est arithmétique, $u_0 = 7$ et de raison $-2$. Calculez $u_0 + u_1 + \dots + u_{10}$.

= -33

> $u_{10} = 7 - 20 = -13$ et il y a $11$ termes : $\dfrac{11}{2}(7 + (-13)) = \dfrac{11 \times (-6)}{2} = -33$.

## milieu · numeric
Soit $u_n = 2n - 1$. Calculez $u_5 + u_6 + \dots + u_{10}$.

= 84

> De $u_5$ à $u_{10}$ : $10 - 5 + 1 = 6$ termes, $u_5 = 9$ et $u_{10} = 19$. $6 \times \dfrac{9 + 19}{2} = 6 \times 14 = 84$.

## geometrique-deux · numeric
Calculez $1 + 2 + 4 + 8 + \dots + 2^9$.

= 1023

> De $2^0$ à $2^9$ : $10$ termes. $\dfrac{1 - 2^{10}}{1 - 2} = 2^{10} - 1 = 1\,023$.

## geometrique-trois · numeric
Calculez $1 + 3 + 9 + \dots + 3^6$.

= 1093

> De $3^0$ à $3^6$ : $7$ termes. $\dfrac{3^7 - 1}{3 - 1} = \dfrac{2\,186}{2} = 1\,093$.

## geometrique-demi · numeric
$(u_n)$ est géométrique, $u_1 = 3$ et de raison $\dfrac{1}{2}$. Calculez $u_1 + \dots + u_5$.

= 5,8125

> $5$ termes : $3 \times \dfrac{1 - \left(\frac{1}{2}\right)^5}{1 - \frac{1}{2}} = 3 \times \dfrac{31/32}{1/2} = 3 \times \dfrac{31}{16} = \dfrac{93}{16} = 5{,}8125$.

## raison-un · numeric
$(u_n)$ est géométrique, $u_1 = 5$ et de raison $1$. Calculez $u_1 + \dots + u_{12}$.

= 60

> La suite est constante : $12 \times 5 = 60$. La formule en $\dfrac{1 - q^n}{1 - q}$ est inutilisable ici ($1 - q = 0$).

## limite · numeric
Vers quelle valeur tend $1 + \dfrac{1}{2} + \dfrac{1}{4} + \dots + \dfrac{1}{2^n}$ quand $n \to +\infty$ ?

= 2

> $\dfrac{1 - (1/2)^{n+1}}{1 - 1/2} \to \dfrac{1}{1/2} = 2$.

## trouver-n · numeric
Pour quel entier $n \geq 1$ a-t-on $1 + 2 + \dots + n = 210$ ?

= 20

> $\dfrac{n(n+1)}{2} = 210$ donne $n(n+1) = 420 = 20 \times 21$, donc $n = 20$. (L'équation $n^2 + n - 420 = 0$ a pour racines $20$ et $-21$.)

## probleme · numeric
Un coureur parcourt $1$ km le premier jour, puis $0{,}5$ km de plus chaque jour que la veille. Quelle distance totale (en km) a-t-il parcourue en $10$ jours ?

= 32,5

> Suite arithmétique : $u_1 = 1$, raison $0{,}5$, donc $u_{10} = 1 + 9 \times 0{,}5 = 5{,}5$. $S_{10} = \dfrac{10}{2}(1 + 5{,}5) = 5 \times 6{,}5 = 32{,}5$ km.
