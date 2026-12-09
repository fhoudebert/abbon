/**
 * Signes diacritiques du grec polytonique, posés après la lettre (comme une touche morte inversée) :
 * on tape α, puis l'esprit doux, puis l'accent aigu, et l'on obtient ἄ.
 */

/** Signes combinants Unicode, par groupe : un seul signe de chaque groupe sur une lettre. */
export const GREEK_MARKS = {
  smooth: '̓', // esprit doux ̓
  rough: '̔', // esprit rude ̔
  acute: '́', // accent aigu ́
  grave: '̀', // accent grave ̀
  circumflex: '͂', // accent circonflexe ͂
  iota: 'ͅ', // iota souscrit ͅ
  diaeresis: '̈', // tréma ̈
} as const;

export type GreekMark = keyof typeof GREEK_MARKS;

const GROUPS: readonly (readonly GreekMark[])[] = [['smooth', 'rough'], ['diaeresis'], ['acute', 'grave', 'circumflex'], ['iota']];
const CODE = new Map<string, GreekMark>(Object.entries(GREEK_MARKS).map(([k, v]) => [v, k as GreekMark]));
const IS_MARK = /\p{M}/u;
const IS_GREEK_LETTER = /[Ͱ-Ͽἀ-῿]/u;

/**
 * Pose `mark` sur la dernière lettre grecque de `before` (le texte avant le curseur) et renvoie le texte modifié.
 * Le signe remplace celui de son groupe (un esprit, un accent), ou s'enlève s'il y était déjà ; les signes sont
 * rangés dans l'ordre d'Unicode (esprit, tréma, accent, iota souscrit), pour que le caractère se compose (ἄ, ᾧ).
 * Sans lettre grecque juste avant le curseur, le texte est rendu tel quel.
 */
export function applyGreekMark(before: string, mark: GreekMark): string {
  const d = before.normalize('NFD');
  let i = d.length;
  while (i > 0 && IS_MARK.test(d[i - 1])) i--;
  if (i === 0 || !IS_GREEK_LETTER.test(d[i - 1])) return before;
  const base = d[i - 1];
  const present = new Set([...d.slice(i)].map((c) => CODE.get(c)).filter((m): m is GreekMark => !!m));
  if (present.has(mark)) present.delete(mark);
  else {
    for (const m of GROUPS.find((g) => g.includes(mark)) ?? []) present.delete(m);
    present.add(mark);
  }
  const marks = GROUPS.flat()
    .filter((m) => present.has(m))
    .map((m) => GREEK_MARKS[m])
    .join('');
  return (d.slice(0, i - 1) + base + marks).normalize('NFC');
}
