import type { HeroDiagrams } from "./types";

const drifter: HeroDiagrams = {
  1: {
    alt: "Drifter swipes in a cone ahead, dealing spirit damage to every enemy in it and bonus melee damage to the one up close.",
    els: [
      { t: "zone", shape: "poly", points: "102 110 240 45 240 175", win: [0.12, 0.35], tone: "spirit", fill: 0.3 },
      { t: "unit", who: "you", at: [85, 110], label: "You" },
      { t: "unit", who: "enemy", at: [140, 105] },
      { t: "unit", who: "enemy", at: [215, 140] },
      { t: "pulse", at: [140, 105], time: 0.2, tone: "weapon", r: 30 },
      { t: "pulse", at: [215, 140], time: 0.24, tone: "spirit", r: 22 },
      { t: "tag", at: [140, 78], text: "+melee", win: [0.22, 0.85], tone: "weapon" },
      { t: "tag", at: [215, 118], text: "spirit", win: [0.26, 0.85], tone: "spirit" },
      { t: "text", at: [160, 190], text: "Close range = bonus" },
    ],
  },
  2: {
    alt: "Drifter throws a mark that makes the enemy bleed, then recasts it to appear right behind them.",
    els: [
      { t: "path", d: "M60 110 L260 110", dashed: true },
      { t: "shot", path: "M72 110 L198 110", win: [0.08, 0.22], tone: "spirit", shape: "bolt" },
      { t: "unit", who: "enemy", at: [210, 110] },
      { t: "bar", at: [210, 82], from: 1, to: 0.7, time: 0.4, tone: "enemy" },
      { t: "tag", at: [210, 64], text: "bleed", win: [0.24, 0.88], tone: "spirit" },
      { t: "unit", who: "you", at: [60, 110], label: "You", move: { path: "M60 110 L250 110", win: [0.55, 0.58] }, hide: [[0.5, 0.6]] },
      { t: "pulse", at: [250, 110], time: 0.58, tone: "dark", r: 26 },
      { t: "tag", at: [250, 172], text: "behind them", win: [0.6, 0.88], tone: "paper" },
    ],
  },
  3: {
    alt: "An enemy with no allies near them is isolated: they leave a trail Drifter can follow, and he deals extra damage to them.",
    els: [
      { t: "unit", who: "enemy", at: [55, 45] },
      { t: "unit", who: "enemy", at: [90, 35] },
      { t: "path", d: "M190 40 Q220 80 250 120", tone: "spirit", dashed: true },
      { t: "unit", who: "enemy", at: [190, 40], move: { path: "M190 40 Q220 80 250 120", win: [0.05, 0.4] }, stay: true },
      { t: "tag", at: [275, 95], text: "isolated", win: [0.15, 0.88], tone: "spirit" },
      { t: "unit", who: "you", at: [90, 150], label: "You" },
      { t: "shot", path: "M102 146 L238 124", win: [0.45, 0.55], tone: "weapon", count: 4, gap: 0.05 },
      { t: "pulse", at: [250, 120], time: 0.6, tone: "weapon", r: 28 },
      { t: "tag", at: [250, 165], text: "+damage", win: [0.6, 0.88], tone: "weapon" },
    ],
  },
  4: {
    alt: "Drifter covers nearby enemies in darkness so they can barely see, then sprints in on them faster than normal.",
    els: [
      { t: "zone", shape: "circle", at: [200, 70], r: 30, win: [0.12, 0.88], tone: "dark", grow: true, fill: 0.6 },
      { t: "zone", shape: "circle", at: [235, 140], r: 30, win: [0.12, 0.88], tone: "dark", grow: true, fill: 0.6 },
      { t: "unit", who: "enemy", at: [200, 70] },
      { t: "unit", who: "enemy", at: [235, 140] },
      { t: "tag", at: [275, 75], text: "blind", win: [0.2, 0.88], tone: "dark" },
      { t: "path", d: "M50 110 L185 118", dashed: true },
      { t: "unit", who: "you", at: [50, 110], label: "You", move: { path: "M50 110 L185 118", win: [0.35, 0.5] }, stay: true },
      { t: "tag", at: [110, 150], text: "+sprint", win: [0.35, 0.7], tone: "vitality" },
    ],
  },
};

export default drifter;
