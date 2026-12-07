import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { sourceModules, sourceVersion } from './questionnaires.ts';

const rubriques = JSON.parse(readFileSync(new URL('./rubriques.json', import.meta.url), 'utf8')) as Record<string, string[]>;

describe('rubriques des questionnaires publiés', () => {
  it('range chaque module dans une seule rubrique', () => {
    const placed = Object.values(rubriques).flat();
    expect(new Set(placed).size).toBe(placed.length);
    expect([...placed].sort()).toEqual(sourceModules());
  });

  it('lit la version de module.yaml', () => {
    for (const n of sourceModules()) expect(sourceVersion(n)).toMatch(/^\d+\.\d+\.\d+/);
  });
});
