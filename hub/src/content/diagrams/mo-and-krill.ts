import type { HeroDiagrams } from "./types";

const moAndKrill: HeroDiagrams = {
  1: {
    alt: "Mo and Krill damage every enemy nearby and heal from it, healing more from the enemy hero than from the trooper.",
    els: [
      { t: "zone", shape: "circle", at: [150, 105], r: 72, win: [0.1, 0.8], tone: "spirit", grow: true },
      { t: "pulse", at: [150, 105], time: 0.12, tone: "spirit", r: 72 },
      { t: "unit", who: "you", at: [150, 105], label: "You" },
      { t: "bar", at: [150, 76], from: 0.35, to: 0.85, time: 0.45, tone: "vitality" },
      { t: "unit", who: "enemy", at: [205, 70], label: "Enemy" },
      { t: "unit", who: "enemy-trooper", at: [100, 150] },
      { t: "shot", path: "M205 70 L150 105", win: [0.25, 0.4], tone: "vitality", count: 4, gap: 0.08 },
      { t: "shot", path: "M100 150 L150 105", win: [0.28, 0.43], tone: "vitality" },
      { t: "tag", at: [150, 60], text: "+heal", win: [0.45, 0.85], tone: "vitality" },
      { t: "text", at: [270, 185], text: "9m radius" },
    ],
  },
  2: {
    alt: "Mo and Krill tunnel underground toward the enemies, then burst out under them, knocking them up and slowing them.",
    els: [
      { t: "path", d: "M45 160 L200 100", dashed: true },
      { t: "unit", who: "you", at: [45, 160], label: "You", move: { path: "M45 160 L200 100", win: [0.1, 0.45] }, hide: [[0.1, 0.45]] },
      { t: "tag", at: [110, 115], text: "underground", win: [0.12, 0.44] },
      { t: "pulse", at: [200, 100], time: 0.46, tone: "spirit", r: 50 },
      { t: "zone", shape: "circle", at: [200, 100], r: 45, win: [0.46, 0.62], tone: "spirit" },
      { t: "unit", who: "enemy", at: [178, 72], move: { path: "M178 72 L178 58 L178 72", win: [0.46, 0.6] }, stay: true },
      { t: "unit", who: "enemy", at: [232, 112], move: { path: "M232 112 L232 98 L232 112", win: [0.46, 0.6] }, stay: true },
      { t: "tag", at: [200, 35], text: "knockup", win: [0.48, 0.66] },
      { t: "tag", at: [200, 35], text: "slow", win: [0.66, 0.88], tone: "cold" },
    ],
  },
  3: {
    alt: "Mo and Krill spray sand in a cone, damaging and disarming the enemy so they stop shooting.",
    els: [
      { t: "unit", who: "you", at: [60, 100], label: "You" },
      { t: "unit", who: "enemy", at: [240, 100], label: "Enemy" },
      { t: "shot", path: "M228 100 L72 100", win: [0.0, 0.1], tone: "weapon", count: 3, gap: 0.04 },
      { t: "zone", shape: "poly", points: "72 100 290 45 290 155", win: [0.2, 0.62], tone: "brass", fill: 0.2 },
      { t: "shot", path: "M72 100 L230 80", win: [0.2, 0.3], tone: "brass", count: 4, gap: 0.08 },
      { t: "shot", path: "M72 100 L230 120", win: [0.24, 0.34], tone: "brass", count: 4, gap: 0.08 },
      { t: "pulse", at: [240, 100], time: 0.3, tone: "brass", r: 24 },
      { t: "tag", at: [240, 68], text: "disarm", win: [0.32, 0.88] },
      { t: "text", at: [160, 185], text: "25m range" },
    ],
  },
  4: {
    alt: "Mo and Krill grab an adjacent enemy and hold them stunned while an ally shoots them; if the target dies, Mo and Krill gain max health.",
    els: [
      { t: "unit", who: "ally", at: [60, 60], label: "Ally" },
      { t: "unit", who: "you", at: [150, 115], label: "You" },
      { t: "unit", who: "enemy", at: [185, 115], dim: [{ win: [0.15, 0.58], to: 0.55 }, { win: [0.6, 0.9], to: 0.15 }] },
      { t: "beam", from: [150, 115], to: [185, 115], win: [0.12, 0.58], tone: "spirit", width: 5 },
      { t: "pulse", at: [185, 115], time: 0.2, tone: "spirit", r: 22 },
      { t: "pulse", at: [185, 115], time: 0.38, tone: "spirit", r: 22 },
      { t: "shot", path: "M70 66 L178 110", win: [0.22, 0.32], tone: "weapon", count: 4, gap: 0.06 },
      { t: "bar", at: [185, 90], from: 0.9, to: 0, time: 0.5, tone: "enemy" },
      { t: "tag", at: [195, 76], text: "stun", win: [0.15, 0.55] },
      { t: "tag", at: [150, 76], text: "+max HP", win: [0.6, 0.88], tone: "vitality" },
      { t: "text", at: [270, 185], text: "2.4s hold" },
    ],
  },
};

export default moAndKrill;
