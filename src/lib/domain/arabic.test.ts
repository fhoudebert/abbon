import { describe, expect, it } from 'vitest';
import { ARABIC_EXTRA, ARABIC_MARKS, ARABIC_ROWS, deleteLastCluster } from './arabic';
import { normalizeText } from './typed';

describe('clavier arabe', () => {
  it('compte les 28 lettres, sans répétition', () => {
    const letters = [...ARABIC_ROWS.join('')];
    expect(letters).toHaveLength(28);
    expect(new Set(letters).size).toBe(28);
  });
  it('propose hamza, formes voisines et huit signes', () => {
    expect([...ARABIC_EXTRA]).toHaveLength(8);
    expect(ARABIC_MARKS).toHaveLength(8);
  });
  it('efface la lettre avec ses voyelles d’un seul coup', () => {
    expect(deleteLastCluster('كَتَبَ')).toBe('كَتَ');
    expect(deleteLastCluster('مَدْرَسَةٌ')).toBe('مَدْرَسَ');
    expect(deleteLastCluster('كتب')).toBe('كت');
    expect(deleteLastCluster('')).toBe('');
  });
  it('l’ordre chadda et voyelle ne change pas la comparaison', () => {
    expect(normalizeText('بَّ')).toBe(normalizeText('بَّ'.replace('\u0651\u064E', '\u064E\u0651')));
  });
});
