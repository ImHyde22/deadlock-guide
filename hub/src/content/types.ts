// Shapes for all hand-written content. Live numbers (stats, items, builds) come from src/data;
// these files hold the advice. Keep sentences short: one idea per line, readable mid-match.
import type { PicKey } from "./pics";

export type PhaseKey = "laning" | "mid" | "late";

export const PHASES: { key: PhaseKey; name: string; time: string }[] = [
  { key: "laning", name: "Laning", time: "0–10 min" },
  { key: "mid", name: "Mid game", time: "10–25 min" },
  { key: "late", name: "Late game", time: "25 min +" },
];

/* ------------------------------------------------------------------ */
/* Game guide                                                          */
/* ------------------------------------------------------------------ */

/** Named visuals the guide pages know how to draw. */
export type VisualKey =
  | "match-timeline"
  | "map-overview"
  | "map-camps"
  | "map-boxes"
  | "map-urn"
  | "map-sinners"
  | "map-objectives"
  | "map-midboss"
  | "soul-orb"
  | "soul-sharing"
  | "objective-chain"
  | "item-categories"
  | "lane-positions"
  | "box-route";

/** "Who should do this, when, and why": the core answer card used throughout the guide. */
export type WhoWhenWhy = {
  who: string;
  when: string;
  why: string;
  /** Optional: when NOT to do it. */
  skip?: string;
};

export type Fact = { label: string; value: string };

/** Optional `id` on any block makes it a link target: [text](chapter#id). */
type Anchor = { id?: string };

export type GuideBlock = Anchor &
  (
  | { kind: "text"; body: string }
  | { kind: "points"; title?: string; points: string[] }
  | { kind: "facts"; title?: string; facts: Fact[] }
  | { kind: "wwW"; title?: string; card: WhoWhenWhy }
  | { kind: "steps"; title?: string; steps: { name: string; detail: string }[] }
  | { kind: "visual"; visual: VisualKey; caption: string }
  | { kind: "tip"; body: string }
  | { kind: "compare"; title?: string; columns: string[]; rows: { label: string; cells: string[] }[] }
  /** A picture of the thing being explained. Keep the caption to one short line. */
  | { kind: "pic"; pic: PicKey; caption: string }
  );

export type GuideSection = { id: string; title: string; blocks: GuideBlock[] };

export type Mistake = { mistake: string; why: string; instead: string };

export type GuideChapter = {
  id: string;
  title: string;
  /** One sentence: what this chapter answers. */
  question: string;
  /** Up to 3 bullets for people who stop reading here. */
  tldr: string[];
  sections: GuideSection[];
  mistakes?: Mistake[];
  /** Hero slugs that are especially relevant (e.g. good box runners). */
  heroes?: { slug: string; note: string }[];
};

/* ------------------------------------------------------------------ */
/* Heroes                                                              */
/* ------------------------------------------------------------------ */

export type PhaseGuide = {
  where: string;
  goal: string;
  do: string[];
  spike: string;
};

export type BuildItemNote = {
  /** Item name exactly as in the game data. */
  item: string;
  /** Why this item, for this hero, in this build. One short line. */
  why: string;
};

export type Playstyle = {
  id: string;
  /** e.g. "Gun carry", "Spirit burst", "Frontline tank" */
  name: string;
  /** The idea in one sentence. */
  idea: string;
  /** Why it works with this hero's kit. */
  why: string[];
  /** How playing this build feels different: where to be, what to look for. */
  howToPlay: string[];
  /** Ability to max first, then the order, by ability name. */
  skillOrder?: string[];
  /** Ordered item path by phase. Item names must match game data. */
  items: Record<PhaseKey, BuildItemNote[]>;
  /** Swap-ins depending on the enemy team. */
  situational?: BuildItemNote[];
  weakAgainst: string[];
  /** Filled by the data script: high-rank win rate and sample size for this item core. */
  coreItems?: string[];
};

export type HeroGuide = {
  /** Patch the advice was written for. The page warns when the live patch is newer. */
  writtenFor: string;
  job: string;
  tldr: string[];
  /** Tips per ability slot (1–4). */
  abilities: Record<number, string[]>;
  phases: Record<PhaseKey, PhaseGuide>;
  playstyles: Playstyle[];
  /** Hero-specific mistakes. General ones live in the guide's mistakes chapter. */
  mistakes: Mistake[];
  /** Short written notes on matchups. Data matchups come from the API. */
  matchups?: { hard: { hero: string; why: string }[]; easy: { hero: string; why: string }[] };
  /** Box routes, camps or objectives this hero is especially good at. */
  farming?: string[];
};

/* ------------------------------------------------------------------ */
/* Items                                                               */
/* ------------------------------------------------------------------ */

export type ItemPurpose =
  | "gun-damage"
  | "spirit-damage"
  | "survival"
  | "sustain"
  | "mobility"
  | "cooldowns"
  | "anti-heal"
  | "crowd-control"
  | "counter"
  | "support"
  | "farming"
  | "utility";

export type ItemNote = {
  /** Plain-language "what it does", one or two sentences. */
  plain: string;
  purposes: ItemPurpose[];
  /** When it's a good buy: game state and timing. */
  buyWhen: string;
  /** What to look for in the match that says "buy this". */
  lookFor?: string;
  /** Heroes or item effects it counters. */
  counters?: string[];
  /** What beats it, or when it's a waste. */
  weakTo?: string;
  /** Builds into / built from, in plain words. */
  tip?: string;
};
