## Opérations sur les inégalités

Soit $a < b$.

- Ajouter ou soustraire le même réel $c$ conserve l'ordre : $a + c < b + c$.
- Multiplier ou diviser par $c > 0$ conserve l'ordre ; par $c < 0$, **il le renverse** : $ac > bc$.
- Pour $a$ et $b$ **positifs** : $a \leq b \iff a^2 \leq b^2 \iff \sqrt{a} \leq \sqrt{b}$.
- Pour $0 < a \leq b$ : $\dfrac{1}{a} \geq \dfrac{1}{b}$ (l'inverse renverse l'ordre pour deux nombres de **même signe**).
- Fonctions croissantes : $e^a \leq e^b \iff a \leq b$ ; $\ln a \leq \ln b \iff a \leq b$ (pour $a, b > 0$).

## Coefficient négatif

Si $a < 0$ : $ax \leq b \iff x \geq \dfrac{b}{a}$. Exemple : $-3x \leq 12 \iff x \geq -4$.

## Valeur absolue

$$|x| = \begin{cases} x & \text{si } x \geq 0 \\ -x & \text{si } x \leq 0 \end{cases}$$

C'est la distance de $x$ à $0$ ; on a $|x| \geq 0$ et $|x| = \sqrt{x^2}$.

| Condition (avec $a \geq 0$) | Équivalent |
| --- | --- |
| $\lvert x\rvert = a$ | $x = a$ ou $x = -a$ |
| $\lvert x\rvert \leq a$ | $-a \leq x \leq a$ |
| $\lvert x\rvert \geq a$ | $x \leq -a$ ou $x \geq a$ |
| $\lvert x\rvert < a$ (avec $a > 0$) | $-a < x < a$ |
| $\lvert x\rvert > a$ (avec $a > 0$) | $x < -a$ ou $x > a$ |
| $\lvert ax + b\rvert = c$ (avec $c \geq 0$) | $ax + b = c$ ou $ax + b = -c$ |
| $\lvert x - a\rvert \leq r$ | $a - r \leq x \leq a + r$ |

Propriétés : $|xy| = |x|\,|y|$ ; $\left|\dfrac{x}{y}\right| = \dfrac{|x|}{|y|}$ ; $|-x| = |x|$ ; **inégalité triangulaire** $|x + y| \leq |x| + |y|$.

## Pièges à éviter

- Oublier de renverser le sens en divisant par un nombre négatif.
- Multiplier par $x$ une inégalité sans connaître le signe de $x$ (cas de $\dfrac{1}{x} \geq 2$ : séparer $x > 0$ et $x < 0$).
- Écrire « et » à la place de « ou » pour $|x| \geq a$.
- Oublier l'ensemble de définition avec $\ln$ ou une racine.
