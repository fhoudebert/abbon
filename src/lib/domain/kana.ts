/**
 * Clavier kana : grille des signes et touches qui modifient le dernier kana saisi (゛, ゜, petit signe).
 * Une seconde frappe de la même touche annule la modification.
 */
export type KanaMark = 'dakuten' | 'handakuten' | 'small';

/** Katakana : même rang que le hiragana, 0x60 plus loin dans Unicode. */
export const toKatakana = (s: string) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const toHiragana = (s: string) => s.replace(/[\u30A1-\u30F6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

const LARGE = 'あいうえおつやゆよわ';
const SMALL = 'ぁぃぅぇぉっゃゅょゎ';
const COMBINING = { dakuten: '\u3099', handakuten: '\u309A' } as const;

function mark(c: string, m: KanaMark): string {
  if (m === 'small') {
    const h = toHiragana(c);
    const other = LARGE.includes(h) ? SMALL[LARGE.indexOf(h)] : SMALL.includes(h) ? LARGE[SMALL.indexOf(h)] : undefined;
    return other ? (h === c ? other : toKatakana(other)) : c;
  }
  const [base, ...rest] = c.normalize('NFD');
  if (rest.join('') === COMBINING[m]) return base;
  const next = (base + COMBINING[m]).normalize('NFC');
  return next.length === 1 ? next : c;
}

export function applyKanaMark(before: string, m: KanaMark): string {
  const last = before.slice(-1);
  return last ? before.slice(0, -1) + mark(last, m) : before;
}
