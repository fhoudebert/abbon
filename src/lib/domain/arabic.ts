/**
 * Clavier arabe : lettres dans l'ordre de l'alphabet (hijâ'î), hamza et formes voisines, voyelles brèves et
 * signes. Les lettres se saisissent isolées : l'affichage les relie tout seul. Les voyelles brèves sont des
 * signes combinants posés après la lettre.
 */
export const ARABIC_ROWS = ['ابتثجحخ', 'دذرزسشص', 'ضطظعغفق', 'كلمنهوي'] as const;
/** Hamza, alef avec hamza ou madda, hamza sur wâw et sur yâ', tâ' marbûta, alef maqsûra. */
export const ARABIC_EXTRA = 'ءأإآؤئةى';
/** Voyelles brèves et signes : fatha, damma, kasra, sukûn, chadda, puis les trois tanwîn. */
export const ARABIC_MARKS = ['\u064E', '\u064F', '\u0650', '\u0652', '\u0651', '\u064B', '\u064C', '\u064D'] as const;

/** Le signe est affiché sur un cercle pointillé pour rester visible sur la touche. */
export const markKey = (m: string) => `\u25CC${m}`;

/**
 * Efface la dernière lettre avec toutes ses voyelles et signes d'un seul coup (le dernier « caractère »
 * que voit l'utilisateur), et non un signe après l'autre.
 */
export function deleteLastCluster(before: string): string {
  if (!before) return before;
  const seg = new Intl.Segmenter('ar', { granularity: 'grapheme' });
  let last = 0;
  for (const s of seg.segment(before)) last = s.index;
  return before.slice(0, last);
}
