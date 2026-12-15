// Checks every [text](target) link in hand-written content points at something that exists.
// Usage: node scripts/check-links.mjs
import { readdirSync, readFileSync } from "node:fs";
const root = new URL("../src/", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const items = new Set(JSON.parse(read("data/items.json")).map((i) => i.name.toLowerCase()));
const heroes = new Set(JSON.parse(read("data/heroes.json")).map((h) => h.slug));
const HERO_ANCHORS = new Set(["abilities", "builds", "ability-order", "proven", "matchups", "farming", "mistakes", "stats", "plan"]);

const anchors = {};
for (const f of readdirSync(new URL("content/guide/", root)).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const src = read(`content/guide/${f}`);
  const ids = [...src.matchAll(/\bid: "([^"]+)"/g)].map((m) => m[1]);
  anchors[ids[0]] = new Set([...ids.slice(1), "mistakes"]);
}

const files = [
  ...readdirSync(new URL("content/guide/", root)).map((f) => `content/guide/${f}`),
  ...readdirSync(new URL("content/heroes/", root)).map((f) => `content/heroes/${f}`),
  ...readdirSync(new URL("content/items/", root)).map((f) => `content/items/${f}`),
  "content/rem.ts",
].filter((f) => f.endsWith(".ts"));

let bad = 0;
let count = 0;
for (const f of files) {
  for (const m of read(f).matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    count++;
    const t = m[2];
    let ok = true;
    if (t.startsWith("item:")) ok = items.has(t.slice(5).toLowerCase());
    else if (t.startsWith("hero:")) {
      const [slug, a] = t.slice(5).split("#");
      ok = heroes.has(slug) && (!a || HERO_ANCHORS.has(a));
    } else {
      const [c, a] = t.split("#");
      ok = !!anchors[c] && (!a || anchors[c].has(a));
    }
    if (!ok) {
      bad++;
      console.log(`${f}: broken link [${m[1]}](${t})`);
    }
  }
}
console.log(`${count} links, ${bad} broken`);
process.exit(bad ? 1 : 0);
