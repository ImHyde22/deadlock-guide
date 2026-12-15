// Sanity checks for diagram specs: run with `node --experimental-strip-types scripts/check-diagrams.mjs [slug...]`.
import { readdirSync, readFileSync } from "node:fs";
const dir = new URL("../src/content/diagrams/", import.meta.url);
const heroes = JSON.parse(readFileSync(new URL("../src/data/heroes.json", import.meta.url), "utf8"));
const only = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && !["index.ts", "types.ts"].includes(f) && (!only.length || only.includes(f.slice(0, -3))));
let bad = 0;
const err = (f, m) => { bad++; console.log(`${f}: ${m}`); };
const inBox = (p) => p[0] >= 0 && p[0] <= 320 && p[1] >= 0 && p[1] <= 200;
const nums = (d) => (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
for (const f of files) {
  const slug = f.slice(0, -3);
  const mod = await import(new URL(f, dir));
  const spec = mod.default;
  const hero = heroes.find((h) => h.slug === slug);
  if (!hero) err(f, "no hero with this slug");
  for (const slot of [1, 2, 3, 4]) {
    const d = spec[slot];
    if (!d) { err(f, `missing slot ${slot}`); continue; }
    if (!d.alt || d.alt.length < 20) err(f, `slot ${slot}: alt too short`);
    if (/—/.test(JSON.stringify(d))) err(f, `slot ${slot}: em dash`);
    if (d.els.length < 3) err(f, `slot ${slot}: fewer than 3 elements`);
    for (const [i, el] of d.els.entries()) {
      const at = `slot ${slot} el ${i} (${el.t})`;
      const wins = [el.win, el.show, el.move?.win, ...(el.hide ?? []), ...(el.dim ?? []).map((x) => x.win)].filter(Boolean);
      for (const w of wins) if (!(w[0] >= 0 && w[1] <= 1 && w[0] < w[1])) err(f, `${at}: bad window ${JSON.stringify(w)}`);
      if (el.time !== undefined && !(el.time >= 0 && el.time <= 1)) err(f, `${at}: bad time`);
      for (const p of [el.at, el.from, el.to].filter((p) => Array.isArray(p))) if (!inBox(p)) err(f, `${at}: point off canvas ${p}`);
      for (const d of [el.path, el.d, el.move?.path].filter(Boolean)) {
        const n = nums(d);
        for (let k = 0; k + 1 < n.length; k += 2) if (!inBox([n[k], n[k + 1]])) { err(f, `${at}: path point off canvas ${n[k]},${n[k + 1]}`); break; }
      }
      if (el.move) {
        const n = nums(el.move.path);
        if (Math.abs(n[0] - el.at[0]) > 1 || Math.abs(n[1] - el.at[1]) > 1) err(f, `${at}: move path does not start at 'at'`);
      }
      if (el.t === "tag" && el.text.split(" ").length > 3) err(f, `${at}: tag longer than 3 words`);
    }
  }
}
console.log(bad ? `${bad} problem(s)` : `ok: ${files.length} file(s)`);
process.exit(bad ? 1 : 0);
