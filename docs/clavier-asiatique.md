# Clavier chinois et japonais

Dans l'application (**Outils → Clavier chinois et japonais**) et en page web autonome :
<https://fhoudebert.github.io/abbon/clavier-asiatique/> (un seul fichier HTML, à enregistrer et ouvrir par
double-clic, hors ligne). Écrire le **pinyin avec ses tons** ou du **japonais en hiragana et katakana** sans rien installer, puis le coller
dans l'éditeur de questions d'Abbon, un module en Markdown ou un document (**Outils → Clavier chinois et
japonais**). Rien n'est envoyé : tout reste sur l'appareil.

## Pinyin

- Taper la syllabe (clavier AZERTY, *ü* à la place du *v*), puis la touche du ton : *ni* + ˇ donne *nǐ*.
  L'accent se pose sur la bonne voyelle (*hǎo*, *gǒu*, *liú*). **·** retire le ton.
- Dernière rangée : apostrophe (*xi'an*), tiret et ponctuation.

## Kana

- Une colonne par consonne, lignes *a, i, u, e, o* ; les boutons **ひらがな** et **カタカナ** changent de syllabaire.
- **゛** ou **゜** après un signe : か → が, は → ぱ ; **小** : や → ゃ, つ → っ ; **ー** allonge la voyelle.
- Dernière rangée : 。、「」？！・～…

## Caractères

Les hanzi et kanji ne sont pas dans ce clavier (trop nombreux) : utiliser la saisie chinoise ou japonaise du
système, puis coller le texte. Dans les QCM, les mêmes claviers servent aux réponses (`· short · pinyin-keyboard`,
`· short · kana-keyboard`, voir `docs/modules.md`).

## Construire la page autonome

`npm run clavier-asiatique` produit `dist/clavier-asiatique/clavier-asiatique.html` (sources :
`tools/clavier-asiatique`, écran partagé `src/lib/asian/AsianWriter.svelte`). Elle se publie sous
`abbon/clavier-asiatique/index.html` sur fhoudebert.github.io, à côté de `abbon/clavier-grec/index.html`.
