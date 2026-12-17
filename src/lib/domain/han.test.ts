import { describe, expect, it } from 'vitest';
import { cjkLang, scriptOf, splitCjk } from './han';
import { normalizeText } from './typed';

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
});
