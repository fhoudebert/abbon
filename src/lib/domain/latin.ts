/**
 * Clavier latin européen : lettres en disposition AZERTY, touches d'accent qui se posent sur la lettre qui précède
 * le curseur (voyelle ou consonne : n + tilde donne ñ, c + cédille donne ç), et lettres spéciales directes.
 * Couvre le français, l'espagnol, le portugais, l'allemand, l'italien, le polonais, le tchèque, les langues
 * scandinaves, etc. Un accent déjà posé se retire en retouchant la même touche.
 */
export const LATIN_ROWS = ['azertyuiop', 'qsdfghjklm', 'wxcvbn'] as const;
/** Lettres et signes directs, comme sur un AZERTY français : é è à ù ç œ, plus ñ, ¿ ¡ et les guillemets. */
export const LATIN_DIRECT = 'éèàùçœñ¿¡«»';
/** Ponctuation courante : apostrophe, virgule, point, ? ! tiret, deux-points, point-virgule. */
export const LATIN_PUNCT = '’,.?!-:;';
/** Autres lettres et symboles (outil de copie). */
export const LATIN_MORE = 'æøåßł€…–·';

/** Signes combinants : grave, aigu, circonflexe, tréma, tilde, caron, rond, cédille, ogonek, macron. */
export const LATIN_ACCENTS = [
  { mark: '\u0300', face: '`' },
  { mark: '\u0301', face: '´' },
  { mark: '\u0302', face: '^' },
  { mark: '\u0308', face: '¨' },
  { mark: '\u0303', face: '~' },
  { mark: '\u030C', face: 'ˇ' },
  { mark: '\u030A', face: '˚' },
  { mark: '\u0327', face: '¸' },
  { mark: '\u0328', face: '˛' },
  { mark: '\u0304', face: '¯' },
] as const;

/** Majuscule d'un signe : « ß » donne « ẞ » (et non « SS »). */
export const upperOf = (c: string) => (c === 'ß' ? 'ẞ' : c.toLocaleUpperCase());

const COMBINING = /[\u0300-\u036F]/;

/**
 * Pose `mark` sur le dernier caractère de `before`, le remplace s'il y a déjà un autre accent, le retire s'il est
 * déjà là. Ne change rien si la combinaison n'existe pas (par exemple une consonne avec un tréma).
 */
export function applyAccent(before: string, mark: string): string {
  if (!before) return before;
  const last = [...before.normalize('NFC')].pop() ?? '';
  const head = before.normalize('NFC').slice(0, -last.length);
  const [base, ...marks] = [...last.normalize('NFD')];
  if (!base || COMBINING.test(base)) return before;
  if (marks.includes(mark)) return head + [base, ...marks.filter((m) => m !== mark)].join('').normalize('NFC');
  const stacked = [base, ...marks, mark].join('').normalize('NFC');
  if ([...stacked].length === 1) return head + stacked;
  const replaced = (base + mark).normalize('NFC');
  return [...replaced].length === 1 ? head + replaced : before;
}
