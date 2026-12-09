# Clavier grec

Écrire du grec ancien (polytonique : esprits, accents, iota souscrit, tréma) sans rien installer, puis le copier
dans un traitement de texte, un courriel ou l'éditeur de questions d'Abbon. Le clavier est dans l'application
(**Outils → Clavier grec**) et en page web autonome : <https://fhoudebert.github.io/abbon/clavier-grec/>
(un seul fichier HTML, à enregistrer et ouvrir par double-clic, hors ligne). Rien n'est envoyé : tout reste
sur l'appareil.

## Utilisation

- Taper les lettres sur le clavier à l'écran (**⇧** pour les majuscules ; σ et ς sont deux touches).
- Les signes diacritiques se posent **après** la lettre : α puis l'esprit doux puis l'accent aigu donne ἄ ;
  ω puis le circonflexe puis le iota souscrit donne ῷ. Toucher de nouveau un signe le retire ; un autre accent
  remplace le précédent.
- **·** (ano teleia, le point-virgule grec en haut) et **’** (apostrophe d'élision) sont sur la dernière ligne.
- **Copier** met le texte dans le presse-papiers ; **Effacer** vide la zone.
- Le clavier physique reste utilisable pour la ponctuation ou les corrections.

## Construire la page autonome

`npm run clavier-grec` produit `dist/clavier-grec/clavier-grec.html` (sources : `tools/clavier-grec`, écran
partagé `src/lib/greek/GreekWriter.svelte`). Elle se publie sous `abbon/clavier-grec/index.html` sur
fhoudebert.github.io, à côté de `abbon/atelier/index.html`.
