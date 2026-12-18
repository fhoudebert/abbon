import { describe, expect, it } from 'vitest';
import { applyAccent, LATIN_ACCENTS, LATIN_DIRECT, LATIN_MORE, LATIN_PUNCT, LATIN_ROWS, upperOf } from './latin';

const M = Object.fromEntries(LATIN_ACCENTS.map((a) => [a.face, a.mark])) as Record<string, string>;

describe('clavier latin', () => {
  it('compte 26 lettres AZERTY, sans répétition', () => {
    const letters = [...LATIN_ROWS.join('')];
    expect(letters).toHaveLength(26);
    expect(new Set(letters).size).toBe(26);
  });
  it('propose dix accents et des lettres spéciales', () => {
    expect(LATIN_ACCENTS).toHaveLength(10);
    expect([...LATIN_DIRECT, ...LATIN_MORE].length).toBeGreaterThanOrEqual(20);
  });
  it('offre la ponctuation d’une phrase (apostrophe, ? !, virgule, point)', () => {
    for (const c of "’,.?!") expect(LATIN_PUNCT).toContain(c);
  });
  it.each([
    ['a', '`', 'à'],
    ['e', '´', 'é'],
    ['u', '^', 'û'],
    ['e', '¨', 'ë'],
    ['n', '~', 'ñ'],
    ['c', '¸', 'ç'],
    ['e', 'ˇ', 'ě'],
    ['a', '˚', 'å'],
    ['a', '˛', 'ą'],
    ['o', '¯', 'ō'],
    ['E', '´', 'É'],
    ['mari', '´', 'marí'],
  ] as const)('%s + %s → %s', (from, accent, to) => {
    expect(applyAccent(from, M[accent])).toBe(to);
  });
  it('remplace ou retire un accent déjà posé', () => {
    expect(applyAccent('é', M['`'])).toBe('è');
    expect(applyAccent('é', M['´'])).toBe('e');
    expect(applyAccent('ê', M['´'])).toBe('ế');
  });
  it('ne change rien quand la combinaison n’existe pas', () => {
    expect(applyAccent('', M['´'])).toBe('');
    expect(applyAccent('b', M['¨'])).toBe('b');
    expect(applyAccent('mot ', M['´'])).toBe('mot ');
  });
  it('majuscules : ß donne ẞ', () => {
    expect(upperOf('é')).toBe('É');
    expect(upperOf('œ')).toBe('Œ');
    expect(upperOf('ß')).toBe('ẞ');
  });
});
