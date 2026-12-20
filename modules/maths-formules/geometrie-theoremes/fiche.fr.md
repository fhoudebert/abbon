## Les dix théorèmes

| Théorème | Énoncé |
| --- | --- |
| Pythagore | $ABC$ rectangle en $B$ : $AC^2 = AB^2 + BC^2$ |
| Thalès | $(BC) \parallel (DE)$ : $\dfrac{AB}{AD} = \dfrac{AC}{AE} = \dfrac{BC}{DE}$ |
| Réciproque de Pythagore | $AC^2 = AB^2 + BC^2$ $\Rightarrow$ $ABC$ rectangle en $B$ |
| Réciproque de Thalès | $B \in [AD]$, $C \in [AE]$, $\dfrac{AB}{AD} = \dfrac{AC}{AE}$ $\Rightarrow$ $(BC) \parallel (DE)$ |
| Médiatrice | $P$ sur la médiatrice de $[AB]$ $\Rightarrow$ $PA = PB$ |
| Bissectrice interne | $\dfrac{BD}{DC} = \dfrac{AB}{AC}$ |
| Al-Kashi | $a^2 = b^2 + c^2 - 2bc\cos\widehat{A}$ |
| Somme des angles | $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$ |
| Angles alternes-internes | droites parallèles $\Rightarrow$ angles égaux |
| Angle inscrit | $\widehat{ACB} = \dfrac{1}{2}\,\widehat{AOB}$ |

![Triangle ABC rectangle en B, avec les côtés a égal à BC, b égal à AC (hypoténuse) et c égal à AB](figures/pythagore.svg)

![Triangle ADE avec B sur le côté AD et C sur le côté AE, la droite BC étant parallèle à DE](figures/thales.svg)

![Triangle ABC avec l'angle en A marqué, a égal à BC, b égal à AC et c égal à AB](figures/alkashi.svg)

![Cercle de centre O avec trois points A, B et C sur le cercle ; l'angle inscrit en C et l'angle au centre en O interceptent le même arc AB](figures/angle-inscrit.svg)

## Quel théorème choisir ?

- **Calculer** une longueur dans un triangle rectangle : Pythagore. **Prouver** qu'un triangle est rectangle : sa réciproque.
- **Calculer** une longueur avec deux droites parallèles : Thalès. **Prouver** un parallélisme : sa réciproque.
- Triangle quelconque, deux côtés et l'angle compris (ou trois côtés) : Al-Kashi.
- Al-Kashi avec $\widehat{A} = 90^\circ$ redonne Pythagore, car $\cos 90^\circ = 0$.

## Pièges

- L'hypoténuse est le côté **opposé** à l'angle droit, et le plus long.
- Dans Thalès, les rapports se lisent depuis le sommet $A$ : $AB$ avec $AD$, $AC$ avec $AE$.
- Dans Al-Kashi, l'angle est celui **compris** entre les deux côtés du produit.
- Angle inscrit : moitié de l'angle au centre, et non l'inverse.
