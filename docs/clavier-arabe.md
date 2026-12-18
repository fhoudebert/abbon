# Clavier arabe

Écrire de l'arabe, avec ses voyelles brèves, sans rien installer, puis le coller dans l'éditeur de questions d'Abbon,
un module en Markdown ou un document (**Outils → Clavier arabe**). Rien n'est envoyé : tout reste sur l'appareil.

- Les 28 lettres dans l'ordre de l'alphabet, l'alef à droite. Elles se saisissent isolées : l'affichage les relie.
- Rangée suivante : hamza, alef avec hamza ou madda, hamza sur wâw et sur yâ', tâ' marbûta, alef maqsûra.
- Signes : fatha, damma, kasra, soukoun, chadda et les trois tanwîn, posés après la lettre.
- Le retour arrière efface la lettre **avec** ses signes.
- Dans un QCM : `· short · arabic-keyboard` (ou `· cloze · arabic-keyboard`), avec `script: ar` dans l'en-tête.
  Avec `accent-insensitive`, les voyelles brèves sont ignorées (كَتَبَ = كتب) mais pas le hamza (أ ≠ ا).

## Page web autonome

Le clavier existe aussi en un seul fichier HTML, à enregistrer et ouvrir par double-clic, hors ligne :
<https://fhoudebert.github.io/abbon/clavier-arabe/>. `npm run clavier-arabe` le construit
(`dist/clavier-arabe/clavier-arabe.html`, sources `tools/clavier-arabe`) ; il se publie sous
`abbon/clavier-arabe/index.html` sur fhoudebert.github.io.
