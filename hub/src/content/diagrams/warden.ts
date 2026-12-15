import type { HeroDiagrams } from "./types";

const warden: HeroDiagrams = {
  1: {
    alt: "Warden throws a flask that damages enemies it hits and cuts their weapon damage and move speed.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 106 Q140 30 225 100", win: [0.08, 0.3], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [228, 102], time: 0.3, tone: "spirit", r: 46 },
      { t: "zone", shape: "circle", at: [228, 102], r: 40, win: [0.3, 0.5], tone: "spirit" },
      { t: "unit", who: "enemy", at: [212, 92] },
      { t: "unit", who: "enemy", at: [246, 116] },
      { t: "tag", at: [228, 50], text: "-weapon dmg", win: [0.34, 0.88], tone: "weapon" },
      { t: "tag", at: [228, 162], text: "slow", win: [0.36, 0.88], tone: "cold" },
    ],
  },
  2: {
    alt: "Warden gains a barrier that soaks incoming bullets, then uses the bonus move speed to run.",
    els: [
      { t: "path", d: "M60 110 L250 135" },
      { t: "pulse", at: [60, 110], time: 0.1, tone: "vitality", r: 28 },
      { t: "unit", who: "clone", at: [60, 110], r: 19, show: [0.1, 0.88], move: { path: "M60 110 L250 135", win: [0.4, 0.6] } },
      { t: "unit", who: "you", at: [60, 110], label: "You", move: { path: "M60 110 L250 135", win: [0.4, 0.6] } },
      { t: "unit", who: "enemy", at: [170, 40] },
      { t: "shot", path: "M162 48 L74 97", win: [0.12, 0.22], tone: "weapon", count: 4, gap: 0.05 },
      { t: "tag", at: [60, 70], text: "barrier", win: [0.12, 0.4], tone: "vitality" },
      { t: "tag", at: [250, 100], text: "+move speed", win: [0.6, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "Warden curses an enemy; they stay near their spot instead of moving away in time, so they take damage and are rooted in place.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "shot", path: "M72 108 L208 102", win: [0.06, 0.15], tone: "spirit" },
      { t: "zone", shape: "circle", at: [220, 100], r: 30, win: [0.15, 0.6], tone: "spirit", dashed: true, fill: 0.06 },
      { t: "unit", who: "enemy", at: [220, 100], move: { path: "M220 100 L234 108 L224 98", win: [0.2, 0.55] }, dim: [{ win: [0.6, 0.86], to: 0.5 }] },
      { t: "tag", at: [220, 55], text: "escape?", win: [0.18, 0.55], tone: "spirit" },
      { t: "pulse", at: [220, 100], time: 0.6, tone: "spirit", r: 36 },
      { t: "zone", shape: "circle", at: [220, 100], r: 16, win: [0.6, 0.86], tone: "spirit", fill: 0.4 },
      { t: "tag", at: [220, 55], text: "rooted", win: [0.62, 0.86], tone: "spirit" },
      { t: "bar", at: [220, 140], from: 1, to: 0.55, time: 0.6, tone: "vitality" },
    ],
  },
  4: {
    alt: "Warden charges for two seconds, then sends out pulses that damage every enemy around him and heal him for the damage dealt.",
    els: [
      { t: "zone", shape: "circle", at: [160, 105], r: 70, win: [0.05, 0.3], tone: "spirit", dashed: true, fill: 0.05 },
      { t: "zone", shape: "circle", at: [160, 105], r: 70, win: [0.3, 0.85], tone: "spirit", fill: 0.18 },
      { t: "unit", who: "you", at: [160, 105], label: "You" },
      { t: "bar", at: [160, 76], from: 0.25, to: 0.9, time: 0.6, tone: "vitality" },
      { t: "tag", at: [160, 62], text: "charging", win: [0.05, 0.3] },
      { t: "pulse", at: [160, 105], time: 0.3, tone: "spirit", r: 74 },
      { t: "pulse", at: [160, 105], time: 0.45, tone: "spirit", r: 74 },
      { t: "pulse", at: [160, 105], time: 0.6, tone: "spirit", r: 74 },
      { t: "unit", who: "enemy", at: [212, 80] },
      { t: "unit", who: "enemy", at: [110, 140] },
      { t: "unit", who: "enemy", at: [200, 145] },
      { t: "shot", path: "M212 80 L160 105", win: [0.35, 0.47], tone: "vitality", count: 3, gap: 0.12 },
      { t: "shot", path: "M110 140 L160 105", win: [0.37, 0.49], tone: "vitality", count: 3, gap: 0.12 },
      { t: "shot", path: "M200 145 L160 105", win: [0.36, 0.48], tone: "vitality", count: 3, gap: 0.12 },
      { t: "tag", at: [160, 62], text: "+heal", win: [0.45, 0.85], tone: "vitality" },
      { t: "text", at: [272, 185], text: "11m radius" },
    ],
  },
};

export default warden;
