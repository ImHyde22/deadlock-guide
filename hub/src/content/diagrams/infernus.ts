import type { HeroDiagrams } from "./types";

const infernus: HeroDiagrams = {
  1: {
    alt: "Infernus spews napalm in a cone, damaging and slowing the enemy hero and the troopers behind them and coating them all.",
    els: [
      { t: "zone", shape: "poly", points: "65 110 270 45 270 175", win: [0.1, 0.4], tone: "fire", fill: 0.3 },
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "unit", who: "enemy", at: [160, 100] },
      { t: "unit", who: "enemy-trooper", at: [225, 80] },
      { t: "unit", who: "enemy-trooper", at: [240, 125] },
      { t: "pulse", at: [160, 100], time: 0.2, tone: "spirit", r: 24 },
      { t: "zone", shape: "circle", at: [160, 100], r: 17, win: [0.25, 0.88], tone: "fire", fill: 0.4 },
      { t: "tag", at: [160, 70], text: "napalm", win: [0.3, 0.88], tone: "fire" },
      { t: "tag", at: [160, 140], text: "slow", win: [0.3, 0.88], tone: "cold" },
      { t: "text", at: [160, 190], text: "20m range" },
    ],
  },
  2: {
    alt: "Infernus dashes forward and leaves a flaming trail behind him that burns the enemy who walks through it.",
    els: [
      { t: "zone", shape: "poly", points: "55 102 115 102 115 118 55 118", win: [0.17, 0.9], tone: "fire", fill: 0.45 },
      { t: "zone", shape: "poly", points: "115 102 175 102 175 118 115 118", win: [0.25, 0.9], tone: "fire", fill: 0.45 },
      { t: "zone", shape: "poly", points: "175 102 235 102 235 118 175 118", win: [0.33, 0.9], tone: "fire", fill: 0.45 },
      { t: "unit", who: "you", at: [50, 110], label: "You", move: { path: "M50 110 L260 110", win: [0.1, 0.38] }, stay: true },
      { t: "unit", who: "enemy", at: [150, 35], move: { path: "M150 35 L150 170", win: [0.4, 0.8] } },
      { t: "pulse", at: [150, 110], time: 0.6, tone: "fire", r: 26 },
      { t: "tag", at: [190, 80], text: "burn", win: [0.6, 0.88], tone: "fire" },
    ],
  },
  3: {
    alt: "Passive: Infernus's bullets set each enemy they hit on fire, and the burn keeps dealing spirit damage over time.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [235, 65] },
      { t: "unit", who: "enemy", at: [245, 150] },
      { t: "shot", path: "M72 106 L223 68", win: [0.1, 0.18], tone: "weapon", count: 3, gap: 0.05 },
      { t: "shot", path: "M72 114 L233 147", win: [0.25, 0.33], tone: "weapon", count: 3, gap: 0.05 },
      { t: "zone", shape: "circle", at: [235, 65], r: 18, win: [0.25, 0.88], tone: "fire", fill: 0.4 },
      { t: "zone", shape: "circle", at: [245, 150], r: 18, win: [0.4, 0.88], tone: "fire", fill: 0.4 },
      { t: "bar", at: [235, 40], from: 1, to: 0.55, time: 0.6, tone: "enemy" },
      { t: "bar", at: [245, 125], from: 1, to: 0.6, time: 0.7, tone: "enemy" },
      { t: "tag", at: [150, 160], text: "burn", win: [0.4, 0.88], tone: "fire" },
      { t: "text", at: [60, 185], text: "Passive" },
    ],
  },
  4: {
    alt: "Infernus becomes a living bomb, runs into the enemy group during the fuse, and explodes to damage and stun everyone nearby.",
    els: [
      { t: "path", d: "M50 150 L195 105", dashed: true },
      { t: "unit", who: "you", at: [50, 150], label: "You", move: { path: "M50 150 L195 105", win: [0.1, 0.3] } },
      { t: "pulse", at: [50, 150], time: 0.08, tone: "fire", r: 24 },
      { t: "zone", shape: "circle", at: [195, 105], r: 60, win: [0.3, 0.55], tone: "fire", dashed: true, fill: 0.06 },
      { t: "zone", shape: "circle", at: [195, 105], r: 60, win: [0.55, 0.72], tone: "spirit", fill: 0.35 },
      { t: "pulse", at: [195, 105], time: 0.55, tone: "paper", r: 70 },
      { t: "unit", who: "enemy", at: [160, 70], dim: [{ win: [0.56, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [240, 85], dim: [{ win: [0.56, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [225, 145], dim: [{ win: [0.56, 0.88], to: 0.5 }] },
      { t: "tag", at: [195, 30], text: "fuse", win: [0.3, 0.55], tone: "fire" },
      { t: "tag", at: [195, 30], text: "stun", win: [0.57, 0.88] },
      { t: "text", at: [280, 190], text: "12m radius" },
    ],
  },
};

export default infernus;
