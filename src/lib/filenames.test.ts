import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Windows et macOS ne distinguent pas majuscules et minuscules dans les noms de fichiers : deux fichiers qui ne
 * diffèrent que par la casse s'y confondent. Un composant « Clavier.svelte » et un module « clavier.svelte.ts »
 * se confondent aussi à l'import (« ./clavier.svelte » désigne alors le composant) : la construction échoue sur
 * ces systèmes alors qu'elle passe sous Linux.
 */
function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
}

describe('noms de fichiers', () => {
  it('aucun conflit de casse, ni entre fichiers ni entre imports (X.svelte et x.svelte.ts)', () => {
    const byKey = new Map<string, string[]>();
    for (const f of files('src')) {
      const key = f.replace(/\.svelte\.(ts|js)$/, '.svelte').toLowerCase();
      byKey.set(key, [...(byKey.get(key) ?? []), f]);
    }
    expect([...byKey.values()].filter((v) => v.length > 1)).toEqual([]);
  });
});
