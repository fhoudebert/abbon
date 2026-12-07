/**
 * Dossier des questionnaires publiés sur https://fhoudebert.github.io/abbon/questionnaires/ : range chaque module
 * construit (dist/modules/Abbon-<nom>-<version>.qcm) dans sa rubrique (scripts/modules/rubriques.json), retire les
 * anciennes versions du même module, puis réécrit les pages index.html (catalogue.ts). Les liens des pages
 * correspondent ainsi toujours aux versions des sources (modules/<nom>/module.yaml).
 *
 * Usage : npm run module:build && npm run module:questionnaires -- [dossier, par défaut dist/questionnaires]
 *
 * Le dossier peut être une copie du site déjà publié : seuls les fichiers Abbon-<nom>-*.qcm des modules connus
 * et les pages produites par le catalogue sont remplacés.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeCatalogue } from './catalogue.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));
const RUBRIQUES = JSON.parse(readFileSync(join(root, 'scripts/modules/rubriques.json'), 'utf8')) as Record<string, string[]>;

/** Version déclarée dans modules/<nom>/module.yaml (première ligne `version:` au premier niveau). */
export function sourceVersion(name: string): string {
  const yaml = readFileSync(join(root, 'modules', name, 'module.yaml'), 'utf8');
  const m = /^version:\s*["']?([^\s"'#]+)/m.exec(yaml);
  if (!m) throw new Error(`modules/${name}/module.yaml : version introuvable`);
  return m[1];
}

/** Modules publiables : dossiers de modules/ avec un module.yaml (les dossiers _… sont des ébauches). */
export function sourceModules(): string[] {
  return readdirSync(join(root, 'modules'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_') && existsSync(join(root, 'modules', d.name, 'module.yaml')))
    .map((d) => d.name)
    .sort();
}

/** Fichiers d'un module dans un dossier, toutes versions : Abbon-<nom>-<x.y.z>.qcm (pas Abbon-<nom>-autre-…). */
const versionsOf = (dir: string, name: string) =>
  existsSync(dir)
    ? readdirSync(dir).filter((f) => f.startsWith(`Abbon-${name}-`) && /^\d+\.\d+\.\d+([-+.][\w.]+)?\.qcm$/.test(f.slice(`Abbon-${name}-`.length)))
    : [];

if (process.argv[1] && basename(process.argv[1]).startsWith('questionnaires')) {
  const out = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? join(root, 'dist', 'questionnaires');
  const built = join(root, 'dist', 'modules');
  const placed = new Map<string, string>();
  for (const [rubrique, names] of Object.entries(RUBRIQUES))
    for (const n of names) {
      if (placed.has(n)) throw new Error(`rubriques.json : ${n} est rangé dans ${placed.get(n)} et dans ${rubrique}`);
      placed.set(n, rubrique);
    }
  const errors: string[] = [];
  const unplaced = sourceModules().filter((n) => !placed.has(n));
  for (const n of unplaced) errors.push(`modules/${n} : rubrique absente de scripts/modules/rubriques.json`);
  for (const n of placed.keys()) if (!existsSync(join(root, 'modules', n, 'module.yaml'))) errors.push(`rubriques.json : module ${n} inconnu`);
  for (const [n, rubrique] of placed) {
    if (!existsSync(join(root, 'modules', n, 'module.yaml'))) continue;
    const file = `Abbon-${n}-${sourceVersion(n)}.qcm`;
    if (!existsSync(join(built, file))) errors.push(`dist/modules/${file} absent : lancer npm run module:build`);
  }
  if (errors.length) {
    for (const e of errors) console.error(e);
    process.exit(1);
  }
  const changes: string[] = [];
  for (const [n, rubrique] of placed) {
    const dir = join(out, ...rubrique.split('/'));
    const file = `Abbon-${n}-${sourceVersion(n)}.qcm`;
    // Anciennes versions : ici ou rangées ailleurs avant un changement de rubrique.
    for (const r of Object.keys(RUBRIQUES)) {
      const d = join(out, ...r.split('/'));
      for (const old of versionsOf(d, n))
        if (old !== file || d !== dir) {
          rmSync(join(d, old));
          changes.push(`  - ${r}/${old}`);
        }
    }
    mkdirSync(dir, { recursive: true });
    const had = existsSync(join(dir, file));
    copyFileSync(join(built, file), join(dir, file));
    if (!had) changes.push(`  + ${rubrique}/${file}`);
  }
  const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const r = writeCatalogue(out, 'Abbon — questionnaires', date);
  console.log(`Questionnaires : ${r.files} fichier(s), ${r.questions} questions, ${r.written} page(s) index → ${out}`);
  for (const c of changes) console.log(c);
  for (const s of r.skipped) console.warn(`  ${s} écrit à la main : laissé intact`);
  for (const f of r.stray) console.warn(`  ${f} : ni .qcm ni index.html, ignoré`);
}
