/**
 * Passages en chinois, en japonais ou en arabe dans un texte en une autre langue : on les isole pour leur
 * donner le bon `lang` (et, pour l'arabe, le sens de lecture de droite à gauche). Sans cela, un appareil peut
 * dessiner les caractères Han avec les formes de l'autre écriture (unification Han d'Unicode), et la
 * ponctuation d'un mot arabe dans une phrase française peut se retrouver du mauvais côté.
 * L'écriture d'un QCM se déclare dans son en-tête (« script: cn », « script: ja » ou « script: ar »),
 * conservée sous forme d'étiquette « script:cn », « script:ja » ou « script:ar ».
 * Sans déclaration : l'arabe se reconnaît à ses lettres, des kana signalent du japonais, des caractères Han
 * seuls sont pris pour du chinois.
 */
export const SCRIPTS = ['cn', 'ja', 'ar'] as const;
export type Script = (typeof SCRIPTS)[number];
export type CjkLang = 'zh-Hans' | 'ja' | 'ar';

export const scriptOf = (tags: readonly string[] | null | undefined): Script | undefined =>
  SCRIPTS.find((s) => tags?.includes(`script:${s}`));

const KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
const HANGUL = /\p{Script=Hangul}/u;
const ARABIC = /\p{Script=Arabic}/u;
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const CJK_CHAR = '\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}';
/** Ponctuation arabe (virgule, point-virgule, point d'interrogation) : hors du bloc Arabic pour Unicode. */
const AR_PUNCT = '\\u060C\\u061B\\u061F';
/** Un passage chinois ou japonais (avec sa ponctuation pleine chasse), ou arabe (avec ses signes). */
const RUN = new RegExp(
  `([${CJK_CHAR}](?:[${CJK_CHAR}ー々\\u3000-\\u303F\\uFF00-\\uFF65]*)|\\p{Script=Arabic}[\\p{Script=Arabic}\\p{M}${AR_PUNCT}\\u200C\\u200D]*(?:\\s+\\p{Script=Arabic}[\\p{Script=Arabic}\\p{M}${AR_PUNCT}\\u200C\\u200D]*)*)`,
  'gu',
);

/** Langue du chinois ou du japonais de `s`, ou rien s'il n'y en a pas. */
function cjkOnly(s: string, script?: Script): 'zh-Hans' | 'ja' | undefined {
  if (!CJK.test(s) || HANGUL.test(s)) return undefined;
  if (script === 'ja') return 'ja';
  if (script === 'cn') return 'zh-Hans';
  return KANA.test(s) ? 'ja' : 'zh-Hans';
}

/** Langue à donner à `s` : l'arabe (déclaré ou reconnu), sinon le chinois ou le japonais ; rien sinon. */
export function cjkLang(s: string, script?: Script): CjkLang | undefined {
  if (script === 'ar') return ARABIC.test(s) ? 'ar' : cjkOnly(s);
  return cjkOnly(s, script) ?? (ARABIC.test(s) ? 'ar' : undefined);
}

/** Sens d'écriture d'un champ de saisie dont la réponse est dans cette langue. */
export const dirOf = (lang: CjkLang | undefined): 'rtl' | undefined => (lang === 'ar' ? 'rtl' : undefined);

export function splitCjk(s: string, script?: Script): { text: string; lang?: CjkLang }[] {
  if (!cjkLang(s, script)) return [{ text: s }];
  const east = cjkOnly(s, script);
  // Avec un groupe capturant, les passages repérés occupent les rangs impairs.
  return s
    .split(RUN)
    .map((text, i): { text: string; lang?: CjkLang } => {
      if (i % 2 === 0) return { text };
      return { text, lang: ARABIC.test(text) ? 'ar' : east };
    })
    .filter((p) => p.text !== '');
}
