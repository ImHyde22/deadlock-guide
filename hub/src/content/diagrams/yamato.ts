import type { HeroDiagrams } from "./types";

const yamato: HeroDiagrams = {
  1: {
    alt: "Yamato charges up her sword, then releases a long straight slash that hits every enemy in the line.",
    els: [
      { t: "zone", shape: "circle", at: [40, 100], r: 16, win: [0.05, 0.4], tone: "spirit", grow: true, dashed: true },
      { t: "unit", who: "you", at: [40, 100], label: "You" },
      { t: "tag", at: [40, 68], text: "charge", win: [0.05, 0.4], tone: "spirit" },
      { t: "zone", shape: "poly", points: "55,96 300,92 300,108 55,104", win: [0.4, 0.56], tone: "spirit", fill: 0.55 },
      { t: "unit", who: "enemy", at: [160, 100] },
      { t: "unit", who: "enemy", at: [260, 100] },
      { t: "bar", at: [160, 72], from: 1, to: 0.45, time: 0.42, tone: "vitality" },
      { t: "bar", at: [260, 72], from: 1, to: 0.45, time: 0.44, tone: "vitality" },
      { t: "pulse", at: [160, 100], time: 0.42, tone: "spirit", r: 24 },
      { t: "pulse", at: [260, 100], time: 0.44, tone: "spirit", r: 24 },
      { t: "text", at: [160, 180], text: "Long line" },
    ],
  },
  2: {
    alt: "Yamato throws a grappling hook at an enemy, reels herself to them, and hits and slows them when she lands.",
    els: [
      { t: "path", d: "M50 140 L225 86" },
      { t: "shot", path: "M62 136 L228 86", win: [0.06, 0.18], tone: "paper", shape: "bolt" },
      { t: "beam", from: [62, 136], to: [228, 86], win: [0.18, 0.45], tone: "paper", width: 1.5 },
      { t: "unit", who: "you", at: [50, 140], label: "You", move: { path: "M50 140 L222 87", win: [0.22, 0.45] } },
      { t: "unit", who: "enemy", at: [245, 80] },
      { t: "pulse", at: [240, 82], time: 0.45, tone: "weapon", r: 30 },
      { t: "zone", shape: "circle", at: [245, 80], r: 18, win: [0.46, 0.88], tone: "cold" },
      { t: "tag", at: [250, 48], text: "slow", win: [0.48, 0.88], tone: "cold" },
    ],
  },
  3: {
    alt: "Yamato slashes in front of her, hurting enemies and cutting their fire rate, and heals because she hit a hero.",
    els: [
      { t: "unit", who: "you", at: [70, 105], label: "You" },
      { t: "bar", at: [70, 74], from: 0.4, to: 0.75, time: 0.5, tone: "vitality" },
      { t: "zone", shape: "poly", points: "82,105 205,48 235,76 245,105 235,134 205,162", win: [0.12, 0.35], tone: "spirit", fill: 0.35 },
      { t: "unit", who: "enemy", at: [195, 82] },
      { t: "unit", who: "enemy", at: [205, 130] },
      { t: "pulse", at: [195, 82], time: 0.2, tone: "spirit", r: 22 },
      { t: "pulse", at: [205, 130], time: 0.2, tone: "spirit", r: 22 },
      { t: "tag", at: [270, 105], text: "-fire rate", win: [0.24, 0.85], tone: "weapon" },
      { t: "shot", path: "M195 82 L82 102", win: [0.32, 0.46], tone: "vitality", count: 2, gap: 0.05 },
      { t: "shot", path: "M205 130 L82 108", win: [0.33, 0.47], tone: "vitality", count: 2, gap: 0.05 },
      { t: "tag", at: [70, 60], text: "+heal", win: [0.5, 0.85], tone: "vitality" },
    ],
  },
  4: {
    alt: "Yamato transforms into her shadow form, invincible at first so incoming bullets do nothing, then all her abilities refresh.",
    els: [
      { t: "pulse", at: [110, 110], time: 0.1, tone: "dark", r: 40 },
      { t: "zone", shape: "circle", at: [110, 110], r: 26, win: [0.1, 0.88], tone: "dark", grow: true, fill: 0.45 },
      { t: "unit", who: "you", at: [110, 110], label: "You" },
      { t: "unit", who: "enemy", at: [260, 105] },
      { t: "shot", path: "M248 106 L138 110", win: [0.14, 0.24], tone: "weapon", count: 5, gap: 0.04 },
      { t: "tag", at: [110, 70], text: "invincible", win: [0.12, 0.44] },
      { t: "pulse", at: [110, 110], time: 0.48, tone: "spirit", r: 34 },
      { t: "tag", at: [110, 70], text: "abilities reset", win: [0.5, 0.88], tone: "spirit" },
      { t: "text", at: [210, 180], text: "60% faster casts" },
    ],
  },
};

export default yamato;
