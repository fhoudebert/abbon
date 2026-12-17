/**
 * Passages en chinois ou en japonais dans un texte en une autre langue : on les isole pour leur donner
 * le bon `lang`, sans quoi un appareil peut les dessiner avec les formes de l'autre écriture (unification
 * Han d'Unicode). L'écriture du QCM se déclare dans son en-tête (« script: cn » ou « script: ja »),
 * conservé sous forme d'étiquette « script:cn » ou « script:ja ».
 * Sans déclaration : des kana signalent du japonais, des caractères seuls sont pris pour du chinois.
 */
export const SCRIPTS = ['cn', 'ja'] as const;
export type Script = (typeof SCRIPTS)[number];
export type CjkLang = 'zh-Hans' | 'ja';

export const scriptOf = (tags: readonly string[] | null | undefined): Script | undefined =>
  SCRIPTS.find((s) => tags?.includes(`script:${s}`));

const KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
const HANGUL = /\p{Script=Hangul}/u;
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
/** Un passage : commence par un caractère ou un kana, et garde la ponctuation pleine chasse qui suit. */
const RUN = /([\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}](?:[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々\u3000-\u303F\uFF00-\uFF65]*))/gu;

/** Langue des passages de `s`, ou rien s'il n'y a ni chinois ni japonais à baliser. */
export function cjkLang(s: string, script?: Script): CjkLang | undefined {
  if (!CJK.test(s) || HANGUL.test(s)) return undefined;
  if (script) return script === 'ja' ? 'ja' : 'zh-Hans';
  return KANA.test(s) ? 'ja' : 'zh-Hans';
}

export function splitCjk(s: string, script?: Script): { text: string; lang?: CjkLang }[] {
  const lang = cjkLang(s, script);
  if (!lang) return [{ text: s }];
  // Avec un groupe capturant, les passages repérés occupent les rangs impairs.
  return s
    .split(RUN)
    .map((text, i) => (i % 2 === 1 ? { text, lang } : { text }))
    .filter((p) => p.text !== '');
}
