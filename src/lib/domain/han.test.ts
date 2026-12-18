import { describe, expect, it } from 'vitest';
import { cjkLang, dirOf, scriptOf, splitCjk } from './han';
import { normalizeText, parseNumber } from './typed';

describe('chinois et japonais', () => {
  it('lit l’écriture déclarée dans les étiquettes', () => {
    expect(scriptOf(['chinois', 'script:cn'])).toBe('cn');
    expect(scriptOf(['script:ja'])).toBe('ja');
    expect(scriptOf(['grec'])).toBeUndefined();
  });
  it('des caractères seuls suivent la déclaration, sinon sont pris pour du chinois', () => {
    expect(cjkLang('日本', 'ja')).toBe('ja');
    expect(cjkLang('中国', 'cn')).toBe('zh-Hans');
    expect(cjkLang('中国')).toBe('zh-Hans');
  });
  it('reconnaît le japonais à ses kana', () => {
    expect(splitCjk('Lisez 日本の山。 ici')).toEqual([{ text: 'Lisez ' }, { text: '日本の山。', lang: 'ja' }, { text: ' ici' }]);
    expect(cjkLang('コーヒー')).toBe('ja');
  });
  it('ignorer les accents ne touche pas aux signes des kana', () => {
    expect(normalizeText('がぎぱ Éé', false, true)).toBe('がぎぱ ee');
  });
  it('laisse le latin intact et ne perd aucun caractère', () => {
    expect(splitCjk('nǐ hǎo', 'cn')).toEqual([{ text: 'nǐ hǎo' }]);
    const s = '二十三 = 2 × 10 + 3，好';
    expect(splitCjk(s).map((p) => p.text).join('')).toBe(s);
  });
  it('reconnaît l’arabe, l’isole de la phrase et le met de droite à gauche', () => {
    expect(cjkLang('كتاب')).toBe('ar');
    expect(cjkLang('كتاب', 'ar')).toBe('ar');
    expect(dirOf('ar')).toBe('rtl');
    expect(dirOf('ja')).toBeUndefined();
    expect(splitCjk('Que signifie كِتَاب ? Et مَدْرَسَة، non.')).toEqual([
      { text: 'Que signifie ' },
      { text: 'كِتَاب', lang: 'ar' },
      { text: ' ? Et ' },
      { text: 'مَدْرَسَة،', lang: 'ar' },
      { text: ' non.' },
    ]);
  });
  it('ne perd aucun caractère arabe', () => {
    const s = 'الْعَرَبِيَّةُ لُغَةٌ';
    expect(splitCjk(s, 'ar').map((p) => p.text).join('')).toBe(s);
  });
  it('arabe : voyelles brèves ignorées, hamza, tatwil et chiffres', () => {
    expect(normalizeText('كَتَبَ', false, true)).toBe(normalizeText('كتب'));
    expect(normalizeText('كَتَبَ')).not.toBe(normalizeText('كتب'));
    expect(normalizeText('أ إ آ ئ ؤ', false, true)).toBe('أ إ آ ئ ؤ');
    expect(normalizeText('أَ', false, true)).not.toBe(normalizeText('ا', false, true));
    expect(normalizeText('كـتـاب')).toBe(normalizeText('كتاب'));
    expect(normalizeText('٣ ۳')).toBe('3 3');
    expect(parseNumber('٣')).toBe(3);
    expect(parseNumber('١٢٫٥')).toBe(12.5);
  });
});
