import type { HeroDiagrams } from "./types";

const mina: HeroDiagrams = {
  1: {
    alt: "Mina rakes a cone in front of her, finishing off a low enemy and troopers, and heals for each kill.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "zone", shape: "poly", points: "72,110 240,50 240,170", win: [0.12, 0.28], tone: "spirit", fill: 0.3 },
      { t: "unit", who: "enemy", at: [190, 92], dim: [{ win: [0.25, 0.88], to: 0.15 }] },
      { t: "bar", at: [190, 64], from: 0.3, to: 0, time: 0.2, tone: "vitality" },
      { t: "unit", who: "enemy-trooper", at: [175, 140], dim: [{ win: [0.25, 0.88], to: 0.15 }] },
      { t: "unit", who: "enemy-trooper", at: [215, 130], dim: [{ win: [0.25, 0.88], to: 0.15 }] },
      { t: "pulse", at: [190, 92], time: 0.2, tone: "spirit", r: 22 },
      { t: "shot", path: "M180 95 L72 108", win: [0.3, 0.45], tone: "vitality" },
      { t: "shot", path: "M168 136 L72 112", win: [0.32, 0.47], tone: "vitality" },
      { t: "shot", path: "M207 128 L72 112", win: [0.34, 0.49], tone: "vitality" },
      { t: "bar", at: [60, 80], from: 0.4, to: 0.8, time: 0.5, tone: "vitality" },
      { t: "tag", at: [60, 62], text: "heal per kill", win: [0.5, 0.88], tone: "vitality" },
    ],
  },
  2: {
    alt: "Mina disperses into an untargetable cloud and flies away, so an incoming ability misses her.",
    els: [
      { t: "path", d: "M90 120 L150 45" },
      { t: "unit", who: "you", at: [90, 120], label: "You", move: { path: "M90 120 L150 45", win: [0.22, 0.4] }, stay: true, hide: [[0.2, 0.42]] },
      { t: "unit", who: "enemy", at: [275, 120] },
      { t: "shot", path: "M262 120 L95 120", win: [0.12, 0.42], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [95, 120], time: 0.42, tone: "paper", r: 16 },
      { t: "tag", at: [225, 50], text: "untargetable", win: [0.24, 0.6], tone: "dark" },
      { t: "tag", at: [95, 160], text: "miss", win: [0.43, 0.8] },
    ],
  },
  3: {
    alt: "Passive: Mina's hits build up a meter on the enemy until it fills and she bites for a burst of spirit damage.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 110] },
      { t: "shot", path: "M72 110 L228 110", win: [0.1, 0.18], tone: "weapon", count: 5, gap: 0.07 },
      { t: "bar", at: [224, 80], from: 0, to: 1, time: 0.2, tone: "spirit", w: 14 },
      { t: "bar", at: [240, 80], from: 0, to: 1, time: 0.32, tone: "spirit", w: 14 },
      { t: "bar", at: [256, 80], from: 0, to: 1, time: 0.44, tone: "spirit", w: 14 },
      { t: "pulse", at: [240, 110], time: 0.52, tone: "spirit", r: 38 },
      { t: "tag", at: [240, 62], text: "bite!", win: [0.52, 0.88], tone: "spirit" },
      { t: "text", at: [160, 180], text: "Passive" },
    ],
  },
  4: {
    alt: "Mina releases a cloud of bats that seek out enemies, dealing spirit damage and silencing them.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 105 Q140 40 205 58", win: [0.1, 0.28], tone: "spirit", shape: "blade", count: 3, gap: 0.05 },
      { t: "shot", path: "M62 110 Q160 110 243 105", win: [0.1, 0.28], tone: "spirit", shape: "blade", count: 3, gap: 0.05 },
      { t: "shot", path: "M62 115 Q140 175 208 150", win: [0.1, 0.28], tone: "spirit", shape: "blade", count: 3, gap: 0.05 },
      { t: "unit", who: "enemy", at: [215, 55], dim: [{ win: [0.3, 0.85], to: 0.55 }] },
      { t: "unit", who: "enemy", at: [255, 105], dim: [{ win: [0.3, 0.85], to: 0.55 }] },
      { t: "unit", who: "enemy", at: [220, 150], dim: [{ win: [0.3, 0.85], to: 0.55 }] },
      { t: "pulse", at: [215, 55], time: 0.3, tone: "spirit", r: 20 },
      { t: "pulse", at: [255, 105], time: 0.3, tone: "spirit", r: 20 },
      { t: "pulse", at: [220, 150], time: 0.3, tone: "spirit", r: 20 },
      { t: "tag", at: [262, 80], text: "silence", win: [0.32, 0.88], tone: "dark" },
    ],
  },
};

export default mina;
