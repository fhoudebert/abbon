---
id: matiere-01
title: { fr: "Constitution et transformations de la matière : les bases" }
description: { fr: "Équivalence, Beer-Lambert, pH, Brønsted, équilibre, estérification et esters, groupe carbonyle, décroissance radioactive, gaz parfaits, densité d'un médicament, antiacide" }
level: bases
tags: [chimie, bac, prog-2019]
---

## titrage-relation · single
On titre une espèce A par une espèce B selon la réaction $\ce{aA + bB -> cC + dD}$. À l'équivalence, quelle relation lie la quantité $n_A$ de A initialement présente et la quantité $n_B$ de B versée ?

- [x] $\dfrac{n_A}{a} = \dfrac{n_B}{b}$
- [ ] $a\,n_A = b\,n_B$
- [ ] $n_A = n_B$
- [ ] $\dfrac{n_A}{b} = \dfrac{n_B}{a}$

> À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques : ils sont entièrement consommés tous les deux. Avec $n_A = C_A V_A$ et $n_B = C_B V_E$, on en tire $C_A = \dfrac{a\,C_B\,V_E}{b\,V_A}$. L'égalité $n_A = n_B$ n'est vraie que si $a = b$.

## titrage-calcul · numeric
On titre $\pu{20,0 mL}$ d'acide chlorhydrique par une solution d'hydroxyde de sodium à $\pu{0,10 mol.L-1}$. L'équivalence est atteinte pour $\pu{15,0 mL}$ versés. Quelle est la concentration de l'acide, en mol·L⁻¹ ?

= 0,075 ± 0,001 mol·L⁻¹

> La réaction support $\ce{H3O+ + HO- -> 2 H2O}$ a des coefficients égaux à 1 : à l'équivalence, $C_A V_A = C_B V_E$, donc $C_A = \dfrac{0,10 \times 15,0}{20,0} = \pu{0,075 mol.L-1}$. Les volumes peuvent rester en millilitres : ils apparaissent dans un rapport.

## beer-lambert · single
Quelle relation exprime la loi de Beer-Lambert ($A$ absorbance, $\varepsilon$ coefficient d'absorption molaire, $\ell$ épaisseur traversée, $c$ concentration) ?

- [x] $A = \varepsilon\,\ell\,c$
- [ ] $A = \dfrac{\varepsilon\,c}{\ell}$
- [ ] $A = \varepsilon\,\ell + c$
- [ ] $A = \log c$

> L'absorbance est proportionnelle à la concentration, pour une solution assez diluée et une longueur d'onde donnée. C'est le principe du dosage par étalonnage : on trace la droite $A = k\,c$ à partir de solutions de concentrations connues, puis on y lit la concentration inconnue.

## ph-definition · single
Quelle relation lie le pH d'une solution aqueuse diluée à la concentration en ions oxonium ?

- [x] $\mathrm{pH} = -\log\dfrac{[\ce{H3O+}]}{c^\circ}$, avec $c^\circ = \pu{1 mol.L-1}$
- [ ] $\mathrm{pH} = [\ce{H3O+}]$
- [ ] $\mathrm{pH} = \log [\ce{H3O+}]$
- [ ] $\mathrm{pH} = \dfrac{1}{[\ce{H3O+}]}$

> Le logarithme décimal ramène des concentrations très différentes à une échelle simple. Le signe moins rend le pH positif, car la concentration est inférieure à $\pu{1 mol.L-1}$. Réciproquement, $[\ce{H3O+}] = c^\circ \times 10^{-\mathrm{pH}}$.

## ph-concentration · single
Une solution aqueuse a un pH égal à 2,0. Quelle est sa concentration en ions oxonium ?

- [x] $\pu{1,0e-2 mol.L-1}$
- [ ] $\pu{2,0 mol.L-1}$
- [ ] $\pu{1,0e2 mol.L-1}$
- [ ] $\pu{1,0e-12 mol.L-1}$

> $[\ce{H3O+}] = 10^{-\mathrm{pH}} = \pu{1,0e-2 mol.L-1}$. $\pu{1,0e-12 mol.L-1}$ est la concentration en ions hydroxyde $\ce{HO-}$ de cette solution à 25 °C, puisque $[\ce{H3O+}] \times [\ce{HO-}] = 10^{-14}$.

## bronsted · single
Selon Brønsted, qu'est-ce qu'un acide ?

- [x] Une espèce capable de céder un proton $\ce{H+}$
- [ ] Une espèce capable de capter un proton $\ce{H+}$
- [ ] Une espèce capable de céder des électrons
- [ ] Une espèce capable de capter des électrons

> Un acide cède un proton, une base le capte : ils forment un couple acide-base, par exemple $\ce{CH3COOH}/\ce{CH3COO-}$. Céder ou capter des électrons définit le réducteur et l'oxydant, en oxydoréduction.

## equilibre · single
Que peut-on dire d'un système chimique à l'équilibre dynamique ?

- [x] Les réactions directe et inverse ont lieu à la même vitesse
- [ ] Les réactions directe et inverse se sont arrêtées
- [ ] Les réactifs ont tous disparu
- [ ] Les concentrations des réactifs et des produits sont égales

> À l'équilibre, les deux réactions continuent, mais se compensent exactement : les concentrations ne varient plus, sans être égales pour autant. Leurs valeurs vérifient $Q_r = K$, la constante d'équilibre.

## esterification · single
Que produit la réaction d'estérification entre un acide carboxylique et un alcool ?

- [x] Un ester et de l'eau
- [ ] Un aldéhyde et du dioxygène
- [ ] Une cétone et du dihydrogène
- [ ] Un alcane et du dioxyde de carbone

> Par exemple, l'acide éthanoïque et l'éthanol donnent l'éthanoate d'éthyle et de l'eau :
>
> $$\begin{gathered}\ce{CH3COOH + C2H5OH}\\ \ce{<=> CH3COOC2H5 + H2O}\end{gathered}$$
>
> La réaction est lente et limitée ; un catalyseur acide l'accélère, et retirer l'eau formée déplace l'équilibre vers l'ester.

## groupe-ester · single
Quel groupe caractéristique porte la molécule ci-dessous ?

![formule topologique de l'éthanoate d'éthyle, CH3-COO-CH2-CH3](smiles:CCOC(C)=O)

- [x] Ester
- [ ] Acide carboxylique
- [ ] Cétone
- [ ] Alcool

> L'atome de carbone doublement lié à un oxygène est aussi lié à un second oxygène, lui-même relié à une chaîne carbonée : c'est le groupe ester $\ce{-COO-}$. Un acide carboxylique porterait $\ce{-COOH}$ (un hydrogène à la place de la chaîne) ; une cétone n'a qu'un oxygène, doublement lié. Cette molécule est l'éthanoate d'éthyle, formé par estérification de l'acide éthanoïque et de l'éthanol.

## groupe-c-o · single
Comment nomme-t-on le groupe d'atomes $\ce{C=O}$, un atome de carbone doublement lié à un atome d'oxygène ?

- [x] Carbonyle
- [ ] Carboxyle
- [ ] Carboxylate
- [ ] Dioxine

> Le groupe **carbonyle** $\ce{C=O}$ caractérise les aldéhydes (en bout de chaîne, lié à un hydrogène) et les cétones (dans la chaîne). Le **carboxyle** $\ce{-COOH}$ ajoute un groupe $\ce{-OH}$ sur le même carbone : c'est le groupe des acides carboxyliques. Le **carboxylate** $\ce{-COO-}$ est l'ion obtenu quand l'acide a cédé son proton, sa base conjuguée. Les **dioxines** ne sont pas un groupe d'atomes, mais une famille de polluants chlorés, issus de combustions.

## ester-definition · single
Qu'est-ce qu'un ester ?

- [x] Un composé dont le groupe $\ce{-COO-}$ relie deux chaînes carbonées, issu d'un acide carboxylique et d'un alcool
- [ ] Le sel d'un acide carboxylique, dont l'hydrogène acide a été remplacé par un ion métallique comme l'ion $\ce{Na+}$
- [ ] Un alcool qui a perdu une molécule d'eau sous l'effet de la chaleur, en présence d'un acide concentré
- [ ] Un composé dont le groupe $\ce{C=O}$, situé en bout de chaîne, est lié à un atome d'hydrogène

> Dans un ester $\ce{R-COO-R'}$, le carbone du groupe carbonyle est lié à un second oxygène, lui-même relié à une autre chaîne $\ce{R'}$. Il se forme par estérification, acide carboxylique + alcool $\rightleftharpoons$ ester + eau ; la réaction inverse est l'hydrolyse. Les esters sont souvent odorants : l'éthanoate de 3-méthylbutyle sent la banane. Les graisses et les huiles sont des triesters du glycérol ; les savons s'obtiennent en les faisant réagir avec de la soude (saponification). Le deuxième leurre décrit un carboxylate de sodium (un sel), le quatrième un aldéhyde.

## decroissance-radioactive · single
L'iode 131, utilisé en médecine nucléaire, a une demi-vie de 8 jours. Quelle fraction des noyaux d'iode 131 d'un échantillon reste-t-il au bout de 24 jours ?

- [x] Un huitième
- [ ] Un tiers
- [ ] Un sixième
- [ ] Aucun : ils ont tous disparu

> 24 jours font trois demi-vies : il reste $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ des noyaux. La loi de décroissance radioactive s'écrit $N(t) = N_0\,e^{-\lambda t}$, avec $\lambda = \dfrac{\ln 2}{t_{1/2}}$ ; l'activité $A = \lambda N$ suit la même loi. La décroissance n'est pas linéaire : la moitié disparaît en 8 jours, mais il en reste toujours, de moins en moins. Chaque désintégration est aléatoire ; la loi est statistique.

## gaz-parfaits · single
Pour appliquer la loi des gaz parfaits, $PV = nRT$ avec $R = \pu{8,314 J.mol-1.K-1}$, dans quelles unités faut-il exprimer la pression, le volume et la température ?

- [x] En pascals, en mètres cubes et en kelvins
- [ ] En bars, en litres et en degrés Celsius
- [ ] En pascals, en litres et en degrés Celsius
- [ ] En hectopascals, en mètres cubes et en degrés Celsius

> Avec $R$ en unités du Système international, il faut $P$ en $\pu{Pa}$, $V$ en $\pu{m3}$, $T$ en $\pu{K}$ ($T = \theta + 273,15$) et $n$ en moles. Exemple : à 20 °C ($\pu{293 K}$) et $\pu{1,013e5 Pa}$, une mole de gaz occupe $V = \dfrac{nRT}{P} \approx \pu{2,4e-2 m3}$, soit 24 L, quel que soit le gaz. Les pièges : $\pu{1 L} = \pu{1e-3 m3}$ et $\pu{1 bar} = \pu{1e5 Pa}$ ; en degrés Celsius, la loi donne n'importe quoi (un volume nul à 0 °C).

## densite-medicament · numeric
Un médicament en solution buvable a une densité de 1,10 et contient 2,0 % en masse de principe actif. Quelle masse de principe actif contient une dose de 10 mL, en milligrammes ?

= 220 ± 2 mg

> Densité 1,10 : la masse volumique vaut $\rho = 1,10 \times \pu{1,00 g.mL-1} = \pu{1,10 g.mL-1}$. La dose de 10 mL pèse donc $m = \rho V = \pu{11,0 g}$, dont 2,0 % de principe actif : $\pu{0,22 g}$, soit $\pu{220 mg}$. Piège : confondre le volume et la masse, ce qui donnerait 200 mg ; la densité n'a pas d'unité, elle compare la masse volumique à celle de l'eau.

## antiacide · single
Pourquoi un médicament antiacide, à base d'hydrogénocarbonate de sodium ou d'hydroxyde de magnésium, soulage-t-il les brûlures d'estomac ?

- [x] Il contient une base qui réagit avec l'acide de l'estomac et fait remonter le pH
- [ ] Il empêche les cellules de l'estomac de fabriquer de l'acide chlorhydrique
- [ ] Il anesthésie la paroi de l'œsophage, qui ne ressent plus la brûlure
- [ ] Il dilue l'acide de l'estomac en y apportant une grande quantité d'eau à chaque prise

> Le suc gastrique contient de l'acide chlorhydrique (pH 1 à 2) ; quand il remonte dans l'œsophage, il le brûle. L'antiacide le neutralise par une réaction acide-base :
>
> $$\ce{HCO3- + H3O+ -> CO2 + 2H2O}$$
>
> d'où le renvoi de dioxyde de carbone après la prise. L'hydroxyde de magnésium réagit de même : $\ce{Mg(OH)2 + 2H3O+ -> Mg^2+ + 4H2O}$. Empêcher la production d'acide est le rôle d'une autre famille de médicaments, les inhibiteurs de la pompe à protons. Diluer ne suffirait pas : il faudrait des litres d'eau pour gagner une unité de pH.
