// Tab stars check (Mr. Lee 2026-12-16, all labs; shared/units/unitKinds.ts).
//
//   node scripts/check-tab-stars.mjs            (from pel-sr-ims)
//   node scripts/check-tab-stars.mjs --list     (also print every unit's kinds)
//
// Loads every built lab's units/index.ts through Vite (no browser) and checks
// that each unit with requiredBuckets can show tab stars:
//   - every required kind is listed in some Practice tab's `buckets`
//     (otherwise no tab shows its stars: "not on a tab");
//   - every tab with 2+ kinds has a plain name for each one (`bucketNames`).
// Units with no requiredBuckets are listed as "no kinds yet" (no tab stars).
// Exit code 1 when a check fails.
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const list = process.argv.includes("--list");
const labsDir = path.join(root, "src/pages/math-levels");
const indexFiles = [];
for (const level of fs.readdirSync(labsDir)) {
  const lp = path.join(labsDir, level);
  if (!/^M[KGM]\d+$/.test(level) || !fs.statSync(lp).isDirectory()) continue;
  for (const lab of fs.readdirSync(lp)) {
    const f = path.join(lp, lab, "units/index.ts");
    if (fs.existsSync(f)) indexFiles.push({ level, lab, file: f });
  }
}

const server = await createServer({ root, configFile: path.join(root, "vite.config.ts"), server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
let problems = 0;
const noKinds = [];
try {
  const { unitKinds } = await server.ssrLoadModule("/src/pages/math-levels/shared/units/unitKinds.ts");
  for (const { level, lab, file } of indexFiles) {
    const rel = "/" + path.relative(root, file).replace(/\\/g, "/");
    let mod;
    try {
      mod = await server.ssrLoadModule(rel);
    } catch (e) {
      console.log(`?? ${level} ${lab}: could not load (${e.message.split("\n")[0]})`);
      continue;
    }
    for (const u of mod.units ?? []) {
      const kinds = unitKinds(u);
      if (kinds.length === 0) {
        noKinds.push(`${level} ${lab} → ${u.title}`);
        continue;
      }
      for (const k of kinds.filter((k) => k.tabIndex < 0)) {
        problems++;
        console.log(`✗ ${level} ${lab} → ${u.title}: kind "${k.bucket}" is not on a tab (add it to a tab's buckets)`);
      }
      for (const p of u.problems) {
        if (p.optional || !p.buckets || p.buckets.length < 2) continue;
        for (const b of p.buckets.filter((b) => u.requiredBuckets.includes(b) && !p.bucketNames?.[b])) {
          problems++;
          console.log(`✗ ${level} ${lab} → ${u.title} → tab "${p.label}": no plain name for kind "${b}" (add bucketNames)`);
        }
      }
      if (list) {
        console.log(`  ${level} ${lab} → ${u.title}`);
        for (const k of kinds) console.log(`      ${k.tab || "(no tab)"}${k.sharedTab ? " · " + k.name : ""}  [${k.bucket}]`);
      }
    }
  }
} finally {
  await server.close();
}
if (noKinds.length) {
  console.log(`\nNo kinds yet (no tab stars; clean-solve count only), ${noKinds.length} units:`);
  for (const n of noKinds) console.log("  - " + n);
}
console.log(problems ? `\n${problems} problem(s).` : "\nEvery unit with kinds can show tab stars.");
process.exit(problems ? 1 : 0);
