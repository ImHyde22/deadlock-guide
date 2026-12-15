import type { HeroDiagrams } from "./types";

const paige: HeroDiagrams = {
  1: {
    alt: "Paige conjures a dragon at a target spot that flies forward through a line of enemies, damaging them and leaving a burning trail.",
    els: [
      { t: "path", d: "M45 145 L80 100", dashed: true },
      { t: "unit", who: "you", at: [40, 150], label: "You" },
      { t: "pulse", at: [80, 100], time: 0.1, tone: "spirit", r: 22 },
      { t: "zone", shape: "poly", points: "80 88 150 88 150 112 80 112", win: [0.13, 0.85], tone: "fire", fill: 0.3 },
      { t: "zone", shape: "poly", points: "150 88 220 88 220 112 150 112", win: [0.25, 0.85], tone: "fire", fill: 0.3 },
      { t: "zone", shape: "poly", points: "220 88 295 88 295 112 220 112", win: [0.37, 0.85], tone: "fire", fill: 0.3 },
      { t: "unit", who: "enemy", at: [165, 100] },
      { t: "unit", who: "enemy", at: [245, 100] },
      { t: "shot", path: "M80 100 L295 100", win: [0.12, 0.5], tone: "spirit", shape: "blade" },
      { t: "pulse", at: [165, 100], time: 0.27, tone: "spirit", r: 22 },
      { t: "pulse", at: [245, 100], time: 0.41, tone: "spirit", r: 22 },
      { t: "tag", at: [205, 72], text: "burn", win: [0.45, 0.85], tone: "fire" },
    ],
  },
  2: {
    alt: "Paige shields an ally with a barrier, and while it holds the ally's bullets deal bonus damage.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M60 143 L142 97", win: [0.08, 0.2], tone: "vitality", shape: "orb" },
      { t: "pulse", at: [150, 90], time: 0.2, tone: "vitality", r: 30 },
      { t: "zone", shape: "circle", at: [150, 90], r: 16, win: [0.2, 0.85], tone: "vitality", fill: 0.15 },
      { t: "unit", who: "ally", at: [150, 90], label: "Ally" },
      { t: "tag", at: [150, 58], text: "barrier", win: [0.22, 0.85], tone: "vitality" },
      { t: "unit", who: "enemy", at: [275, 90] },
      { t: "shot", path: "M170 90 L263 90", win: [0.35, 0.45], tone: "weapon", shape: "bolt", count: 4, gap: 0.08 },
      { t: "bar", at: [275, 62], from: 1, to: 0.3, time: 0.55, tone: "enemy" },
      { t: "tag", at: [225, 125], text: "+weapon damage", win: [0.38, 0.85], tone: "weapon" },
    ],
  },
  3: {
    alt: "Paige marks an area that slows enemies inside, then it detonates, dealing spirit damage and immobilizing them.",
    els: [
      { t: "unit", who: "you", at: [40, 150], label: "You" },
      { t: "zone", shape: "circle", at: [190, 100], r: 48, win: [0.1, 0.45], tone: "cold", dashed: true, fill: 0.12 },
      { t: "unit", who: "enemy", at: [140, 80], move: { path: "M140 80 L168 90", win: [0.1, 0.45] }, stay: true, dim: [{ win: [0.47, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [238, 132], move: { path: "M238 132 L214 118", win: [0.1, 0.45] }, stay: true, dim: [{ win: [0.47, 0.88], to: 0.5 }] },
      { t: "tag", at: [190, 42], text: "slow", win: [0.12, 0.44], tone: "cold" },
      { t: "pulse", at: [190, 100], time: 0.45, tone: "spirit", r: 55 },
      { t: "zone", shape: "circle", at: [190, 100], r: 48, win: [0.45, 0.58], tone: "spirit", fill: 0.35 },
      { t: "tag", at: [190, 42], text: "immobilize", win: [0.47, 0.88] },
      { t: "text", at: [265, 185], text: "7.5m radius" },
    ],
  },
  4: {
    alt: "Paige sends spectral knights charging across the map, healing allies and damaging enemies, hitting harder the further they ride.",
    els: [
      { t: "unit", who: "you", at: [25, 100], label: "You" },
      { t: "path", d: "M40 50 L305 50", dashed: true },
      { t: "path", d: "M40 100 L305 100", dashed: true },
      { t: "path", d: "M40 150 L305 150", dashed: true },
      { t: "shot", path: "M40 50 L305 50", win: [0.1, 0.6], tone: "spirit", shape: "blade" },
      { t: "shot", path: "M40 100 L305 100", win: [0.1, 0.6], tone: "spirit", shape: "blade" },
      { t: "shot", path: "M40 150 L305 150", win: [0.1, 0.6], tone: "spirit", shape: "blade" },
      { t: "unit", who: "ally", at: [95, 50] },
      { t: "bar", at: [95, 26], from: 0.5, to: 0.62, time: 0.21, tone: "vitality" },
      { t: "pulse", at: [95, 50], time: 0.21, tone: "vitality", r: 18 },
      { t: "unit", who: "enemy", at: [265, 150] },
      { t: "bar", at: [265, 124], from: 1, to: 0.25, time: 0.54, tone: "enemy" },
      { t: "pulse", at: [265, 150], time: 0.54, tone: "spirit", r: 45 },
      { t: "tag", at: [265, 112], text: "amplified", win: [0.56, 0.88], tone: "spirit" },
      { t: "text", at: [160, 188], text: "Further = stronger" },
    ],
  },
};

export default paige;
