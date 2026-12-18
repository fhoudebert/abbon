# Clavier cyrillique

Dans l'application (**Outils → Clavier cyrillique**) et en page web autonome :
<https://fhoudebert.github.io/abbon/clavier-cyrillique/> (un seul fichier HTML, à enregistrer et ouvrir par
double-clic, hors ligne). Écrire du russe en lettres cyrilliques sans rien installer, puis le coller dans l'éditeur de questions d'Abbon, un
module en Markdown ou un document (**Outils → Clavier cyrillique**). Rien n'est envoyé : tout reste sur l'appareil.

- Les 33 lettres, dans l'ordre de l'alphabet (celui qu'on apprend en premier) ; **⇧** pour les majuscules.
- **´** pose l'accent tonique sur la voyelle qui précède le curseur (*мама* → *ма́ма*) ; le retoucher le retire.
- Dernière rangée : guillemets « », tirets et ponctuation.
- Dans un QCM : `· short · cyrillic-keyboard` (ou `· cloze · cyrillic-keyboard`). Avec `accent-insensitive`,
  l'accent tonique est ignoré, mais « й » et « ё » restent distincts de « и » et « е ».

## Construire la page autonome

`npm run clavier-cyrillique` produit `dist/clavier-cyrillique/clavier-cyrillique.html` (sources :
`tools/clavier-cyrillique`, écran partagé `src/lib/cyrillic/CyrillicWriter.svelte`). Elle se publie sous
`abbon/clavier-cyrillique/index.html` sur fhoudebert.github.io.
