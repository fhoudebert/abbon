import { describe, expect, it } from 'vitest';
import { applyGreekMark } from './greek';

describe('signes du grec polytonique', () => {
  it('compose esprit puis accent, dans n’importe quel ordre de frappe', () => {
    expect(applyGreekMark(applyGreekMark('α', 'smooth'), 'acute')).toBe('ἄ');
    expect(applyGreekMark(applyGreekMark('α', 'acute'), 'smooth')).toBe('ἄ');
    expect(applyGreekMark('ὁ', 'acute')).toBe('ὅ');
  });

  it('pose le signe sur la dernière lettre seulement', () => {
    expect(applyGreekMark('ανθρωπο', 'smooth')).toBe('ανθρωπὀ');
    expect(applyGreekMark('ψυχη', 'acute')).toBe('ψυχή');
    expect(applyGreekMark('λογο', 'acute')).toBe('λογό');
  });

  it('iota souscrit, circonflexe, tréma, majuscule', () => {
    expect(applyGreekMark(applyGreekMark('τω', 'circumflex'), 'iota')).toBe('τῷ');
    expect(applyGreekMark(applyGreekMark('ω', 'iota'), 'rough')).toBe('ᾡ');
    expect(applyGreekMark(applyGreekMark('ι', 'diaeresis'), 'acute')).toBe('ΐ');
    expect(applyGreekMark('Α', 'smooth')).toBe('Ἀ');
  });

  it('un signe remplace celui de son groupe, et s’enlève si on le répète', () => {
    expect(applyGreekMark('ά', 'grave')).toBe('ὰ');
    expect(applyGreekMark('ἀ', 'rough')).toBe('ἁ');
    expect(applyGreekMark('ά', 'acute')).toBe('α');
    expect(applyGreekMark('ᾧ', 'iota')).toBe('ὧ');
  });

  it('ne touche à rien sans lettre grecque juste avant le curseur', () => {
    expect(applyGreekMark('', 'acute')).toBe('');
    expect(applyGreekMark('λόγος ', 'acute')).toBe('λόγος ');
    expect(applyGreekMark('abc', 'acute')).toBe('abc');
  });
});
