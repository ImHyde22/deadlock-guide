import heroesJson from "@/data/heroes.json";
import itemsJson from "@/data/items.json";
import heroStatsJson from "@/data/hero-stats.json";
import patchJson from "@/data/patch.json";
import updatedJson from "@/data/updated.json";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

export type Ability = {
  id: number;
  slot: number;
  name: string;
  image: string | null;
  video: string | null;
  desc: string;
  upgrades: string[];
  stats: { label: string; value: string }[];
};

export type Hero = {
  id: number;
  slug: string;
  name: string;
  heroType: Role | null;
  complexity: number | null;
  tags: string[];
  color: string;
  lore: string;
  images: { card?: string; small?: string; portrait?: string; background?: string; name?: string };
  stats?: HeroBaseStats;
  abilities: Ability[];
};

/** Level 1, no items. Distances in metres, speeds in m/s. */
export type HeroBaseStats = {
  health: number | null;
  healthRegen: number | null;
  moveSpeed: number | null;
  sprint: number | null;
  stamina: number | null;
  lightMelee: number | null;
  heavyMelee: number | null;
  bulletDamage: number | null;
  pellets: number;
  dps: number | null;
  dpsSustained: number | null;
  fireRate: number | null;
  clip: number | null;
  reload: number | null;
  reloadSingle?: boolean;
  headshot: number | null;
  falloffStart: number | null;
  falloffEnd: number | null;
  bulletSpeed: number | null;
  critTaken: number | null;
  perBoon: { bulletDamage: number | null; health: number | null; spiritPower: number | null; meleeDamage: number | null };
};

export type Item = {
  id: number;
  name: string;
  slot: "weapon" | "vitality" | "spirit";
  tier: number;
  cost: number;
  image: string;
  active: boolean;
  desc: string;
  stats: { label: string; value: string }[];
  components: number[];
  buildsInto: number[];
};

export type HeroStats = {
  matches: number;
  winRate: number;
  pickRate: number;
  kda: number[];
  netWorth: number;
  lastHits: number;
};

export type MetaItem = { id: number; pickRate: number; winRate: number; buyAt: number };

export type Build = {
  id: number;
  name: string;
  author: number;
  language: number;
  updated: number;
  weeklyFavorites: number;
  favorites: number;
  groups: { name: string; optional: boolean; items: number[] }[];
};

export type Role = "brawler" | "assassin" | "mystic" | "marksman" | "healer";

export const ROLES: Record<Role, { name: string; job: string }> = {
  healer: { name: "Support", job: "Keep your team alive and set up kills. You win fights you're in, not fights you start." },
  brawler: { name: "Brawler", job: "Get in the enemy's face and survive it. You start fights and soak damage." },
  assassin: { name: "Assassin", job: "Find a lone target, burst them down, get out. Pick-offs win the map." },
  mystic: { name: "Spirit caster", job: "Win fights with abilities. Hold space, hit big combos, scale hard." },
  marksman: { name: "Marksman", job: "Shoot from safety and keep shooting. Your gun is the team's damage." },
};

export const heroes = heroesJson as Hero[];
export const items = itemsJson as Item[];
export const heroStats = heroStatsJson as Record<string, HeroStats>;
export const patch = patchJson as { title?: string; date?: string; link?: string };
export const updatedAt = (updatedJson as { at: string }).at;

const itemById = new Map(items.map((i) => [i.id, i]));
export const getItem = (id: number) => itemById.get(id);
export const getHero = (slug: string) => heroes.find((h) => h.slug === slug);

// Per-hero files are read at build time (static export), so a missing file never breaks the build.
function readData<T>(rel: string, fallback: T): T {
  const file = path.join(process.cwd(), "src/data", rel);
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as T) : fallback;
}
export const getMeta = (heroId: number) => readData<MetaItem[]>(`meta/${heroId}.json`, []);
export const itemUsage = readData<Record<string, { matches: number; winRate: number; buyAt: number; heroes: { id: number; pickRate: number; winRate: number }[] }>>(
  "item-usage.json",
  {},
);
export const counters = readData<Record<string, { enemy: number; matches: number; winRate: number }[]>>("counters.json", {});

export type StylePhase = { key: "laning" | "mid" | "late" | "veryLate"; reached: number; items: { id: number; pick: number; winRate: number; buyAt: number }[] };
export type DataStyle = {
  n: number;
  players: number;
  winRate: number;
  winRateLow: number;
  share: { weapon: number; spirit: number; vitality: number };
  signature: number[];
  phases: StylePhase[];
};
export type PublishedBuild = {
  id: number;
  name: string;
  updated: number;
  matches: number;
  players: number;
  winRate: number;
  groups: { name: string; items: number[]; notes: Record<string, string> }[];
};
export type HeroPlaystyles = {
  heroId: number;
  updated: string;
  window: { from: number; to: number; minBadge: number };
  matches: number;
  players: number;
  winRate: number | null;
  styles: DataStyle[];
  published: PublishedBuild[];
  skills: {
    order: number[];
    matches: number;
    winRate: number;
    /** Consensus max-first order across all recorded orders, and how often each is maxed first. */
    priority?: number[];
    maxFirst?: { id: number; share: number }[];
    sample?: number;
  } | null;
};
export const getPlaystyles = (heroId: number) => readData<HeroPlaystyles | null>(`playstyles/${heroId}.json`, null);

export const itemSlug = (name: string) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const itemByName = (name: string) => items.find((i) => i.name.toLowerCase() === name.toLowerCase());
export const getBuilds = (heroId: number) => readData<Build[]>(`builds/${heroId}.json`, []);

/** Split high-rank purchases into the three phases by average buy time. */
export function metaByPhase(meta: MetaItem[]) {
  const core = meta.filter((m) => m.pickRate >= 0.25);
  const phase = (lo: number, hi: number) =>
    core.filter((m) => m.buyAt >= lo && m.buyAt < hi).sort((a, b) => a.buyAt - b.buyAt);
  return {
    laning: phase(0, 600),
    mid: phase(600, 1500),
    late: phase(1500, Infinity),
  };
}

export const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
