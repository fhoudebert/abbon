/**
 * Questions à saisie : « réponse courte » (texte) et « réponse numérique ».
 * Comparaison de la réponse saisie à la réponse attendue, en fonctions pures.
 */
import { sameExpression } from './expr';
import type { ExpectedAnswer, Question } from './types';

/** Questions à réponses à cocher (les autres ont `choices` vide). */
export const hasChoices = (q: Pick<Question, 'type'>) => q.type === 'single' || q.type === 'multiple';

/** Carte recto-verso : réponse déclarée par l'élève après avoir retourné la carte. */
export const FLASH_KNOWN = 'known';
export const FLASH_UNKNOWN = 'unknown';

/** Question à saisie (le recto-verso n'en est pas une : rien n'y est saisi). */
export const isTyped = (q: Pick<Question, 'type'>) =>
  q.type === 'short' || q.type === 'numeric' || q.type === 'cloze' || q.type === 'expression';

/**
 * Retire les signes diacritiques, sauf ceux qui font partie de la lettre : dakuten et handakuten des kana
 * (が ≠ か), brève de « й » et tréma de « ё » en russe (й ≠ и, ё ≠ е), madda et hamza de l'arabe (أ ≠ ا).
 * L'accent tonique russe et les voyelles brèves de l'arabe (fatha, damma, kasra, sukun, chadda, tanwin) sont retirés.
 */
function stripAccents(s: string): string {
  return s.normalize('NFD').replace(/\p{M}/gu, (mark, at: number, all: string) => {
    const base = all[at - 1] ?? '';
    const keep =
      mark === '\u3099' ||
      mark === '\u309A' ||
      (mark === '\u0306' && /[иИ]/.test(base)) ||
      (mark === '\u0308' && /[еЕ]/.test(base)) ||
      // Arabe : madda et hamza (أ إ آ ئ ؤ) sont des lettres, pas des voyelles brèves.
      /[\u0653\u0654\u0655]/.test(mark);
    return keep ? mark : '';
  });
}

/**
 * Texte ramené à une forme comparable : espaces superflus retirés, apostrophes et espaces
 * typographiques unifiés, majuscules ignorées (sauf demande contraire). Les accents comptent, sauf avec
 * `ignoreAccents` : les signes diacritiques sont alors retirés (é, è, ê → e ; ç → c ; œ reste œ ; en grec,
 * esprits, accents et iota souscrit : ὁδός → οδος). Le sigma final ς vaut σ : seule sa place les distingue ;
 * Les signes des kana (dakuten, handakuten) ne sont pas des accents : が reste différent de か. De même
 * « й » et « ё » restent distincts de « и » et « е », et le hamza de l'alef. Le tatwil arabe (ـ) est toujours
 * ignoré, et les chiffres arabo-indiens (٣, ۳) valent les chiffres ordinaires.
 * de même, le bêta bouclé ϐ (éditions françaises, au milieu des mots) vaut β.
 */
export function normalizeText(s: string, caseSensitive = false, ignoreAccents = false): string {
  const t = (ignoreAccents ? stripAccents(s) : s)
    .normalize('NFC')
    .replace(/\u0640/g, '')
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - (d.charCodeAt(0) >= 0x06f0 ? 0x06f0 : 0x0660)))
    .replace(/[‘’ʼ]/g, "'")
    .replace(/[   ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return (caseSensitive ? t : t.toLocaleLowerCase()).replace(/ς/g, 'σ').replace(/ϐ/g, 'β');
}

/**
 * Nombre saisi → valeur, ou null s'il est illisible.
 * Accepte la virgule ou le point décimal, le signe moins typographique, les espaces de milliers
 * et la notation scientifique (« 1,5e3 »).
 */
export function parseNumber(s: string): number | null {
  let t = s
    .trim()
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - (d.charCodeAt(0) >= 0x06f0 ? 0x06f0 : 0x0660)))
    .replace(/\u066B/g, '.')
    .replace(/\u066C/g, '')
    .replace(/[−–]/g, '-')
    .replace(/[\s   ]/g, '')
    .replace(/×10\^?/i, 'e');
  if (t.includes(',') && !t.includes('.')) t = t.replace(',', '.');
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** La réponse saisie est-elle juste ? */
export function matchesExpected(question: Pick<Question, 'type' | 'expected'>, text: string | null | undefined): boolean {
  const e = question.expected;
  if (!e || text == null || !text.trim()) return false;
  if (question.type === 'short') {
    const given = normalizeText(text, e.caseSensitive, e.ignoreAccents);
    return (e.accepted ?? []).some((a) => a.trim() !== '' && normalizeText(a, e.caseSensitive, e.ignoreAccents) === given);
  }
  if (question.type === 'numeric') {
    const n = parseNumber(text);
    if (n === null || typeof e.value !== 'number') return false;
    const tol = Math.max(0, e.tolerance ?? 0);
    // Marge d'arrondi des flottants (0,1 + 0,2 ≠ 0,3).
    const eps = 1e-9 * Math.max(1, Math.abs(e.value), tol);
    return Math.abs(n - e.value) <= tol + eps;
  }
  if (question.type === 'expression') return !!e.latex && sameExpression(e.latex, text, { constant: e.constant });
  return false;
}

/** Nombre écrit dans la langue de l'interface (virgule décimale en français), sans arrondi. */
export const formatNumber = (n: number, lang: string) =>
  new Intl.NumberFormat(lang, { maximumSignificantDigits: 15, useGrouping: false }).format(n);

/** Réponse attendue, lisible : « went / gone », « 9,81 m·s⁻² (± 0,01) ». */
export function expectedText(question: Pick<Question, 'type' | 'expected'>, lang: string): string {
  const e: ExpectedAnswer | null | undefined = question.expected;
  if (!e) return '';
  if (question.type === 'short') return (e.accepted ?? []).filter((a) => a.trim()).join(' / ');
  if (question.type === 'cloze') return (e.gaps ?? []).map((g) => (g.kind === 'select' ? g.accepted.slice(0, 1) : g.accepted).join(' / ')).join(' · ');
  if (question.type === 'numeric' && typeof e.value === 'number') {
    const unit = e.unit ? ` ${e.unit}` : '';
    const tol = e.tolerance ? ` (± ${formatNumber(e.tolerance, lang)})` : '';
    return `${formatNumber(e.value, lang)}${unit}${tol}`;
  }
  // Expression : la source LaTeX (les écrans l'affichent rendue, avec `renderMath`).
  if (question.type === 'expression') return e.latex ? (e.constant ? `${e.latex} + C` : e.latex) : '';
  return '';
}
