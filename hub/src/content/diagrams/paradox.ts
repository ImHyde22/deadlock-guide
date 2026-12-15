import type { HeroDiagrams } from "./types";

const paradox: HeroDiagrams = {
  1: {
    alt: "Paradox throws a grenade that pulses three times, each pulse bigger, slowing the enemy and stacking a damage amp on them.",
    els: [
      { t: "unit", who: "you", at: [50, 140], label: "You" },
      { t: "shot", path: "M60 133 Q120 30 200 105", win: [0.05, 0.2], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "circle", at: [200, 105], r: 25, win: [0.22, 0.4], tone: "spirit", fill: 0.2 },
      { t: "zone", shape: "circle", at: [200, 105], r: 35, win: [0.4, 0.55], tone: "spirit", fill: 0.2 },
      { t: "zone", shape: "circle", at: [200, 105], r: 45, win: [0.55, 0.85], tone: "spirit", fill: 0.2 },
      { t: "pulse", at: [200, 105], time: 0.25, tone: "spirit", r: 28 },
      { t: "pulse", at: [200, 105], time: 0.4, tone: "spirit", r: 38 },
      { t: "pulse", at: [200, 105], time: 0.55, tone: "spirit", r: 48 },
      { t: "unit", who: "enemy", at: [215, 100], move: { path: "M215 100 L238 100", win: [0.25, 0.85] }, stay: true },
      { t: "tag", at: [250, 48], text: "amp x1", win: [0.25, 0.4], tone: "spirit" },
      { t: "tag", at: [250, 48], text: "amp x2", win: [0.4, 0.55], tone: "spirit" },
      { t: "tag", at: [250, 48], text: "amp x3", win: [0.55, 0.88], tone: "spirit" },
      { t: "tag", at: [200, 172], text: "time slow", win: [0.27, 0.88], tone: "cold" },
    ],
  },
  2: {
    alt: "Paradox puts up a time wall that freezes enemy bullets in place while her own bullets pass through it faster and harder.",
    els: [
      { t: "zone", shape: "poly", points: "154 30 166 30 166 170 154 170", win: [0.05, 0.9], tone: "spirit", fill: 0.4 },
      { t: "pulse", at: [160, 100], time: 0.05, tone: "spirit", r: 40 },
      { t: "unit", who: "you", at: [60, 100], label: "You" },
      { t: "unit", who: "enemy", at: [270, 100], label: "Enemy" },
      { t: "shot", path: "M258 112 L170 112", win: [0.1, 0.2], tone: "weapon" },
      { t: "shot", path: "M258 120 L170 120", win: [0.15, 0.25], tone: "weapon" },
      { t: "shot", path: "M258 128 L170 128", win: [0.2, 0.3], tone: "weapon" },
      { t: "zone", shape: "circle", at: [170, 112], r: 4, win: [0.2, 0.85], tone: "weapon", fill: 1 },
      { t: "zone", shape: "circle", at: [170, 120], r: 4, win: [0.25, 0.85], tone: "weapon", fill: 1 },
      { t: "zone", shape: "circle", at: [170, 128], r: 4, win: [0.3, 0.85], tone: "weapon", fill: 1 },
      { t: "tag", at: [200, 155], text: "frozen", win: [0.3, 0.88], tone: "cold" },
      { t: "shot", path: "M72 85 L160 85", win: [0.4, 0.5], tone: "weapon", count: 3, gap: 0.08 },
      { t: "shot", path: "M160 85 L258 94", win: [0.5, 0.54], tone: "weapon", shape: "bolt", count: 3, gap: 0.08 },
      { t: "tag", at: [215, 65], text: "+speed +damage", win: [0.5, 0.88], tone: "weapon" },
    ],
  },
  3: {
    alt: "Paradox charges a shot behind cover, steps out and fires, time-stopping the enemy it hits.",
    els: [
      { t: "wall", x: 90, y: 20, w: 14, h: 100 },
      { t: "zone", shape: "circle", at: [60, 70], r: 17, win: [0.05, 0.36], tone: "spirit", grow: true, dashed: true },
      { t: "unit", who: "you", at: [60, 70], label: "You", move: { path: "M60 70 L60 140", win: [0.36, 0.45] }, stay: true },
      { t: "tag", at: [60, 40], text: "charge", win: [0.08, 0.36], tone: "spirit" },
      { t: "shot", path: "M72 138 L253 110", win: [0.46, 0.54], tone: "spirit", shape: "bolt", trail: true },
      { t: "unit", who: "enemy", at: [265, 108], dim: [{ win: [0.54, 0.88], to: 0.45 }] },
      { t: "pulse", at: [265, 108], time: 0.54, tone: "cold", r: 30 },
      { t: "tag", at: [265, 78], text: "time stop", win: [0.55, 0.88], tone: "cold" },
    ],
  },
  4: {
    alt: "Paradox fires a projectile at an enemy hero and swaps places with them, pulling them into her team.",
    els: [
      { t: "unit", who: "ally", at: [95, 50], label: "Ally" },
      { t: "unit", who: "you", at: [60, 100], label: "You", move: { path: "M60 100 L250 100", win: [0.32, 0.44] }, stay: true },
      { t: "unit", who: "enemy", at: [250, 100], label: "Enemy", move: { path: "M250 100 L60 100", win: [0.32, 0.44] }, stay: true },
      { t: "shot", path: "M72 100 L238 100", win: [0.1, 0.3], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [250, 100], time: 0.3, tone: "spirit", r: 30 },
      { t: "pulse", at: [60, 100], time: 0.44, tone: "spirit", r: 30 },
      { t: "pulse", at: [250, 100], time: 0.44, tone: "spirit", r: 30 },
      { t: "tag", at: [155, 75], text: "swap", win: [0.32, 0.6], tone: "spirit" },
      { t: "shot", path: "M102 60 L66 92", win: [0.5, 0.58], tone: "weapon", count: 3, gap: 0.06 },
    ],
  },
};

export default paradox;
