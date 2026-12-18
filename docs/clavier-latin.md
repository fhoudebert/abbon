# Clavier latin et accents

Écrire avec **tous les accents européens** (français, espagnol, portugais, allemand, italien, polonais, tchèque,
langues scandinaves…) sans rien installer, puis le coller dans l'éditeur de questions d'Abbon, un module en
Markdown ou un document (**Outils → Clavier latin et accents**), ou l'utiliser pour répondre à un QCM.
Page web autonome : <https://fhoudebert.github.io/abbon/clavier-accents/> (un seul fichier HTML, hors ligne).
Rien n'est envoyé : tout reste sur l'appareil.

- Les 26 lettres en disposition AZERTY ; **⇧** met la prochaine lettre en majuscule (ß donne ẞ).
- Touches directes : é è à ù ç œ ñ ¿ ¡ « ». Une rangée de ponctuation courante (’ , . ? ! - : ;).
  Outil de copie : æ ø å ß ł € … – ·.
- **Dix accents** qui se posent sur la lettre qui précède (voyelle ou consonne) : grave `` ` ``, aigu ´,
  circonflexe ^, tréma ¨, tilde ~ (ñ, ã, õ), caron ˇ (ě, š, č), rond ˚ (å, ů), cédille ¸ (ç, ş), ogonek ˛ (ą, ę),
  macron ¯ (ā, ō, utile pour le rōmaji).
- Retoucher le même accent le **retire** ; un autre accent **remplace** le premier.
- Dans un QCM : `· short · latin-keyboard` (ou `· cloze · latin-keyboard`). Avec `accent-insensitive`, les accents
  sont ignorés dans la correction.

## Construire la page autonome

`npm run clavier-accents` produit `dist/clavier-accents/clavier-accents.html` (sources `tools/clavier-accents`).
Elle se publie sous `abbon/clavier-accents/index.html` sur fhoudebert.github.io.
