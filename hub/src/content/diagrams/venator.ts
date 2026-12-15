import type { HeroDiagrams } from "./types";

const venator: HeroDiagrams = {
  1: {
    alt: "Venator lobs a bouncing grenade into enemies; the burning enemy takes less healing and hurts the enemy standing next to it.",
    els: [
      { t: "unit", who: "you", at: [40, 150], label: "You" },
      { t: "shot", path: "M52 145 Q105 50 160 125 Q185 85 205 110", win: [0.08, 0.38], tone: "weapon", shape: "orb", trail: true },
      { t: "pulse", at: [160, 125], time: 0.27, tone: "paper", r: 12 },
      { t: "pulse", at: [205, 110], time: 0.38, tone: "fire", r: 48 },
      { t: "zone", shape: "circle", at: [205, 110], r: 40, win: [0.38, 0.55], tone: "fire", fill: 0.25 },
      { t: "unit", who: "enemy", at: [212, 104] },
      { t: "zone", shape: "circle", at: [212, 104], r: 17, win: [0.4, 0.88], tone: "fire", fill: 0.3 },
      { t: "unit", who: "enemy", at: [272, 62] },
      { t: "beam", from: [212, 104], to: [272, 62], win: [0.5, 0.85], tone: "fire", width: 2, dashed: true },
      { t: "pulse", at: [272, 62], time: 0.55, tone: "fire", r: 22 },
      { t: "tag", at: [212, 70], text: "burn", win: [0.4, 0.88], tone: "fire" },
      { t: "tag", at: [212, 140], text: "-healing", win: [0.44, 0.88], tone: "fire" },
    ],
  },
  2: {
    alt: "Venator's shotgun blast knocks an enemy back into a wall, stunning them and dealing bonus damage.",
    els: [
      { t: "wall", x: 270, y: 40, w: 14, h: 120 },
      { t: "unit", who: "you", at: [60, 100], label: "You" },
      { t: "zone", shape: "poly", points: "74,100 200,68 200,132", win: [0.1, 0.24], tone: "weapon", fill: 0.35 },
      { t: "unit", who: "enemy", at: [180, 100], move: { path: "M180 100 L257 100", win: [0.22, 0.38] }, dim: [{ win: [0.4, 0.85], to: 0.5 }] },
      { t: "pulse", at: [180, 100], time: 0.22, tone: "weapon", r: 24 },
      { t: "pulse", at: [260, 100], time: 0.38, tone: "paper", r: 30 },
      { t: "tag", at: [250, 70], text: "stun", win: [0.4, 0.88] },
      { t: "tag", at: [250, 140], text: "+dmg", win: [0.4, 0.88], tone: "weapon" },
      { t: "text", at: [150, 180], text: "Near wall = stun" },
    ],
  },
  3: {
    alt: "Venator kicks a trap that arms after a moment; an enemy steps on it and is damaged, immobilized and revealed.",
    els: [
      { t: "unit", who: "you", at: [50, 100], label: "You" },
      { t: "shot", path: "M62 104 L175 130", win: [0.04, 0.14], tone: "spirit", shape: "square" },
      { t: "unit", who: "turret", at: [180, 130], r: 7, show: [0.14, 0.5] },
      { t: "pulse", at: [180, 130], time: 0.22, tone: "paper", r: 14 },
      { t: "tag", at: [180, 160], text: "armed", win: [0.22, 0.42] },
      { t: "unit", who: "enemy", at: [262, 60], move: { path: "M262 60 L182 124", win: [0.3, 0.5] }, stay: true },
      { t: "pulse", at: [182, 126], time: 0.5, tone: "spirit", r: 30 },
      { t: "zone", shape: "circle", at: [182, 124], r: 17, win: [0.5, 0.88], tone: "cold", fill: 0.3 },
      { t: "zone", shape: "circle", at: [182, 124], r: 28, win: [0.52, 0.88], tone: "paper", dashed: true, fill: 0 },
      { t: "tag", at: [182, 88], text: "immobilize", win: [0.52, 0.88], tone: "cold" },
      { t: "tag", at: [182, 168], text: "revealed", win: [0.54, 0.88] },
    ],
  },
  4: {
    alt: "Venator fires three crossbow stakes at an enemy; the last stake is blessed and executes the low health target.",
    els: [
      { t: "unit", who: "you", at: [50, 100], label: "You" },
      { t: "unit", who: "enemy", at: [250, 100], dim: [{ win: [0.57, 0.88], to: 0.15 }] },
      { t: "bar", at: [250, 72], from: 0.9, to: 0.2, time: 0.3, tone: "enemy" },
      { t: "shot", path: "M62 100 L238 100", win: [0.1, 0.2], tone: "weapon", shape: "bolt", count: 2, gap: 0.14 },
      { t: "pulse", at: [250, 100], time: 0.2, tone: "weapon", r: 24 },
      { t: "pulse", at: [250, 100], time: 0.34, tone: "weapon", r: 24 },
      { t: "shot", path: "M62 100 L238 100", win: [0.45, 0.55], tone: "brass", shape: "bolt" },
      { t: "pulse", at: [250, 100], time: 0.55, tone: "brass", r: 38 },
      { t: "tag", at: [150, 82], text: "blessed", win: [0.45, 0.56], tone: "brass" },
      { t: "tag", at: [250, 58], text: "execute", win: [0.57, 0.88], tone: "brass" },
      { t: "text", at: [160, 180], text: "3 stakes" },
    ],
  },
};

export default venator;
