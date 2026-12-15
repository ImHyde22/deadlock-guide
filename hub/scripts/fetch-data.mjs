// Pulls live game data from the community Deadlock API (api.deadlock-api.com)
// and writes trimmed JSON into src/data/. Run: npm run data
// If a request fails, the previous file is kept, so the site always builds.
import { mkdir, writeFile } from "node:fs/promises";
import { baseStats } from "./base-stats.mjs";
import path from "node:path";

const API = "https://api.deadlock-api.com";
const OUT = path.resolve(import.meta.dirname, "../src/data");
const DAY = 86400;
const now = Math.floor(Date.now() / 1000);
const HIGH_RANK_BADGE = 100; // average lobby badge 100+ = Ascendant and Eternus

async function get(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(API + url, { headers: { accept: "application/json" } });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return await res.json();
    } catch (err) {
      if (i === tries) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
}

async function save(name, data) {
  const file = path.join(OUT, name);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(data, null, 1));
}

export const slugify = (name) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Keep only <br> and <span class="…"> from the game's tooltip HTML.
function cleanHtml(html = "") {
  return html
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<img[^>]*>/gi, "")
    .replace(/<br\s*\/?>/gi, "<br>")
    .replace(/<span[^>]*class="([^"]*)"[^>]*>/gi, (_, c) => `<span class="${c.replace(/[^\w -]/g, "")}">`)
    .replace(/<(?!br>|span class="[\w -]*">|\/span>)[^>]+>/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function fmt(prop) {
  if (!prop || prop.value == null) return null;
  let v = String(prop.value);
  if (v === "0" || v === "0.0" || v === "-1.0") return null;
  const post = (prop.postfix || "").trim();
  if (post && !v.endsWith(post)) v += post;
  return v.replace(/mm(?=\/s$|$)/, "m");
}

/** Every stat line the in-game tooltip shows for an item, as "label: value". */
function itemStats(i) {
  const keys = new Set();
  for (const sec of i.tooltip_sections || []) {
    for (const attr of sec.section_attributes || []) {
      for (const k of [...(attr.elevated_properties || []), ...(attr.important_properties || []), ...(attr.properties || [])]) keys.add(k);
    }
  }
  const out = [];
  for (const k of keys) {
    const p = i.properties?.[k];
    const v = fmt(p);
    if (v && p.label) out.push({ label: p.label.replace(/<[^>]+>/g, ""), value: v });
  }
  return out;
}

const STAT_KEYS = {
  AbilityCooldown: "Cooldown",
  AbilityCharges: "Charges",
  AbilityDuration: "Duration",
  AbilityCastRange: "Range",
  Radius: "Radius",
  Damage: "Damage",
  AbilityChannelTime: "Channel",
};

function abilityOf(a, slot) {
  const stats = [];
  for (const [key, label] of Object.entries(STAT_KEYS)) {
    const v = fmt(a.properties?.[key]);
    if (v && !(key === "AbilityCharges" && v === "1")) stats.push({ label, value: v });
  }
  const d = a.description || {};
  return {
    id: a.id,
    slot,
    name: a.name,
    image: a.image_webp || a.image || null,
    video: ownVideo(a),
    // Some abilities keep their text in active/passive or tooltip sections instead of desc.
    desc: cleanHtml(
      d.desc ||
        [d.active, d.passive].filter(Boolean).join("<br><br>") ||
        (a.tooltip_details?.info_sections || [])
          .map((s) => s.loc_string)
          .filter((t) => t && !t.startsWith("#"))
          .join("<br><br>"),
    ),
    upgrades: [d.t1_desc, d.t2_desc, d.t3_desc].map((t) => cleanHtml(t || "")),
    stats,
  };
}

/** The API sometimes serves another hero's clip as a placeholder (Nurse Harrow got Kelvin's grenade).
 *  Keep a video only if its file name starts with the hero folder of the ability's own icon. */
function ownVideo(a) {
  const video = a.videos?.mp4;
  const folder = (a.image_webp || a.image || "").match(/\/abilities\/([^/]+)\//)?.[1];
  if (!video || !folder) return null;
  return video.split("/").pop().toLowerCase().startsWith(folder.toLowerCase() + "_") ? video : null;
}

async function main() {
  await mkdir(OUT, { recursive: true });

  // 1. Heroes, abilities and items
  const [rawHeroes, rawItems] = await Promise.all([get("/v1/assets/heroes"), get("/v1/assets/items")]);
  const byClass = new Map(rawItems.map((i) => [i.class_name, i]));

  const heroes = rawHeroes
    // "in_development" is still set on some live heroes (Violet, Baba), so it is not used as a filter.
    .filter((h) => h.player_selectable && !h.disabled)
    .map((h) => ({
      id: h.id,
      slug: slugify(h.name),
      name: h.name,
      heroType: h.hero_type || null,
      complexity: h.complexity ?? null,
      tags: h.tags || [],
      color: h.colors?.style_hex || "#c9a35b",
      lore: cleanHtml(h.description?.lore),
      images: {
        card: h.images?.icon_hero_card_webp,
        small: h.images?.icon_image_small_webp,
        portrait: h.images?.top_bar_vertical_image_webp,
        background: h.images?.background_image_webp,
        name: h.images?.name_image,
      },
      stats: baseStats(h, byClass),
      abilities: ["signature1", "signature2", "signature3", "signature4"]
        .map((k, i) => byClass.get(h.items?.[k]) && abilityOf(byClass.get(h.items[k]), i + 1))
        .filter(Boolean),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const items = rawItems
    .filter((i) => i.type === "upgrade" && i.shopable && i.item_tier <= 4) // tier 5 is Street Brawl only
    .map((i) => ({
      id: i.id,
      name: i.name,
      slot: i.item_slot_type,
      tier: i.item_tier,
      cost: i.cost,
      image: i.shop_image_webp || i.image_webp || i.image,
      active: Boolean(i.is_active_item),
      desc: cleanHtml(
        i.description?.desc ||
          (i.tooltip_sections || [])
            .flatMap((sec) => (sec.section_attributes || []).map((a) => a.loc_string))
            .filter(Boolean)
            .join("<br><br>"),
      ),
      stats: itemStats(i),
    }));

  // Map: minimap image plus every point we plot, as 0..1 positions on the image.
  try {
    const map = await get("/v1/assets/map");
    const R = map.radius;
    const rel = ([x, y]) => [+((x + R) / (2 * R)).toFixed(4), +((R - y) / (2 * R)).toFixed(4)];
    const pts = (list = []) => list.map((e) => rel(e.position));
    const E = map.entities || {};
    await save("map.json", {
      image: map.images?.minimap,
      lanes: (map.zipline_paths || []).map((z) => ({
        color: z.color,
        points: z.P0_points.map((p) => rel([z.origin[0] + p[0], z.origin[1] + p[1]])),
      })),
      camps: (map.neutral_camps || []).map((c) => ({ kind: c.kind, name: c.name, at: rel(c.position) })),
      crates: pts(E.crates),
      toughCrates: pts(E.tough_crates),
      buffContainers: pts(E.golden_statues),
      snacks: pts(E.healing_snacks),
      bridgeBuffs: pts(E.bridge_buffs),
      teleporters: pts(E.teleporters),
      shops: (E.shops || []).map((s) => ({ team: s.team, kind: s.kind, at: rel(s.position) })),
      urnSpawns: pts(E.soul_urn_spawns),
      urnPads: pts(E.soul_urn_pads),
      rifts: pts(E.unstable_rifts),
      bells: pts(E.bells),
      sentries: (E.base_sentries || []).map((s) => ({ team: s.team, at: rel(s.position) })),
      steamVents: pts(E.steam_vents),
      jumpPads: pts(E.bounce_pads),
    });
  } catch (e) {
    console.warn("map kept old:", e.message);
  }

  // Component chains: an item built from a cheaper one gets a discount and consumes it.
  const idByClass = new Map(rawItems.map((i) => [i.class_name, i.id]));
  const byId = new Map(items.map((i) => [i.id, i]));
  for (const raw of rawItems) {
    const it = byId.get(raw.id);
    if (!it) continue;
    it.components = (raw.component_items || []).map((c) => idByClass.get(c)).filter((id) => byId.has(id));
  }
  for (const it of items) it.buildsInto = items.filter((o) => o.components?.includes(it.id)).map((o) => o.id);

  await save("heroes.json", heroes);
  await save("items.json", items);
  console.log(`heroes: ${heroes.length}, items: ${items.length}`);

  if (process.env.ASSETS_ONLY) return console.log("assets only: skipped stats, builds and patch");

  // 2. High-rank hero win/pick rates (last 14 days)
  const since = now - 14 * DAY;
  const heroGames = {};
  try {
    const stats = await get(`/v1/analytics/hero-stats?min_average_badge=${HIGH_RANK_BADGE}&min_unix_timestamp=${since}`);
    const total = stats.reduce((s, r) => s + r.matches, 0) / 12 || 1; // 12 heroes per match
    for (const r of stats) heroGames[r.hero_id] = r.matches;
    await save(
      "hero-stats.json",
      Object.fromEntries(
        stats.map((r) => [
          r.hero_id,
          {
            matches: r.matches,
            winRate: r.wins / r.matches,
            pickRate: r.matches / total,
            kda: [r.total_kills, r.total_deaths, r.total_assists].map((x) => +(x / r.matches).toFixed(1)),
            netWorth: Math.round(r.total_net_worth / r.matches),
            lastHits: Math.round(r.total_last_hits / r.matches),
          },
        ]),
      ),
    );
  } catch (e) {
    console.warn("hero-stats kept old:", e.message);
  }

  // 3. Per hero: what high-rank players buy, and the most-favourited published builds
  const shop = new Set(items.map((i) => i.id));
  const usage = {};
  const queue = [...heroes];
  const workers = Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const h = queue.shift();
      try {
        const rows = await get(
          `/v1/analytics/item-stats?hero_id=${h.id}&min_average_badge=${HIGH_RANK_BADGE}&min_unix_timestamp=${since}`,
        );
        const games = heroGames[h.id] || Math.max(...rows.map((r) => r.matches), 1);
        for (const r of rows) {
          if (!shop.has(r.item_id) || r.matches < 30) continue;
          (usage[r.item_id] ??= []).push({ hero: h.id, matches: r.matches, pickRate: r.matches / games, winRate: r.wins / r.matches, buyAt: r.avg_buy_time_s });
        }
        const meta = rows
          .filter((r) => shop.has(r.item_id) && r.matches >= 30)
          .map((r) => ({
            id: r.item_id,
            pickRate: r.matches / games,
            winRate: r.wins / r.matches,
            buyAt: Math.round(r.avg_buy_time_s),
          }))
          .sort((a, b) => b.pickRate - a.pickRate)
          .slice(0, 24);
        await save(`meta/${h.id}.json`, meta);
      } catch (e) {
        console.warn(`meta ${h.name} kept old:`, e.message);
      }
      try {
        const raw = await get(
          `/v1/builds?hero_id=${h.id}&sort_by=updated_at&sort_direction=desc&limit=150&min_unix_timestamp=${now - 60 * DAY}`,
        );
        // The feed returns every saved version of a build. Merge them: the newest version's items,
        // the highest vote count (votes are tracked on older versions too).
        const merged = new Map();
        for (const entry of raw.filter((b) => !b.hero_build.development_build)) {
          const id = entry.hero_build.hero_build_id;
          const prev = merged.get(id);
          const weekly = Math.max(entry.num_weekly_favorites ?? 0, prev?.num_weekly_favorites ?? 0);
          const favs = Math.max(entry.num_favorites ?? 0, prev?.num_favorites ?? 0);
          const newer = !prev || entry.hero_build.last_updated_timestamp > prev.hero_build.last_updated_timestamp;
          merged.set(id, { ...(newer ? entry : prev), num_weekly_favorites: weekly, num_favorites: favs });
        }
        // Vote counts in this feed stopped updating in mid-2026, so rank recent builds by
        // completeness (a real plan, not a scratch list), then by any votes, then by recency.
        const size = (b) => (b.hero_build.details?.mod_categories || []).reduce((n, g) => n + (g.mods?.length || 0), 0);
        const builds = [...merged.values()]
          .filter((b) => size(b) >= 12 && !/^copy of/i.test(b.hero_build.name.trim()))
          .sort(
            (a, b) =>
              b.num_favorites - a.num_favorites ||
              b.num_weekly_favorites - a.num_weekly_favorites ||
              b.hero_build.last_updated_timestamp - a.hero_build.last_updated_timestamp,
          )
          .slice(0, 8)
          .map(({ hero_build: b, num_weekly_favorites, num_favorites }) => ({
            id: b.hero_build_id,
            name: b.name,
            language: b.language,
            updated: b.last_updated_timestamp,
            weeklyFavorites: num_weekly_favorites ?? 0,
            favorites: num_favorites ?? 0,
            groups: (b.details?.mod_categories || []).map((g) => ({
              name: g.name,
              optional: Boolean(g.optional),
              items: (g.mods || []).map((m) => m.ability_id).filter((id) => shop.has(id)),
            })),
          }));
        await save(`builds/${h.id}.json`, builds);
      } catch (e) {
        console.warn(`builds ${h.name} kept old:`, e.message);
      }
      process.stdout.write(".");
    }
  });
  await Promise.all(workers);

  // Item usage across heroes: who buys each item most, and when (high rank).
  if (Object.keys(usage).length) {
    const out = {};
    for (const [id, rows] of Object.entries(usage)) {
      const total = rows.reduce((n, r) => n + r.matches, 0);
      out[id] = {
        matches: total,
        winRate: rows.reduce((n, r) => n + r.winRate * r.matches, 0) / total,
        buyAt: Math.round(rows.reduce((n, r) => n + r.buyAt * r.matches, 0) / total),
        heroes: rows
          .sort((a, b) => b.pickRate - a.pickRate)
          .slice(0, 8)
          .map((r) => ({ id: r.hero, pickRate: +r.pickRate.toFixed(3), winRate: +r.winRate.toFixed(3) })),
      };
    }
    await save("item-usage.json", out);
  }

  // 4. Latest patch
  try {
    const patches = (await get("/v1/patches")).sort((a, b) => Date.parse(b.pub_date) - Date.parse(a.pub_date));
    await save("patch.json", { title: patches[0]?.title, date: patches[0]?.pub_date, link: patches[0]?.link });
  } catch (e) {
    console.warn("patch kept old:", e.message);
  }

  await save("updated.json", { at: new Date().toISOString() });
  console.log("\ndone");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
