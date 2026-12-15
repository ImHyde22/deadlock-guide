import type { HeroDiagrams } from "./types";

const pocket: HeroDiagrams = {
  1: {
    alt: "Pocket channels a barrage of projectiles onto an enemy, slowing them, and each hero hit stacks up his damage amp.",
    els: [
      { t: "unit", who: "you", at: [60, 140], label: "You" },
      { t: "zone", shape: "circle", at: [220, 105], r: 38, win: [0.25, 0.85], tone: "cold", dashed: true, fill: 0.1 },
      { t: "unit", who: "enemy", at: [220, 105] },
      { t: "shot", path: "M66 130 Q130 20 200 85", win: [0.1, 0.25], tone: "spirit" },
      { t: "shot", path: "M66 130 Q140 20 240 112", win: [0.2, 0.35], tone: "spirit" },
      { t: "shot", path: "M66 130 Q130 30 212 128", win: [0.3, 0.45], tone: "spirit" },
      { t: "shot", path: "M66 130 Q140 20 225 98", win: [0.4, 0.55], tone: "spirit" },
      { t: "pulse", at: [200, 85], time: 0.25, tone: "spirit", r: 22 },
      { t: "pulse", at: [240, 112], time: 0.35, tone: "spirit", r: 22 },
      { t: "pulse", at: [212, 128], time: 0.45, tone: "spirit", r: 22 },
      { t: "pulse", at: [225, 98], time: 0.55, tone: "spirit", r: 22 },
      { t: "tag", at: [220, 58], text: "slow", win: [0.27, 0.88], tone: "cold" },
      { t: "tag", at: [60, 112], text: "+amp", win: [0.3, 0.88], tone: "spirit" },
      { t: "text", at: [265, 185], text: "2s channel" },
    ],
  },
  2: {
    alt: "Pocket sends his cloak flying forward through enemies, damaging them, then teleports to where the cloak is.",
    els: [
      { t: "path", d: "M60 100 L250 100", dashed: true },
      { t: "unit", who: "enemy", at: [140, 82] },
      { t: "unit", who: "enemy", at: [180, 118] },
      { t: "unit", who: "clone", at: [60, 100], r: 9, show: [0.1, 0.57], move: { path: "M60 100 L250 100", win: [0.1, 0.45] }, stay: true },
      { t: "pulse", at: [140, 82], time: 0.25, tone: "spirit", r: 20 },
      { t: "pulse", at: [180, 118], time: 0.32, tone: "spirit", r: 20 },
      { t: "unit", who: "you", at: [60, 100], label: "You", move: { path: "M60 100 L250 100", win: [0.55, 0.57] }, stay: true },
      { t: "pulse", at: [60, 100], time: 0.55, tone: "spirit", r: 26 },
      { t: "pulse", at: [250, 100], time: 0.57, tone: "spirit", r: 26 },
      { t: "tag", at: [250, 70], text: "teleport", win: [0.57, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Pocket hides in his satchel to escape incoming fire, then pops out and blasts nearby enemies with spirit damage.",
    els: [
      { t: "unit", who: "you", at: [140, 105], label: "You", hide: [[0.15, 0.5]] },
      { t: "unit", who: "box", at: [140, 105], r: 10, show: [0.15, 0.5] },
      { t: "unit", who: "enemy", at: [205, 70] },
      { t: "unit", who: "enemy", at: [210, 140] },
      { t: "shot", path: "M195 76 L150 100", win: [0.18, 0.28], tone: "weapon", count: 3, gap: 0.06 },
      { t: "tag", at: [140, 72], text: "escape", win: [0.16, 0.5] },
      { t: "pulse", at: [140, 105], time: 0.5, tone: "spirit", r: 85 },
      { t: "zone", shape: "circle", at: [140, 105], r: 80, win: [0.5, 0.85], tone: "spirit", fill: 0.15 },
      { t: "pulse", at: [205, 70], time: 0.54, tone: "spirit", r: 20 },
      { t: "pulse", at: [210, 140], time: 0.54, tone: "spirit", r: 20 },
      { t: "text", at: [270, 185], text: "12m radius" },
    ],
  },
  4: {
    alt: "Pocket afflicts every enemy near him with damage over time that cannot kill them.",
    els: [
      { t: "zone", shape: "circle", at: [160, 105], r: 80, win: [0.1, 0.85], tone: "spirit", grow: true, fill: 0.12 },
      { t: "unit", who: "you", at: [160, 105], label: "You" },
      { t: "unit", who: "enemy", at: [95, 70] },
      { t: "unit", who: "enemy", at: [230, 70] },
      { t: "unit", who: "enemy", at: [200, 160] },
      { t: "beam", from: [160, 105], to: [95, 70], win: [0.2, 0.85], tone: "spirit", width: 2, dashed: true },
      { t: "beam", from: [160, 105], to: [230, 70], win: [0.2, 0.85], tone: "spirit", width: 2, dashed: true },
      { t: "beam", from: [160, 105], to: [200, 160], win: [0.2, 0.85], tone: "spirit", width: 2, dashed: true },
      { t: "bar", at: [95, 44], from: 1, to: 0.35, time: 0.45, tone: "enemy" },
      { t: "bar", at: [230, 44], from: 0.3, to: 0.04, time: 0.45, tone: "enemy" },
      { t: "bar", at: [200, 178], from: 0.9, to: 0.3, time: 0.45, tone: "enemy" },
      { t: "tag", at: [230, 32], text: "non-lethal", win: [0.5, 0.88] },
      { t: "text", at: [272, 185], text: "9m radius" },
    ],
  },
};

export default pocket;
