import type { HeroDiagrams } from "./types";

const wraith: HeroDiagrams = {
  1: {
    alt: "Wraith's bullets on an enemy summon cards, which she then throws and they curve in to hit the target.",
    els: [
      { t: "unit", who: "you", at: [60, 120], label: "You" },
      { t: "unit", who: "enemy", at: [250, 95] },
      { t: "bar", at: [250, 67], from: 1, to: 0.45, time: 0.68, tone: "vitality" },
      { t: "shot", path: "M72 117 L238 97", win: [0.05, 0.13], tone: "weapon", count: 4, gap: 0.05 },
      { t: "zone", shape: "poly", points: "50,86 58,86 58,98 50,98", win: [0.3, 0.54], tone: "spirit", fill: 0.7 },
      { t: "zone", shape: "poly", points: "63,86 71,86 71,98 63,98", win: [0.34, 0.54], tone: "spirit", fill: 0.7 },
      { t: "tag", at: [60, 76], text: "+cards", win: [0.3, 0.52], tone: "spirit" },
      { t: "shot", path: "M58 92 Q150 15 240 88", win: [0.52, 0.68], tone: "spirit", shape: "square" },
      { t: "shot", path: "M66 96 Q170 170 240 100", win: [0.54, 0.68], tone: "spirit", shape: "square" },
      { t: "pulse", at: [250, 95], time: 0.68, tone: "spirit", r: 30 },
    ],
  },
  2: {
    alt: "After a short delay Wraith vanishes and teleports to a spot behind the enemy, then shoots them from the flank.",
    els: [
      { t: "unit", who: "you", at: [50, 140], label: "You", hide: [[0.3, 0.95]] },
      { t: "tag", at: [50, 110], text: "1s delay", win: [0.06, 0.3] },
      { t: "zone", shape: "circle", at: [260, 60], r: 18, win: [0.06, 0.3], tone: "spirit", dashed: true, fill: 0.05 },
      { t: "path", d: "M60 132 L250 66" },
      { t: "pulse", at: [50, 140], time: 0.3, tone: "spirit", r: 26 },
      { t: "pulse", at: [260, 60], time: 0.3, tone: "spirit", r: 26 },
      { t: "unit", who: "you", at: [260, 60], show: [0.3, 0.92] },
      { t: "unit", who: "enemy", at: [190, 130] },
      { t: "shot", path: "M254 70 L196 120", win: [0.45, 0.55], tone: "weapon", count: 4, gap: 0.05 },
      { t: "tag", at: [190, 165], text: "flanked", win: [0.5, 0.88], tone: "weapon" },
    ],
  },
  3: {
    alt: "Wraith boosts her fire rate for a few seconds and every bullet also deals bonus spirit damage.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [255, 110] },
      { t: "bar", at: [255, 82], from: 1, to: 0.3, time: 0.6, tone: "vitality" },
      { t: "shot", path: "M72 110 L243 110", win: [0.0, 0.1], tone: "weapon", count: 2, gap: 0.1 },
      { t: "pulse", at: [60, 110], time: 0.25, tone: "vitality", r: 30 },
      { t: "zone", shape: "circle", at: [60, 110], r: 16, win: [0.25, 0.85], tone: "vitality", fill: 0.12 },
      { t: "tag", at: [60, 76], text: "+fire rate", win: [0.27, 0.85], tone: "vitality" },
      { t: "shot", path: "M72 106 L243 106", win: [0.3, 0.38], tone: "weapon", count: 8, gap: 0.035 },
      { t: "shot", path: "M72 114 L243 114", win: [0.32, 0.4], tone: "spirit", count: 8, gap: 0.035 },
      { t: "tag", at: [255, 68], text: "+spirit dmg", win: [0.4, 0.85], tone: "spirit" },
    ],
  },
  4: {
    alt: "Wraith lifts an enemy into the air and then slams them down toward the spot she aims at, next to her ally.",
    els: [
      { t: "unit", who: "you", at: [50, 90], label: "You" },
      { t: "unit", who: "ally", at: [70, 150], label: "Ally" },
      { t: "beam", from: [62, 90], to: [198, 90], win: [0.1, 0.45], tone: "spirit", width: 2, dashed: true },
      { t: "zone", shape: "circle", at: [210, 90], r: 17, win: [0.12, 0.45], tone: "spirit", fill: 0.3 },
      { t: "tag", at: [210, 60], text: "lifted", win: [0.12, 0.45], tone: "spirit" },
      { t: "zone", shape: "circle", at: [125, 140], r: 20, win: [0.12, 0.58], tone: "spirit", dashed: true, fill: 0.05 },
      { t: "unit", who: "enemy", at: [210, 90], move: { path: "M210 90 L125 140", win: [0.45, 0.58] } },
      { t: "pulse", at: [125, 140], time: 0.58, tone: "paper", r: 36 },
      { t: "tag", at: [125, 178], text: "slam", win: [0.6, 0.88] },
    ],
  },
};

export default wraith;
