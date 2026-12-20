## Forme trigonométrique

$z = r(\cos\theta + i\sin\theta) = re^{i\theta}$, avec $r = |z| > 0$ et $\theta = \arg z$ (à $2\pi$ près).

Soit $z' = r'(\cos\theta' + i\sin\theta')$ et $z'' = r''(\cos\theta'' + i\sin\theta'')$.

**Produit :**

$$z'z'' = r'r''\big(\cos(\theta' + \theta'') + i\sin(\theta' + \theta'')\big)$$

**Quotient :**

$$\frac{z'}{z''} = \frac{r'}{r''}\big(\cos(\theta' - \theta'') + i\sin(\theta' - \theta'')\big)$$

**Puissances (formule de Moivre)** : pour $n \in \mathbb{Z}$,

$$z^n = r^n\big(\cos(n\theta) + i\sin(n\theta)\big)$$

En mots : produit = modules multipliés et arguments additionnés ; quotient = modules divisés et arguments soustraits ; puissance $n$ = module à la puissance $n$ et argument multiplié par $n$.

## Formules d'Euler

$$e^{i\theta} = \cos\theta + i\sin\theta$$

$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2} \qquad\qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$$

Valeurs à connaître : $e^{i\pi/2} = i$, $e^{i\pi} = -1$, $e^{2i\pi} = 1$.

## Exemples

- $(1 + i)^8 = \left(\sqrt{2}\right)^8 e^{2i\pi} = 16$.
- $\left(\sqrt{3} - i\right)^6 = \left(2e^{-i\pi/6}\right)^6 = 64\,e^{-i\pi} = -64$.
- $\cos^2\theta = \dfrac{e^{2i\theta} + 2 + e^{-2i\theta}}{4} = \dfrac{1 + \cos 2\theta}{2}$.

## Pièges

- $\cos(n\theta) \neq \cos^n\theta$.
- Dans le quotient, on soustrait **numérateur moins dénominateur**.
- Division de $e^{i\theta} - e^{-i\theta}$ par $2i$, pas par $2$.
- $|e^{i\theta}| = 1$ : un argument ne change jamais le module.
