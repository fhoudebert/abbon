#!/usr/bin/env bash
# Refait les pages index.html du site https://fhoudebert.github.io/abbon/questionnaires/ à partir des sources
# d'Abbon : (1) vérifie et construit les modules, (2) range chaque .qcm à jour dans sa rubrique et retire les
# anciennes versions, (3) réécrit toutes les pages d'index produites par l'outil, (4) contrôle les liens.
# Un index.html écrit à la main est laissé intact (signalé).
#
# Usage : scripts/publier-site.sh [options] <dépôt fhoudebert.github.io>
#   --index-only     ne réécrit que les pages d'index, à partir des .qcm déjà présents sur le site
#   --dry-run        simule sur une copie temporaire : montre ce qui changerait, ne touche à rien
#   --init           crée abbon/questionnaires/ s'il n'existe pas (première publication)
#   --commit "msg"   commit des changements dans le dépôt du site (abbon/ seulement)
#   --push           pousse après le commit (implique --commit "Questionnaires Abbon : mise à jour")
#   --no-check       ne lance pas module:check avant la construction
#   -h, --help       cette aide

# scripts/publier-site.sh --dry-run ../fhoudebert.github.io        # simulation, ne touche à rien
# scripts/publier-site.sh --commit "Questionnaires Abbon" ../fhoudebert.github.io
# scripts/publier-site.sh --push ../fhoudebert.github.io           # commit puis push
# scripts/publier-site.sh --index-only ../fhoudebert.github.io     # pages d'index seules


set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INDEX_ONLY=0; DRY=0; INIT=0; CHECK=1; PUSH=0; MSG=""; SITE=""

usage() { sed -n '2,/^set -euo/p' "${BASH_SOURCE[0]}" | sed '$d' | sed 's/^# \{0,1\}//'; }
die() { echo "Erreur : $*" >&2; exit 1; }

while [ $# -gt 0 ]; do
  case "$1" in
    --index-only) INDEX_ONLY=1 ;;
    --dry-run) DRY=1 ;;
    --init) INIT=1 ;;
    --no-check) CHECK=0 ;;
    --commit) shift; [ $# -gt 0 ] || die "--commit demande un message"; MSG="$1" ;;
    --push) PUSH=1 ;;
    -h|--help) usage; exit 0 ;;
    -*) die "option inconnue : $1 (voir --help)" ;;
    *) [ -z "$SITE" ] || die "un seul dépôt attendu"; SITE="$1" ;;
  esac
  shift
done
[ -n "$SITE" ] || { usage; exit 1; }
[ -d "$SITE" ] || die "dossier introuvable : $SITE"
SITE="$(cd "$SITE" && pwd)"
TARGET="$SITE/abbon/questionnaires"
if [ ! -d "$TARGET" ]; then
  [ "$INIT" = 1 ] || die "$TARGET n'existe pas (première publication ? ajouter --init)"
  [ "$DRY" = 1 ] || mkdir -p "$TARGET"
fi
[ "$PUSH" = 1 ] && [ -z "$MSG" ] && MSG="Questionnaires Abbon : mise à jour"
[ -z "$MSG" ] || [ "$DRY" = 0 ] || die "--commit et --push n'ont pas de sens avec --dry-run"
if [ -n "$MSG" ]; then
  git -C "$SITE" rev-parse --is-inside-work-tree >/dev/null 2>&1 || die "$SITE n'est pas un dépôt git"
fi

cd "$ROOT"
[ -d node_modules ] || { echo "→ npm ci"; npm ci --silent; }

if [ "$INDEX_ONLY" = 0 ]; then
  if [ "$CHECK" = 1 ]; then echo "→ Vérification des modules"; npm run --silent module:check; fi
  echo "→ Construction des modules"
  rm -rf dist/modules
  npm run --silent module:build >/dev/null
fi

WORK="$TARGET"
if [ "$DRY" = 1 ]; then
  TMPD="$(mktemp -d)"; trap 'rm -rf "$TMPD"' EXIT
  WORK="$TMPD/questionnaires"
  mkdir -p "$WORK"
  [ ! -d "$TARGET" ] || cp -a "$TARGET/." "$WORK/"
  echo "→ Simulation sur une copie : $WORK"
fi

echo "→ Contrôle des fichiers .qcm du site"
ABBON_ROOT="$ROOT" INDEX_ONLY="$INDEX_ONLY" node --input-type=module - "$WORK" <<'JS' || die "fichier(s) .qcm illisible(s) : les supprimer ou les remplacer, puis relancer"
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { unzipSync } from 'fflate';
const base = resolve(process.argv[2]);
if (!existsSync(base)) process.exit(0);
const rubr = JSON.parse(readFileSync(join(process.env.ABBON_ROOT, 'scripts/modules/rubriques.json'), 'utf8'));
const known = Object.values(rubr).flat();
const full = process.env.INDEX_ONLY !== '1';
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
let bad = 0;
for (const f of walk(base).filter((f) => f.endsWith('.qcm'))) {
  const name = f.split('/').pop();
  if (full && known.some((k) => name.startsWith(`Abbon-${k}-`))) continue; // remplacé ou retiré par cette exécution
  try { if (!('manifest.json' in unzipSync(readFileSync(f), { filter: (e) => e.name === 'manifest.json' }))) throw new Error('manifest.json absent'); }
  catch (e) { bad++; console.log(`  illisible : ${f.slice(base.length + 1)} (${e.message})`); }
}
process.exit(bad ? 1 : 0);
JS

echo "→ Réécriture des pages d'index"
if [ "$INDEX_ONLY" = 1 ]; then
  npm run --silent module:catalogue -- "$WORK" --titre "Abbon — questionnaires"
else
  npm run --silent module:questionnaires -- "$WORK"
fi

echo "→ Contrôle des liens"
ABBON_ROOT="$ROOT" node --input-type=module - "$WORK" <<'JS'
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
const base = resolve(process.argv[2]);
const rubr = JSON.parse(readFileSync(join(process.env.ABBON_ROOT, 'scripts/modules/rubriques.json'), 'utf8'));
const known = new Set(Object.values(rubr).flat());
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(base);
const pages = files.filter((f) => f.endsWith('index.html'));
let broken = 0;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const m of html.matchAll(/href="([^"#?]+)[^"]*"/g)) {
    const h = decodeURIComponent(m[1]);
    if (/^([a-z]+:|\/\/)/i.test(h)) continue;
    const t = resolve(dirname(p), h);
    const ok = h.endsWith('/') ? existsSync(join(t, 'index.html')) : existsSync(t);
    if (!ok) { broken++; console.log(`  lien cassé : ${p.slice(base.length + 1)} → ${h}`); }
  }
}
const stale = files.map((f) => f.split('/').pop()).filter((n) => /^Abbon-.+-\d+\.\d+\.\d+.*\.qcm$/.test(n))
  .filter((n) => ![...known].some((k) => n.startsWith(`Abbon-${k}-`)));
for (const n of stale) console.log(`  à vérifier : ${n} n'a plus de module source (supprimer à la main si obsolète)`);
const qcm = files.filter((f) => f.endsWith('.qcm')).length;
console.log(`  ${pages.length} page(s) index, ${qcm} fichier(s) .qcm, ${broken} lien(s) cassé(s)`);
process.exit(broken ? 1 : 0);
JS

if [ "$DRY" = 1 ]; then
  echo "→ Changements qui seraient appliqués (site non modifié) :"
  if [ -d "$TARGET" ]; then diff -rq "$TARGET" "$WORK" | sed "s#$TARGET#abbon/questionnaires#g; s#$WORK#abbon/questionnaires#g" || true
  else (cd "$WORK" && find . -type f | sed 's#^\./#Nouveau : abbon/questionnaires/#'); fi
  exit 0
fi

if [ -n "$MSG" ]; then
  git -C "$SITE" add abbon
  if git -C "$SITE" diff --cached --quiet; then echo "→ Rien à valider : le site est déjà à jour."
  else
    git -C "$SITE" commit -q -m "$MSG" -- abbon && echo "→ Commit : $MSG"
    [ "$PUSH" = 0 ] || { git -C "$SITE" push 2>/dev/null || git -C "$SITE" push -u origin HEAD; echo "→ Poussé."; }
  fi
else
  echo "→ État du dépôt du site :"
  if git -C "$SITE" rev-parse --is-inside-work-tree >/dev/null 2>&1; then git -C "$SITE" status --short abbon | sed 's/^/  /'; fi
  echo "Pour valider : relancer avec --commit \"message\" (et --push), ou « git add abbon && git commit »."
fi
