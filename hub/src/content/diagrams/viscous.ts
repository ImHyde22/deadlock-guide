import type { HeroDiagrams } from "./types";

const viscous: HeroDiagrams = {
  1: {
    alt: "Viscous throws a ball of goo that damages enemies and leaves a puddle that slows anyone walking through it.",
    els: [
      { t: "unit", who: "you", at: [50, 115], label: "You" },
      { t: "shot", path: "M62 110 Q140 20 225 100", win: [0.08, 0.3], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [225, 100], time: 0.3, tone: "spirit", r: 45 },
      { t: "zone", shape: "circle", at: [225, 100], r: 40, win: [0.3, 0.88], tone: "cold", grow: true },
      { t: "unit", who: "enemy", at: [208, 90] },
      { t: "unit", who: "enemy", at: [240, 115], move: { path: "M240 115 L256 128", win: [0.35, 0.88] } },
      { t: "tag", at: [225, 48], text: "slow", win: [0.34, 0.88], tone: "cold" },
      { t: "text", at: [225, 175], text: "5m radius" },
    ],
  },
  2: {
    alt: "Viscous encases an ally in a goo cube that blocks all incoming damage and heals them while they wait.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 108 L205 102", win: [0.06, 0.18], tone: "vitality", shape: "orb" },
      { t: "zone", shape: "poly", points: "194,76 246,76 246,128 194,128", win: [0.18, 0.86], tone: "vitality", fill: 0.3 },
      { t: "unit", who: "ally", at: [220, 102] },
      { t: "bar", at: [220, 60], from: 0.3, to: 0.8, time: 0.55, tone: "vitality" },
      { t: "unit", who: "enemy", at: [292, 102] },
      { t: "shot", path: "M280 102 L250 102", win: [0.25, 0.32], tone: "weapon", count: 5, gap: 0.06 },
      { t: "tag", at: [220, 46], text: "protected", win: [0.22, 0.86], tone: "vitality" },
    ],
  },
  3: {
    alt: "Viscous makes a goo fist appear far away under enemies standing behind their troopers, knocking them up and slowing them.",
    els: [
      { t: "unit", who: "you", at: [40, 110], label: "You" },
      { t: "path", d: "M55 110 L220 108" },
      { t: "unit", who: "enemy-trooper", at: [140, 92] },
      { t: "unit", who: "enemy-trooper", at: [140, 128] },
      { t: "zone", shape: "circle", at: [250, 108], r: 34, win: [0.08, 0.25], tone: "weapon", dashed: true, fill: 0.05 },
      { t: "zone", shape: "circle", at: [250, 108], r: 34, win: [0.25, 0.42], tone: "weapon", fill: 0.3 },
      { t: "pulse", at: [250, 108], time: 0.25, tone: "paper", r: 42 },
      { t: "unit", who: "enemy", at: [240, 92], move: { path: "M240 92 L240 80 L240 92", win: [0.25, 0.45] } },
      { t: "unit", who: "enemy", at: [262, 122], move: { path: "M262 122 L262 110 L262 122", win: [0.25, 0.45] } },
      { t: "tag", at: [250, 58], text: "knockup", win: [0.27, 0.5] },
      { t: "tag", at: [250, 58], text: "slow", win: [0.52, 0.88], tone: "cold" },
      { t: "text", at: [150, 180], text: "40m range" },
    ],
  },
  4: {
    alt: "Viscous rolls as a goo ball, bounces off a wall and slams into a group of enemies, stunning them on impact.",
    els: [
      { t: "wall", x: 105, y: 18, w: 95, h: 12 },
      { t: "path", d: "M40 150 L150 44 L215 120" },
      { t: "unit", who: "you", at: [40, 150], label: "You", r: 14, move: { path: "M40 150 L150 44 L215 120", win: [0.08, 0.5] } },
      { t: "pulse", at: [150, 40], time: 0.34, tone: "paper", r: 22 },
      { t: "tag", at: [100, 55], text: "bounce", win: [0.34, 0.55] },
      { t: "pulse", at: [222, 118], time: 0.5, tone: "spirit", r: 48 },
      { t: "unit", who: "enemy", at: [248, 100], dim: [{ win: [0.5, 0.85], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [252, 136], dim: [{ win: [0.5, 0.85], to: 0.5 }] },
      { t: "tag", at: [250, 72], text: "stun", win: [0.52, 0.85] },
    ],
  },
};

export default viscous;
