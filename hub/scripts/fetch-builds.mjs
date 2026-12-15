// Proven builds from high-rank matches. Slow on purpose: the API meters heavy match queries,
// so this runs one hero at a time with pauses. Run: npm run builds  (about an hour for all heroes)
//
// For each hero:
//  1. Pull recent Ascendant+ matches with full item purchase logs (/v1/matches/metadata, ndjson).
//  2. Group players into 2-3 playstyles by which tier-2+ items they bought (cosine k-means).
//  3. For each playstyle: signature items, spend split (weapon/spirit/vitality), win rate with a
//     confidence floor, and the item path by phase (items most of that group buys, in buy order).
//  4. Most-used published in-game builds among high-rank players, with win rates.
//  5. Ability upgrade order and lane matchups.
// Output: src/data/playstyles/<heroId>.json, src/data/counters.json
import { mkdir, writeFile, readFile, stat } from "node:fs/promises";
import path from "node:path";

const API = "https://api.deadlock-api.com";
const OUT = path.resolve(import.meta.dirname, "../src/data");
const DAY = 86400;
const now = Math.floor(Date.now() / 1000 / 3600) * 3600; // hour-rounded: repeat calls hit the API cache
const SINCE = now - 30 * DAY;
const MIN_BADGE = 101; // Ascendant 1 and up
const MATCH_LIMIT = 1500;
const PAUSE_MS = Number(process.env.BUILDS_PAUSE_MS ?? 75_000);
const MAX_AGE_H = Number(process.env.BUILDS_MAX_AGE_H ?? 0); // skip heroes refreshed more recently than this
const TIME_LIMIT_MIN = Number(process.env.BUILDS_TIME_LIMIT_MIN ?? 0); // stop starting new heroes after this many minutes (0 = no limit)
const ONLY = process.env.HERO ? Number(process.env.HERO) : null;
const UA = { "user-agent": "deadlock-fan-guide-builds/1.0 (static site, runs a few times a week)" };

const PHASES = [
  { key: "laning", from: 0, to: 540, min: 0.3 },
  { key: "mid", from: 540, to: 1200, min: 0.3 },
  { key: "late", from: 1200, to: 1800, min: 0.25 },
  { key: "veryLate", from: 1800, to: Infinity, min: 0.18 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function request(url, tries = 4) {
  for (let i = 1; ; i++) {
    const res = await fetch(API + url, { headers: UA });
    if (res.ok) return res;
    const wait = Number(res.headers.get("retry-after") || 0) * 1000 || 5000 * i;
    if (i >= tries || res.status === 504 || res.status === 400 || res.status === 404) {
      throw new Error(`${res.status} ${res.statusText} for ${url.slice(0, 120)}`);
    }
    console.warn(`  ${res.status}, retrying in ${Math.round(wait / 1000)}s`);
    await sleep(wait);
  }
}

async function getJson(url) {
  return (await request(url)).json();
}

/** Stream ndjson match metadata and keep only the rows for one hero, so memory stays small. */
async function heroRows(heroId, shop) {
  const q = new URLSearchParams({
    hero_ids: heroId,
    min_average_badge: MIN_BADGE,
    min_unix_timestamp: SINCE,
    max_unix_timestamp: now,
    game_mode: "normal",
    include_info: "true",
    include_player_info: "true",
    include_player_items: "true",
    limit: MATCH_LIMIT,
    order_by: "start_time",
    order_direction: "desc",
    format: "ndjson",
  });
  const res = await request(`/v1/matches/metadata?${q}`);
  const remaining = Number(res.headers.get("ratelimit-remaining"));
  const rows = [];
  let matches = 0;
  const decoder = new TextDecoder();
  let buf = "";
  const handle = (line) => {
    if (!line.trim()) return;
    const m = JSON.parse(line);
    matches++;
    if (m.duration_s < 900) return;
    for (const p of m.players || []) {
      if (p.hero_id !== heroId || p.abandon_match_time_s) continue;
      const ups = (p.items || [])
        .filter((it) => shop.has(it.item_id))
        .map((it) => ({ id: it.item_id, t: it.game_time_s, sold: it.sold_time_s, flags: it.flags }));
      rows.push({
        won: p.team === m.winning_team,
        dur: m.duration_s,
        badge: m.average_badge,
        account: p.account_id,
        ups,
      });
    }
  };
  for await (const chunk of res.body) {
    buf += decoder.decode(chunk, { stream: true });
    let nl;
    while ((nl = buf.indexOf("\n")) >= 0) {
      handle(buf.slice(0, nl));
      buf = buf.slice(nl + 1);
    }
  }
  handle(buf);
  return { rows, matches, remaining };
}

/* ---------------- clustering ---------------- */

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

function kmeans(vectors, k, seed) {
  const rand = rng(seed);
  const n = vectors.length;
  const dim = vectors[0].length;
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const norm = (v) => {
    const l = Math.sqrt(dot(v, v)) || 1;
    return v.map((x) => x / l);
  };
  // k-means++ init on cosine distance
  const centers = [vectors[Math.floor(rand() * n)]];
  while (centers.length < k) {
    const d = vectors.map((v) => Math.min(...centers.map((c) => 1 - dot(v, c))) ** 2);
    const total = d.reduce((a, b) => a + b, 0) || 1;
    let r = rand() * total;
    let idx = 0;
    while ((r -= d[idx]) > 0 && idx < n - 1) idx++;
    centers.push(vectors[idx]);
  }
  let assign = new Array(n).fill(0);
  for (let iter = 0; iter < 40; iter++) {
    let changed = false;
    for (let i = 0; i < n; i++) {
      let best = 0;
      let bestSim = -Infinity;
      for (let c = 0; c < k; c++) {
        const s = dot(vectors[i], centers[c]);
        if (s > bestSim) [bestSim, best] = [s, c];
      }
      if (assign[i] !== best) [assign[i], changed] = [best, true];
    }
    for (let c = 0; c < k; c++) {
      const sum = new Array(dim).fill(0);
      let cnt = 0;
      vectors.forEach((v, i) => {
        if (assign[i] === c) {
          cnt++;
          for (let j = 0; j < dim; j++) sum[j] += v[j];
        }
      });
      if (cnt) centers[c] = norm(sum);
    }
    if (!changed) break;
  }
  const cost = vectors.reduce((s, v, i) => s + (1 - dot(v, centers[assign[i]])), 0);
  return { assign, cost };
}

function wilson(w, n, z = 1.96) {
  if (!n) return 0;
  const p = w / n;
  return (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / (1 + (z * z) / n);
}

function median(a) {
  const s = [...a].sort((x, y) => x - y);
  return s.length ? s[Math.floor(s.length / 2)] : 0;
}

function playstyles(rows, items) {
  const info = new Map(items.map((i) => [i.id, i]));
  // Vocabulary: tier 2+ items bought by at least 5% of players
  const count = new Map();
  for (const r of rows) for (const id of new Set(r.ups.map((u) => u.id))) count.set(id, (count.get(id) || 0) + 1);
  const vocab = [...count.entries()]
    .filter(([id, c]) => info.get(id)?.tier >= 2 && c / rows.length >= 0.05)
    .map(([id]) => id);
  const vecs = rows.map((r) => {
    const has = new Set(r.ups.map((u) => u.id));
    const v = vocab.map((id) => (has.has(id) ? 1 : 0));
    const l = Math.sqrt(v.reduce((s, x) => s + x, 0)) || 1;
    return v.map((x) => x / l);
  });

  let groups = [rows];
  for (const k of [3, 2]) {
    if (rows.length < k * 80) continue;
    let best = null;
    for (let seed = 1; seed <= 6; seed++) {
      const r = kmeans(vecs, k, seed * 7919);
      if (!best || r.cost < best.cost) best = r;
    }
    const g = Array.from({ length: k }, (_, c) => rows.filter((_, i) => best.assign[i] === c));
    if (g.every((x) => x.length >= Math.max(60, rows.length * 0.12))) {
      groups = g;
      break;
    }
  }

  const overall = (id) => (count.get(id) || 0) / rows.length;
  return groups
    .map((g) => {
      const wins = g.filter((r) => r.won).length;
      const pick = new Map();
      for (const r of g) for (const id of new Set(r.ups.map((u) => u.id))) pick.set(id, (pick.get(id) || 0) + 1);
      const signature = [...pick.entries()]
        .filter(([id, c]) => info.get(id)?.tier >= 2 && c / g.length >= 0.4)
        .map(([id, c]) => ({ id, pick: c / g.length, lift: c / g.length / overall(id) }))
        .sort((a, b) => b.lift - a.lift)
        .slice(0, 5)
        .map((s) => s.id);
      // Spend split of the final build (items kept to the end, not sold or consumed into an upgrade)
      const spend = { weapon: 0, spirit: 0, vitality: 0 };
      for (const r of g)
        for (const u of r.ups)
          if (!u.sold && !(u.flags & 1)) spend[info.get(u.id)?.slot] += info.get(u.id)?.cost || 0;
      const total = spend.weapon + spend.spirit + spend.vitality || 1;
      const share = Object.fromEntries(Object.entries(spend).map(([k, v]) => [k, +(v / total).toFixed(2)]));
      const phases = PHASES.map((ph) => {
        const reached = g.filter((r) => r.dur > ph.from);
        const c = new Map();
        const w = new Map();
        const times = new Map();
        for (const r of reached) {
          const seen = new Set();
          for (const u of r.ups) {
            if (u.t < ph.from || u.t >= ph.to || seen.has(u.id)) continue;
            seen.add(u.id);
            c.set(u.id, (c.get(u.id) || 0) + 1);
            w.set(u.id, (w.get(u.id) || 0) + (r.won ? 1 : 0));
            (times.get(u.id) || times.set(u.id, []).get(u.id)).push(u.t);
          }
        }
        const list = [...c.entries()]
          .filter(([, n]) => reached.length && n / reached.length >= ph.min)
          .map(([id, n]) => ({
            id,
            pick: +(n / reached.length).toFixed(2),
            winRate: +(w.get(id) / n).toFixed(3),
            buyAt: median(times.get(id)),
          }))
          .sort((a, b) => a.buyAt - b.buyAt);
        return { key: ph.key, reached: reached.length, items: list };
      });
      return {
        n: g.length,
        players: new Set(g.map((r) => r.account)).size,
        winRate: +(wins / g.length).toFixed(3),
        winRateLow: +wilson(wins, g.length).toFixed(3),
        share,
        signature,
        phases,
      };
    })
    .sort((a, b) => b.n - a.n);
}

/* ---------------- extras ---------------- */

async function publishedBuilds(heroId) {
  const rows = await getJson(
    `/v1/analytics/hero-build-stats/${heroId}?min_unix_timestamp=${SINCE}&max_unix_timestamp=${now}&min_average_badge=${MIN_BADGE}&min_matches=20`,
  );
  const picked = rows
    .filter((r) => r.players >= 5)
    .map((r) => ({ id: r.hero_build_id, matches: r.matches, players: r.players, winRate: r.wins / r.matches, low: wilson(r.wins, r.matches) }))
    .sort((a, b) => b.low - a.low)
    .slice(0, 4);
  const out = [];
  for (const b of picked) {
    try {
      const [build] = await getJson(`/v1/builds?hero_id=${heroId}&build_id=${b.id}&only_latest=true`);
      if (!build) continue;
      const hb = build.hero_build;
      out.push({
        id: b.id,
        name: hb.name,
        updated: hb.last_updated_timestamp,
        matches: b.matches,
        players: b.players,
        winRate: +b.winRate.toFixed(3),
        groups: (hb.details?.mod_categories || []).map((g) => ({
          name: g.name,
          items: (g.mods || []).map((m) => m.ability_id),
          notes: Object.fromEntries((g.mods || []).filter((m) => m.annotation).map((m) => [m.ability_id, m.annotation])),
        })),
      });
    } catch (e) {
      console.warn(`  build ${b.id}: ${e.message}`);
    }
  }
  return out;
}

/**
 * Ability order. The single most common exact sequence is often a small sample, so the
 * "max first" priority is a consensus across every recorded order, weighted by games:
 * for each order, rank abilities by when they get their last point, then average the ranks.
 */
async function abilityOrder(heroId) {
  const rows = await getJson(
    `/v1/analytics/ability-order-stats?hero_id=${heroId}&min_unix_timestamp=${SINCE}&max_unix_timestamp=${now}&min_average_badge=${MIN_BADGE}&min_matches=30`,
  );
  if (!rows.length) return null;
  rows.sort((a, b) => b.matches - a.matches);
  const rank = new Map(); // ability -> weighted rank sum
  const first = new Map(); // ability -> games where it was maxed first
  let total = 0;
  for (const r of rows) {
    const count = new Map();
    const done = new Map();
    r.abilities.forEach((id, i) => {
      count.set(id, (count.get(id) || 0) + 1);
      if (count.get(id) === 4) done.set(id, i); // unlock + 3 upgrades
    });
    const ids = [...new Set(r.abilities)];
    if (ids.length < 4) continue;
    // Not maxed within the recorded sequence: ranked after those that were, by points spent.
    const key = (id) => (done.has(id) ? done.get(id) : 100 - count.get(id));
    const order = ids.sort((a, b) => key(a) - key(b));
    order.forEach((id, k) => rank.set(id, (rank.get(id) || 0) + k * r.matches));
    first.set(order[0], (first.get(order[0]) || 0) + r.matches);
    total += r.matches;
  }
  const priority = [...rank.keys()].sort((a, b) => rank.get(a) - rank.get(b));
  const top = rows[0];
  return {
    order: top.abilities,
    matches: top.matches,
    winRate: +(top.wins / top.matches).toFixed(3),
    priority,
    maxFirst: priority.map((id) => ({ id, share: total ? +((first.get(id) || 0) / total).toFixed(3) : 0 })),
    sample: total,
  };
}

async function fresh(file) {
  if (!MAX_AGE_H) return false;
  try {
    return (Date.now() - (await stat(file)).mtimeMs) / 3.6e6 < MAX_AGE_H;
  } catch {
    return false;
  }
}

async function main() {
  const heroes = JSON.parse(await readFile(path.join(OUT, "heroes.json"), "utf8"));
  const items = JSON.parse(await readFile(path.join(OUT, "items.json"), "utf8"));
  const shop = new Set(items.map((i) => i.id));
  await mkdir(path.join(OUT, "playstyles"), { recursive: true });

  // SKILLS_ONLY=1 refreshes just the ability order in existing files (cheap, one call per hero).
  if (process.env.SKILLS_ONLY) {
    for (const h of heroes) {
      const file = path.join(OUT, "playstyles", `${h.id}.json`);
      const cur = JSON.parse(await readFile(file, "utf8").catch(() => "null"));
      if (!cur) continue;
      cur.skills = await abilityOrder(h.id).catch((e) => (console.warn(`${h.name}: ${e.message}`), cur.skills));
      await writeFile(file, JSON.stringify(cur));
      console.log(`${h.name}: max first ${cur.skills?.priority?.map((id) => h.abilities.find((a) => a.id === id)?.name).join(" > ")}`);
    }
    return;
  }

  // Lane matchups for every hero in one call
  try {
    const rows = await getJson(
      `/v1/analytics/hero-counter-stats?min_unix_timestamp=${SINCE}&max_unix_timestamp=${now}&min_average_badge=${MIN_BADGE}&min_matches=40`,
    );
    const by = {};
    for (const r of rows) {
      if (r.hero_id === r.enemy_hero_id) continue;
      (by[r.hero_id] ??= []).push({ enemy: r.enemy_hero_id, matches: r.matches_played, winRate: +(r.wins / r.matches_played).toFixed(3) });
    }
    await writeFile(path.join(OUT, "counters.json"), JSON.stringify(by));
    console.log(`counters: ${rows.length} pairs`);
  } catch (e) {
    console.warn("counters kept old:", e.message);
  }

  // Stalest first, so a time-limited run (CI) refreshes the oldest data and the rest catch up next run.
  const age = async (h) => (await stat(path.join(OUT, "playstyles", `${h.id}.json`)).catch(() => null))?.mtimeMs ?? 0;
  const ages = new Map(await Promise.all(heroes.map(async (h) => [h.id, await age(h)])));
  const list = heroes.filter((h) => !ONLY || h.id === ONLY).sort((a, b) => ages.get(a.id) - ages.get(b.id));
  const started = Date.now();
  for (const [i, h] of list.entries()) {
    if (TIME_LIMIT_MIN && Date.now() - started > TIME_LIMIT_MIN * 60_000) {
      console.log(`time limit reached, ${list.length - i} heroes left for the next run`);
      break;
    }
    const file = path.join(OUT, "playstyles", `${h.id}.json`);
    if (await fresh(file)) {
      console.log(`${h.name}: fresh, skipped`);
      continue;
    }
    const t0 = Date.now();
    try {
      const { rows, matches, remaining } = await heroRows(h.id, shop);
      const styles = rows.length >= 60 ? playstyles(rows, items) : [];
      const published = await publishedBuilds(h.id);
      const skills = await abilityOrder(h.id).catch(() => null);
      const wins = rows.filter((r) => r.won).length;
      await writeFile(
        file,
        JSON.stringify({
          heroId: h.id,
          updated: new Date().toISOString(),
          window: { from: SINCE, to: now, minBadge: MIN_BADGE },
          matches,
          players: rows.length,
          winRate: rows.length ? +(wins / rows.length).toFixed(3) : null,
          styles,
          published,
          skills,
        }),
      );
      console.log(
        `${h.name}: ${rows.length} players in ${matches} matches, ${styles.length} styles, ${published.length} builds (${Math.round((Date.now() - t0) / 1000)}s, budget left ${remaining})`,
      );
    } catch (e) {
      console.warn(`${h.name}: kept old (${e.message})`);
    }
    if (i < list.length - 1) await sleep(PAUSE_MS);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
