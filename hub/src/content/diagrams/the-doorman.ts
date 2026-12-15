import type { HeroDiagrams } from "./types";

const theDoorman: HeroDiagrams = {
  1: {
    alt: "The Doorman throws a bell near enemies, then shoots it to set it off early, slowing them and lowering their accuracy.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 110 L195 110", win: [0.06, 0.2], tone: "spirit", shape: "orb" },
      { t: "unit", who: "turret", at: [200, 110], r: 7, show: [0.2, 0.46] },
      { t: "unit", who: "enemy", at: [228, 84] },
      { t: "unit", who: "enemy", at: [236, 136] },
      { t: "shot", path: "M62 110 L192 110", win: [0.34, 0.42], tone: "weapon", count: 2, gap: 0.03 },
      { t: "pulse", at: [200, 110], time: 0.46, tone: "spirit", r: 55 },
      { t: "zone", shape: "circle", at: [200, 110], r: 48, win: [0.46, 0.85], tone: "cold", fill: 0.15 },
      { t: "tag", at: [200, 50], text: "slow", win: [0.48, 0.88], tone: "cold" },
      { t: "tag", at: [200, 180], text: "-accuracy", win: [0.48, 0.88] },
      { t: "tag", at: [128, 92], text: "shoot it", win: [0.3, 0.46], tone: "weapon" },
    ],
  },
  2: {
    alt: "The Doorman and an ally walk into one door and come straight out of the other door far away.",
    els: [
      { t: "path", d: "M96 60 Q210 60 236 150", tone: "spirit", dashed: true },
      { t: "zone", shape: "poly", points: "90,40 96,40 96,80 90,80", win: [0, 1], tone: "spirit", fill: 0.7 },
      { t: "zone", shape: "poly", points: "236,130 242,130 242,170 236,170", win: [0, 1], tone: "spirit", fill: 0.7 },
      { t: "unit", who: "you", at: [55, 60], label: "You", move: { path: "M55 60 L92 60 M240 150 L288 150", win: [0.1, 0.45] } },
      { t: "unit", who: "ally", at: [25, 60], label: "Ally", move: { path: "M25 60 L92 60 M240 150 L262 150", win: [0.25, 0.6] } },
      { t: "pulse", at: [93, 60], time: 0.25, tone: "spirit", r: 22 },
      { t: "pulse", at: [93, 60], time: 0.51, tone: "spirit", r: 22 },
      { t: "pulse", at: [239, 150], time: 0.52, tone: "spirit", r: 22 },
      { t: "pulse", at: [239, 150], time: 0.26, tone: "spirit", r: 22 },
      { t: "tag", at: [93, 30], text: "in", win: [0.1, 0.88], tone: "spirit" },
      { t: "tag", at: [239, 120], text: "out", win: [0.1, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "The Doorman sends a luggage cart that pulls an enemy along its path and slams them into a wall.",
    els: [
      { t: "wall", x: 285, y: 50, w: 12, h: 100 },
      { t: "path", d: "M60 100 L272 100", dashed: true },
      { t: "unit", who: "you", at: [40, 130], label: "You" },
      { t: "unit", who: "enemy", at: [172, 100], move: { path: "M172 100 L273 100", win: [0.3, 0.5] }, dim: [{ win: [0.52, 0.88], to: 0.5 }] },
      { t: "unit", who: "turret", at: [60, 100], r: 9, label: "Cart", show: [0.08, 0.6], move: { path: "M60 100 L252 100", win: [0.1, 0.5] } },
      { t: "pulse", at: [180, 100], time: 0.3, tone: "spirit", r: 22 },
      { t: "pulse", at: [278, 100], time: 0.5, tone: "paper", r: 30 },
      { t: "tag", at: [265, 70], text: "wall stun", win: [0.52, 0.88] },
    ],
  },
  4: {
    alt: "The Doorman sends an enemy to the hotel; the enemy vanishes from the fight and must walk to the exit elevator to come back.",
    els: [
      { t: "unit", who: "you", at: [100, 140], label: "You" },
      { t: "unit", who: "enemy", at: [185, 140], hide: [[0.32, 0.85]] },
      { t: "beam", from: [100, 140], to: [185, 140], win: [0.08, 0.3], tone: "spirit", width: 2, dashed: true },
      { t: "shot", path: "M190 130 Q200 90 235 50", win: [0.3, 0.37], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "poly", points: "205,18 305,18 305,78 205,78", win: [0.3, 0.88], tone: "brass", dashed: true, fill: 0.08 },
      { t: "wall", x: 290, y: 32, w: 8, h: 22 },
      { t: "unit", who: "enemy", at: [228, 43], r: 7, show: [0.35, 0.86], move: { path: "M228 43 L280 43", win: [0.4, 0.82] }, stay: true },
      { t: "text", at: [255, 70], text: "Hotel" },
      { t: "tag", at: [185, 112], text: "checked in", win: [0.34, 0.6], tone: "spirit" },
      { t: "pulse", at: [185, 140], time: 0.85, tone: "spirit", r: 26 },
    ],
  },
};

export default theDoorman;
