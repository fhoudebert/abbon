import { describe, expect, it } from 'vitest';
import { RUSSIAN_ROWS, toggleStress } from './cyrillic';
import { normalizeText } from './typed';

describe('clavier cyrillique', () => {
  it('compte les 33 lettres', () => {
    expect([...RUSSIAN_ROWS.join('')]).toHaveLength(33);
  });
  it('pose et retire l’accent tonique sur une voyelle', () => {
    expect(toggleStress('мама')).toBe('мама\u0301');
    expect(toggleStress('мама\u0301')).toBe('мама');
    expect(toggleStress('мат')).toBe('мат');
    expect(toggleStress('')).toBe('');
  });
  it('« ignorer les accents » retire l’accent tonique mais garde й et ё', () => {
    expect(normalizeText('мама\u0301', false, true)).toBe('мама');
    expect(normalizeText('Йод ёлка', false, true)).toBe('йод ёлка');
    expect(normalizeText('Йод', false, true)).not.toBe(normalizeText('иод', false, true));
  });
});
