import { describe, expect, it } from 'vitest';
import { applyKanaMark, toKatakana } from './kana';

describe('clavier kana', () => {
  it.each([
    ['か', 'dakuten', 'が'],
    ['が', 'dakuten', 'か'],
    ['ば', 'handakuten', 'ぱ'],
    ['ハ', 'handakuten', 'パ'],
    ['きや', 'small', 'きゃ'],
    ['ツ', 'small', 'ッ'],
    ['ゃ', 'small', 'や'],
    ['な', 'dakuten', 'な'],
    ['', 'small', ''],
  ] as const)('%s + %s → %s', (from, m, to) => {
    expect(applyKanaMark(from, m)).toBe(to);
  });
  it('passe en katakana sans toucher au reste', () => {
    expect(toKatakana('ねこ neko ー')).toBe('ネコ neko ー');
  });
});
