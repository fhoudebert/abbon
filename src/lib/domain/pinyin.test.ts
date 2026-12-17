import { describe, expect, it } from 'vitest';
import { applyPinyinTone } from './pinyin';

describe('tons du pinyin', () => {
  it.each([
    ['hao', 3, 'hǎo'],
    ['xie', 4, 'xiè'],
    ['gou', 3, 'gǒu'],
    ['gui', 4, 'guì'],
    ['liu', 2, 'liú'],
    ['zhong', 1, 'zhōng'],
    ['nü', 3, 'nǚ'],
    ['nǐhao', 3, 'nǐhǎo'],
    ['Zhong', 1, 'Zhōng'],
  ] as const)('%s + ton %i → %s', (from, tone, to) => {
    expect(applyPinyinTone(from, tone)).toBe(to);
  });
  it('remplace ou retire un ton déjà posé', () => {
    expect(applyPinyinTone('hǎo', 4)).toBe('hào');
    expect(applyPinyinTone('hǎo', 0)).toBe('hao');
    expect(applyPinyinTone('nǚ', 0)).toBe('nü');
  });
  it('ne change rien sans voyelle à la fin', () => {
    expect(applyPinyinTone('', 1)).toBe('');
    expect(applyPinyinTone('ni ', 1)).toBe('ni ');
  });
});
