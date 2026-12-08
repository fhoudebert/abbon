---
id: matiere-02
title: { fr: "Constitution et transformations de la matière : approfondissement" }
description: { fr: "pH et pKa, prédominance, demi-équivalence, cinétique, quotient de réaction et constante d'équilibre, rendement, dosage, loi de Kohlrausch, groupe carbonyle" }
level: approfondissement
tags: [chimie, bac, prog-2019]
---

## ph-acide-fort · numeric
Quel est le pH d'une solution d'acide chlorhydrique à $\pu{1,0e-2 mol.L-1}$ ? (L'acide chlorhydrique est un acide fort.)

= 2,0 ± 0,1

> Un acide fort réagit totalement avec l'eau : $[\ce{H3O+}] = c = \pu{1,0e-2 mol.L-1}$, donc $\mathrm{pH} = -\log(1,0 \times 10^{-2}) = 2,0$. Pour un acide faible de même concentration, le pH serait plus élevé.

## tampon · numeric
Une solution contient autant d'acide éthanoïque que d'ions éthanoate ($\mathrm{p}K_A = 4,8$). Quel est son pH ?

= 4,8 ± 0,1

> $\mathrm{pH} = \mathrm{p}K_A + \log\dfrac{[\ce{A-}]}{[\ce{AH}]} = 4,8 + \log 1 = 4,8$. Un tel mélange est une solution tampon : son pH varie peu par ajout modéré d'acide, de base, ou par dilution.

## predominance · single
Le couple $\ce{NH4+}/\ce{NH3}$ a un $\mathrm{p}K_A$ de 9,2. Quelle espèce prédomine dans une solution de pH 7,0 ?

- [x] $\ce{NH4+}$
- [ ] $\ce{NH3}$
- [ ] Les deux, en quantités égales
- [ ] On ne peut pas le savoir

> $\mathrm{pH} < \mathrm{p}K_A$ : la forme acide prédomine. Ici, $\log\dfrac{[\ce{NH3}]}{[\ce{NH4+}]} = 7,0 - 9,2 = -2,2$ : il y a environ 160 fois plus d'ions ammonium que d'ammoniac.

## demi-equivalence · single
Lors du titrage d'un acide faible par une base forte, que vaut le pH à la demi-équivalence ?

- [x] Le $\mathrm{p}K_A$ du couple de l'acide titré
- [ ] 7
- [ ] La moitié du pH à l'équivalence
- [ ] 14

> À la demi-équivalence, la moitié de l'acide a été transformée en sa base conjuguée : $[\ce{A-}] = [\ce{AH}]$, donc $\mathrm{pH} = \mathrm{p}K_A$. C'est une façon de mesurer un $\mathrm{p}K_A$ sur une courbe de titrage. Le pH vaut 7 à l'équivalence seulement pour un acide fort titré par une base forte.

## demi-reaction · numeric
Une réaction suit une loi de vitesse d'ordre 1 de constante $k = \pu{1,0e-2 s-1}$. Quel est son temps de demi-réaction, en secondes ?

= 69 ± 1

> Pour l'ordre 1, $[A](t) = [A]_0\,e^{-kt}$ ; $[A] = \frac{[A]_0}{2}$ pour $t_{1/2} = \dfrac{\ln 2}{k} = \dfrac{0,693}{0,010} \approx \pu{69 s}$. Ce temps ne dépend pas de la concentration initiale.

## quotient-reaction-expression · single
Pour la réaction $\ce{2Fe^3+ + 2I- <=> 2Fe^2+ + I2}$, en solution aqueuse, quelle est l'expression du quotient de réaction $Q_r$ ?

- [x] $Q_r = \dfrac{[\ce{Fe^2+}]^2\,[\ce{I2}]}{[\ce{Fe^3+}]^2\,[\ce{I-}]^2}$
- [ ] $Q_r = \dfrac{[\ce{Fe^3+}]^2\,[\ce{I-}]^2}{[\ce{Fe^2+}]^2\,[\ce{I2}]}$
- [ ] $Q_r = \dfrac{2[\ce{Fe^2+}] + [\ce{I2}]}{2[\ce{Fe^3+}] + 2[\ce{I-}]}$
- [ ] $Q_r = \dfrac{[\ce{Fe^2+}]\,[\ce{I2}]}{[\ce{Fe^3+}]\,[\ce{I-}]}$

> Pour $a\,A + b\,B \rightleftharpoons c\,C + d\,D$ :
>
> $$Q_r = \frac{[C]^c \times [D]^d}{[A]^a \times [B]^b}$$
>
> Les **produits** au numérateur, les **réactifs** au dénominateur, et les **coefficients** de l'équation en **exposants** (concentrations en $\pu{mol.L-1}$, sans unité dans le calcul). Le deuxième choix inverse produits et réactifs ; le troisième fait des sommes au lieu de produits ; le dernier oublie les exposants. Le solvant (l'eau) et les solides n'apparaissent pas dans $Q_r$. $Q_r$ change au cours de la réaction, puisque les concentrations changent.

## quotient-constante · single
Quelle est la différence entre le quotient de réaction $Q_r$ et la constante d'équilibre $K$ ?

- [x] $Q_r$ varie au cours de la réaction ; $K$ est sa valeur à l'équilibre, fixée par la température
- [ ] Aucune : ce sont deux noms de la même grandeur, l'un employé en chimie, l'autre en physique
- [ ] $K$ varie au cours de la réaction, alors que $Q_r$ reste constant tant que la température ne change pas
- [ ] $Q_r$ dépend seulement de la température ; $K$ dépend des quantités de réactifs introduites au départ

> $Q_r$ se calcule à n'importe quel instant avec les concentrations du moment : c'est une photographie de l'avancement. À l'équilibre, il prend une valeur particulière, $Q_{r,\text{éq}} = K$, qui ne dépend que de la réaction et de la température, et non des quantités introduites. Comparer $Q_r$ à $K$ indique le sens d'évolution : si $Q_r < K$, le système forme des produits (sens direct) ; si $Q_r > K$, il forme des réactifs (sens inverse) ; si $Q_r = K$, il est à l'équilibre. Un $K$ très grand (supérieur à $10^4$ environ) signale une réaction quasi totale.

## quotient-reaction · single
Pour une réaction de constante d'équilibre $K = 2$, le quotient de réaction initial vaut $Q_{r,i} = 0,5$. Comment le système évolue-t-il ?

- [x] Dans le sens direct, jusqu'à ce que $Q_r = K$
- [ ] Dans le sens inverse
- [ ] Il n'évolue pas
- [ ] Il évolue jusqu'à $Q_r = 0$

> $Q_{r,i} < K$ : le système évolue dans le sens qui augmente $Q_r$, c'est-à-dire qui forme les produits (sens direct), jusqu'à l'équilibre où $Q_r = K$.

## rendement · numeric
Une estérification part de $\pu{0,50 mol}$ d'acide éthanoïque et d'un excès d'éthanol ; on obtient $\pu{0,33 mol}$ d'ester. Quel est le rendement, en pourcentage ?

= 66 ± 1

> Le réactif limitant est l'acide : on pourrait au mieux obtenir $\pu{0,50 mol}$ d'ester. Rendement $= \dfrac{0,33}{0,50} = 0,66$, soit 66 %. L'estérification est limitée ; l'excès d'alcool déplace l'équilibre et augmente le rendement.

## beer-lambert-calcul · numeric
Une solution a une absorbance $A = 0,60$ dans une cuve de $\pu{1,0 cm}$. Le coefficient d'absorption molaire vaut $\varepsilon = \pu{1,2e4 L.mol-1.cm-1}$. Quelle est la concentration, en micromoles par litre ?

= 50 ± 1

> $c = \dfrac{A}{\varepsilon\,\ell} = \dfrac{0,60}{1,2 \times 10^4 \times 1,0} = \pu{5,0e-5 mol.L-1}$, soit $\pu{50 \mu mol.L-1}$. La loi de Beer-Lambert n'est valable que pour des solutions diluées.

## groupe-carbonyle · single
À quelle famille appartient la molécule ci-dessous ?

![formule topologique de la propanone, CH3-CO-CH3](smiles:CC(C)=O)

- [x] Cétone
- [ ] Aldéhyde
- [ ] Alcool
- [ ] Acide carboxylique

> Le groupe carbonyle $\ce{C=O}$ est porté par un atome de carbone lié à deux autres atomes de carbone : c'est une cétone, ici la propanone (l'acétone). Dans un aldéhyde, le groupe carbonyle est en bout de chaîne, lié à un atome d'hydrogène.

## kohlrausch · single
Selon la loi de Kohlrausch, comment varie la conductivité d'une solution diluée de chlorure de sodium quand on double sa concentration ?

- [x] Elle double, car elle est proportionnelle à la concentration des ions
- [ ] Elle est multipliée par quatre, car il y a deux sortes d'ions
- [ ] Elle ne change pas : elle ne dépend que de la nature des ions présents en solution
- [ ] Elle est divisée par deux, car les ions se gênent davantage

> Loi de Kohlrausch : $\sigma = \sum \lambda_i\,[X_i]$, soit ici $\sigma = \left(\lambda_{\ce{Na+}} + \lambda_{\ce{Cl-}}\right) c$. Doubler $c$ double chaque terme, donc la conductivité. C'est ce qui permet un dosage par étalonnage : on trace $\sigma$ en fonction de $c$ pour des solutions connues, puis on lit la concentration inconnue sur la droite. Unités : $\sigma$ en $\pu{S.m-1}$, $\lambda$ en $\pu{S.m2.mol-1}$, concentrations en $\pu{mol.m-3}$ ($\pu{1 mol.L-1} = \pu{1000 mol.m-3}$, piège classique). La loi ne vaut que pour des solutions diluées : au-delà, les ions se gênent, et c'est là qu'elle cesse d'être proportionnelle.
