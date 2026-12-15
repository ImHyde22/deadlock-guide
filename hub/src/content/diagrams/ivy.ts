import type { HeroDiagrams } from "./types";

const ivy: HeroDiagrams = {
  1: {
    alt: "Ivy throws a patch of thorns under enemies that damages them and slows them while they stand in it.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 108 Q130 50 205 105", win: [0.04, 0.16], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "circle", at: [205, 105], r: 55, win: [0.16, 0.88], tone: "spirit", grow: true },
      { t: "unit", who: "enemy", at: [185, 92], move: { path: "M185 92 L200 80", win: [0.18, 0.88] } },
      { t: "unit", who: "enemy", at: [228, 125], move: { path: "M228 125 L245 135", win: [0.18, 0.88] } },
      { t: "pulse", at: [192, 86], time: 0.3, tone: "spirit", r: 18 },
      { t: "pulse", at: [236, 130], time: 0.45, tone: "spirit", r: 18 },
      { t: "pulse", at: [196, 83], time: 0.6, tone: "spirit", r: 18 },
      { t: "tag", at: [205, 40], text: "slow", win: [0.22, 0.88], tone: "cold" },
      { t: "text", at: [270, 185], text: "6m radius" },
    ],
  },
  2: {
    alt: "Ivy links to an ally, and a heal on the ally is copied to Ivy as well.",
    els: [
      { t: "beam", from: [80, 110], to: [230, 110], win: [0.08, 0.9], tone: "vitality", width: 2, dashed: true },
      { t: "unit", who: "you", at: [80, 110], label: "You" },
      { t: "unit", who: "ally", at: [230, 110], label: "Ally" },
      { t: "pulse", at: [230, 110], time: 0.3, tone: "vitality", r: 30 },
      { t: "bar", at: [230, 80], from: 0.4, to: 0.8, time: 0.3, tone: "vitality" },
      { t: "tag", at: [230, 62], text: "+heal", win: [0.3, 0.88], tone: "vitality" },
      { t: "shot", path: "M218 110 L92 110", win: [0.38, 0.52], tone: "vitality", count: 3, gap: 0.04 },
      { t: "pulse", at: [80, 110], time: 0.55, tone: "vitality", r: 30 },
      { t: "bar", at: [80, 80], from: 0.4, to: 0.8, time: 0.55, tone: "vitality" },
      { t: "tag", at: [80, 62], text: "copied", win: [0.55, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "Ivy turns to stone and smashes the ground, stunning nearby enemies and healing herself.",
    els: [
      { t: "zone", shape: "circle", at: [160, 110], r: 58, win: [0.15, 0.4], tone: "spirit", grow: true, fill: 0.25 },
      { t: "zone", shape: "circle", at: [160, 110], r: 14, win: [0.1, 0.85], tone: "brass", fill: 0.3 },
      { t: "unit", who: "you", at: [160, 110], label: "You" },
      { t: "pulse", at: [160, 110], time: 0.15, tone: "paper", r: 62 },
      { t: "unit", who: "enemy", at: [112, 85], dim: [{ win: [0.17, 0.7], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [208, 78], dim: [{ win: [0.17, 0.7], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [205, 140], dim: [{ win: [0.17, 0.7], to: 0.5 }] },
      { t: "tag", at: [250, 60], text: "stun", win: [0.18, 0.7] },
      { t: "bar", at: [160, 74], from: 0.35, to: 0.65, time: 0.3, tone: "vitality" },
      { t: "tag", at: [160, 58], text: "+heal", win: [0.3, 0.85], tone: "vitality" },
    ],
  },
  4: {
    alt: "Ivy flies an ally over the enemy and drops them, causing a spirit explosion where the ally lands.",
    els: [
      { t: "path", d: "M70 150 Q150 40 240 90" },
      { t: "unit", who: "you", at: [35, 150], label: "You", move: { path: "M35 150 Q110 30 190 55", win: [0.08, 0.5] } },
      { t: "unit", who: "ally", at: [70, 150], label: "Ally", move: { path: "M70 150 Q150 40 240 90", win: [0.08, 0.5] } },
      { t: "zone", shape: "circle", at: [240, 90], r: 45, win: [0.08, 0.5], tone: "spirit", dashed: true, fill: 0.04 },
      { t: "zone", shape: "circle", at: [240, 90], r: 45, win: [0.5, 0.8], tone: "spirit", fill: 0.3 },
      { t: "pulse", at: [240, 90], time: 0.5, tone: "spirit", r: 52 },
      { t: "unit", who: "enemy", at: [212, 128] },
      { t: "unit", who: "enemy", at: [280, 100] },
      { t: "tag", at: [270, 38], text: "spirit dmg", win: [0.52, 0.88], tone: "spirit" },
    ],
  },
};

export default ivy;
