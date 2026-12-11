#!/usr/bin/env node
// Delete review pictures that no mockup page uses, so pages keep every picture they show.
//
//   node scripts/mockup-kit/prune-images.mjs <review folder> [more folders] [--apply]
//
// Without --apply it only lists what it would delete (dry run).
// "Used" = named by any .html / .js / .css file anywhere under _planning/reviews (so an
// AllLabs page that shows ../MG7_X/screenshots/a.png keeps it). A bare file name such as
// "r1_u5_watch_far.png" (pages often build "img/" + name in a script) keeps every file with that
// name in the page's own folder tree. Only files inside the folders you name are ever deleted.
// After deleting it checks every page again and fails (exit 1) if any picture a page names is missing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const REVIEWS = path.resolve(here, '../../src/pages/math-levels/_planning/reviews');
const IMG = /\.(png|jpe?g|gif|webp)$/i;
const REF = /[\w%.\-\/]*?[\w%\-]+\.(?:png|jpe?g|gif|webp)/gi;
const PAGE = /\.(html?|js|mjs|css)$/i;

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const targets = args.filter(a => !a.startsWith('--')).map(a => path.resolve(fs.existsSync(a) ? a : path.join(REVIEWS, a)));
if (!targets.length) { console.error('Name at least one review folder.'); process.exit(2); }
for (const t of targets) {
  if (!fs.existsSync(t) || !t.startsWith(REVIEWS + path.sep)) { console.error(`Not a folder under _planning/reviews: ${t}`); process.exit(2); }
}

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(p)) : [p];
});

function scan() {
  const all = walk(REVIEWS);
  const pages = all.filter(f => PAGE.test(f));
  const images = all.filter(f => IMG.test(f));
  const keep = new Set();
  const missing = [];
  for (const page of pages) {
    const dir = path.dirname(page);
    const text = fs.readFileSync(page, 'utf8');
    for (const raw of new Set(text.match(REF) || [])) {
      if (/^https?:|^data:/i.test(raw)) continue;
      const ref = decodeURIComponent(raw.replace(/^\.\//, ''));
      if (ref.includes('/')) {
        const p = ref.startsWith('/') ? path.join(REVIEWS, ref) : path.resolve(dir, ref);
        if (fs.existsSync(p)) { keep.add(p); continue; }
      }
      // bare name (or a path built in code): keep same-named files in this page's folder tree
      const base = path.basename(ref);
      const hits = images.filter(f => path.basename(f) === base && f.startsWith(dir + path.sep));
      hits.forEach(h => keep.add(h));
      if (!hits.length) missing.push(`${path.relative(REVIEWS, page)} → ${raw}`);
    }
  }
  return { images, keep, missing };
}

const before = scan();
const doomed = before.images.filter(f => targets.some(t => f.startsWith(t + path.sep)) && !before.keep.has(f));
const kept = before.images.filter(f => targets.some(t => f.startsWith(t + path.sep)) && before.keep.has(f));
const mb = fs => (fs.reduce((s, f) => s + fs_size(f), 0) / 1048576).toFixed(1);
function fs_size(f) { return fs.statSync(f).size; }

console.log(`${apply ? 'Deleting' : 'Would delete'} ${doomed.length} pictures (${mb(doomed)} MB); keeping ${kept.length} that pages use:`);
kept.forEach(f => console.log('  keep  ' + path.relative(REVIEWS, f)));
if (!apply) doomed.forEach(f => console.log('  del   ' + path.relative(REVIEWS, f)));

if (apply) {
  doomed.forEach(f => fs.unlinkSync(f));
  // remove folders left empty
  const dirs = targets.flatMap(t => walk(t).map(f => path.dirname(f)).concat(t));
  const allDirs = targets.flatMap(function rec(d) {
    return fs.readdirSync(d, { withFileTypes: true }).filter(e => e.isDirectory()).flatMap(e => [...rec(path.join(d, e.name)), path.join(d, e.name)]);
  });
  void dirs;
  for (const d of allDirs) if (fs.existsSync(d) && fs.readdirSync(d).length === 0) fs.rmdirSync(d);
}

// Check pages: every picture a page names must exist.
const after = scan();
const broken = after.missing.filter(m => !before.missing.includes(m));
if (before.missing.length) {
  console.log(`\nAlready missing before this run (${before.missing.length}), not caused by it:`);
  before.missing.forEach(m => console.log('  ' + m));
}
if (broken.length) {
  console.log(`\nBROKEN by this run (${broken.length}):`);
  broken.forEach(m => console.log('  ' + m));
  process.exit(1);
}
console.log(`\nPage check: no picture link broken by this run.`);
