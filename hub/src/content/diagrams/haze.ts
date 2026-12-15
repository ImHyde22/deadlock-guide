import type { HeroDiagrams } from "./types";

const haze: HeroDiagrams = {
  1: {
    alt: "Haze throws a dagger that puts the enemy to sleep, walks around behind them, and opens fire, which wakes them up.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You", move: { path: "M60 110 Q170 175 255 120", win: [0.32, 0.58] }, stay: true },
      { t: "shot", path: "M72 110 L198 105", win: [0.08, 0.22], tone: "spirit", shape: "blade" },
      { t: "unit", who: "enemy", at: [210, 105], dim: [{ win: [0.23, 0.74], to: 0.35 }] },
      { t: "tag", at: [210, 75], text: "asleep", win: [0.24, 0.72], tone: "cold" },
      { t: "shot", path: "M248 116 L220 108", win: [0.62, 0.66], tone: "weapon", count: 4, gap: 0.03 },
      { t: "pulse", at: [210, 105], time: 0.74, tone: "weapon", r: 22 },
      { t: "tag", at: [210, 75], text: "wake up", win: [0.75, 0.9], tone: "weapon" },
    ],
  },
  2: {
    alt: "Haze turns invisible and sprints past an enemy, staying out of the short range where enemies can still see her.",
    els: [
      { t: "zone", shape: "circle", at: [165, 115], r: 35, win: [0.1, 0.88], tone: "enemy", dashed: true, fill: 0.08 },
      { t: "unit", who: "enemy", at: [165, 115], label: "Enemy" },
      { t: "path", d: "M45 150 Q165 15 280 140", dashed: true },
      { t: "unit", who: "you", at: [45, 150], label: "You", move: { path: "M45 150 Q165 15 280 140", win: [0.18, 0.6] }, stay: true, hide: [[0.12, 0.88]] },
      { t: "tag", at: [60, 115], text: "invisible", win: [0.12, 0.6], tone: "dark" },
      { t: "tag", at: [165, 70], text: "sees close", win: [0.1, 0.88], tone: "enemy" },
    ],
  },
  3: {
    alt: "Passive: every bullet Haze lands on the same target adds a stack, and her bullet damage on that target keeps rising.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 110], label: "Enemy" },
      { t: "shot", path: "M72 110 L228 110", win: [0.1, 0.18], tone: "weapon", count: 8, gap: 0.05 },
      { t: "pulse", at: [240, 110], time: 0.2, tone: "weapon", r: 16 },
      { t: "pulse", at: [240, 110], time: 0.35, tone: "weapon", r: 24 },
      { t: "pulse", at: [240, 110], time: 0.5, tone: "weapon", r: 34 },
      { t: "tag", at: [240, 70], text: "+stacks", win: [0.2, 0.5], tone: "weapon" },
      { t: "tag", at: [240, 70], text: "+bullet dmg", win: [0.52, 0.88], tone: "weapon" },
      { t: "text", at: [160, 185], text: "Passive" },
    ],
  },
  4: {
    alt: "Haze spins and fires at every enemy around her with perfect accuracy, while enemies outside the radius are left alone.",
    els: [
      { t: "zone", shape: "circle", at: [150, 105], r: 75, win: [0.08, 0.88], tone: "weapon", grow: true, dashed: true, fill: 0.06 },
      { t: "unit", who: "you", at: [150, 105], label: "You" },
      { t: "unit", who: "enemy", at: [95, 60] },
      { t: "unit", who: "enemy", at: [210, 70] },
      { t: "unit", who: "enemy", at: [190, 155] },
      { t: "unit", who: "enemy", at: [285, 165] },
      { t: "shot", path: "M150 105 L95 60", win: [0.15, 0.2], tone: "weapon", count: 6, gap: 0.11 },
      { t: "shot", path: "M150 105 L210 70", win: [0.18, 0.23], tone: "weapon", count: 6, gap: 0.11 },
      { t: "shot", path: "M150 105 L190 155", win: [0.21, 0.26], tone: "weapon", count: 6, gap: 0.11 },
      { t: "tag", at: [150, 22], text: "perfect aim", win: [0.2, 0.88], tone: "weapon" },
      { t: "text", at: [272, 140], text: "16m radius" },
    ],
  },
};

export default haze;
