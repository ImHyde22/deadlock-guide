import type { HeroDiagrams } from "./types";

const lash: HeroDiagrams = {
  1: {
    alt: "Lash jumps high, then dives down and stomps, damaging enemies in front of him; the higher the dive, the bigger the hit.",
    els: [
      { t: "path", d: "M50 150 Q80 20 140 100" },
      { t: "unit", who: "you", at: [50, 150], label: "You", move: { path: "M50 150 Q80 20 140 100", win: [0.05, 0.4] } },
      { t: "zone", shape: "poly", points: "152,100 275,50 275,150", win: [0.4, 0.75], tone: "spirit", fill: 0.35 },
      { t: "pulse", at: [140, 100], time: 0.4, tone: "paper", r: 40 },
      { t: "unit", who: "enemy", at: [220, 85] },
      { t: "unit", who: "enemy", at: [240, 122] },
      { t: "pulse", at: [220, 85], time: 0.44, tone: "spirit", r: 20 },
      { t: "pulse", at: [240, 122], time: 0.44, tone: "spirit", r: 20 },
      { t: "tag", at: [230, 38], text: "big hit", win: [0.44, 0.88], tone: "spirit" },
      { t: "text", at: [170, 185], text: "Height = damage" },
    ],
  },
  2: {
    alt: "Lash latches onto a target and pulls himself through the air to it, which also gives back his air jumps and dashes.",
    els: [
      { t: "path", d: "M50 150 L212 72" },
      { t: "unit", who: "enemy", at: [238, 60] },
      { t: "beam", from: [50, 150], to: [238, 60], win: [0.08, 0.4], tone: "paper", width: 2 },
      { t: "unit", who: "you", at: [50, 150], label: "You", move: { path: "M50 150 L212 72", win: [0.12, 0.4] }, stay: true },
      { t: "pulse", at: [212, 72], time: 0.4, tone: "vitality", r: 24 },
      { t: "tag", at: [140, 52], text: "jumps reset", win: [0.42, 0.88], tone: "vitality" },
      { t: "text", at: [130, 185], text: "30m range" },
    ],
  },
  3: {
    alt: "Lash whips everything in a cone in front of him and heals for part of the damage dealt; hitting two heroes heals more.",
    els: [
      { t: "unit", who: "you", at: [70, 110], label: "You" },
      { t: "zone", shape: "poly", points: "82,110 260,55 260,165", win: [0.12, 0.3], tone: "spirit", fill: 0.3 },
      { t: "beam", from: [80, 106], to: [210, 82], win: [0.12, 0.25], tone: "spirit", width: 3 },
      { t: "beam", from: [80, 114], to: [215, 140], win: [0.12, 0.25], tone: "spirit", width: 3 },
      { t: "unit", who: "enemy", at: [220, 80] },
      { t: "unit", who: "enemy", at: [225, 140] },
      { t: "pulse", at: [220, 80], time: 0.2, tone: "spirit", r: 20 },
      { t: "pulse", at: [225, 140], time: 0.2, tone: "spirit", r: 20 },
      { t: "shot", path: "M210 82 L82 108", win: [0.28, 0.45], tone: "vitality", count: 3, gap: 0.05 },
      { t: "shot", path: "M215 138 L82 112", win: [0.28, 0.45], tone: "vitality", count: 3, gap: 0.05 },
      { t: "bar", at: [70, 80], from: 0.35, to: 0.8, time: 0.5, tone: "vitality" },
      { t: "tag", at: [70, 62], text: "+heal", win: [0.5, 0.88], tone: "vitality" },
    ],
  },
  4: {
    alt: "Lash latches whips onto several enemies, lifts and stuns them, then slams them down where he aims, damaging and slowing them.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "beam", from: [70, 105], to: [165, 55], win: [0.08, 0.45], tone: "spirit", width: 2 },
      { t: "beam", from: [72, 110], to: [140, 110], win: [0.14, 0.45], tone: "spirit", width: 2 },
      { t: "beam", from: [70, 115], to: [185, 150], win: [0.2, 0.45], tone: "spirit", width: 2 },
      { t: "unit", who: "enemy", at: [165, 55], move: { path: "M165 55 L243 90", win: [0.45, 0.55] }, stay: true, dim: [{ win: [0.25, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [140, 110], move: { path: "M140 110 L240 118", win: [0.45, 0.55] }, stay: true, dim: [{ win: [0.25, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [185, 150], move: { path: "M185 150 L270 108", win: [0.45, 0.55] }, stay: true, dim: [{ win: [0.25, 0.88], to: 0.5 }] },
      { t: "tag", at: [165, 30], text: "lift + stun", win: [0.25, 0.45] },
      { t: "zone", shape: "circle", at: [252, 105], r: 38, win: [0.55, 0.75], tone: "spirit", fill: 0.3 },
      { t: "pulse", at: [252, 105], time: 0.55, tone: "paper", r: 48 },
      { t: "tag", at: [252, 58], text: "slam", win: [0.57, 0.88], tone: "spirit" },
      { t: "tag", at: [252, 165], text: "slow", win: [0.6, 0.88], tone: "cold" },
    ],
  },
};

export default lash;
