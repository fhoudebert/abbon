/**
 * Tons du pinyin : pose l'accent sur la bonne voyelle de la syllabe qui précède le curseur.
 * Règle : « a » ou « e » portent l'accent ; dans « ou », c'est le « o » ; sinon la dernière voyelle.
 * Le ton 0 (neutre) retire l'accent. Le tréma de « ü » est conservé.
 */
export type PinyinTone = 0 | 1 | 2 | 3 | 4;

const MARKS = ['', '\u0304', '\u0301', '\u030C', '\u0300'];
const TONE_MARKS = /[\u0304\u0301\u030C\u0300]/g;
const bare = (s: string) => s.normalize('NFD').replace(TONE_MARKS, '').normalize('NFC');
/** Dernier groupe de voyelles, suivi au plus de la fin de syllabe (n, ng, r). */
const SYLLABLE = /([aeiouü]+)((?:ng|n|r)?)$/i;

export function applyPinyinTone(before: string, tone: PinyinTone): string {
  const text = before.normalize('NFC');
  const plain = bare(text);
  const m = SYLLABLE.exec(plain);
  if (!m) return before;
  const [, vowels] = m;
  const lower = vowels.toLowerCase();
  let at = lower.search(/[ae]/);
  if (at < 0) at = lower.indexOf('ou');
  if (at < 0) at = vowels.length - 1;
  const marked = [...vowels].map((v, i) => (i === at ? (v + MARKS[tone]).normalize('NFC') : v)).join('');
  // Une voyelle accentuée reste un seul caractère en NFC : les positions valent pour `text` et `plain`.
  return text.slice(0, m.index) + marked + text.slice(m.index + vowels.length);
}
