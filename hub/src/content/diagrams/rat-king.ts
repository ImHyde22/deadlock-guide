import type { HeroDiagrams } from "./types";

const ratKing: HeroDiagrams = {
  1: {
    alt: "Rat King throws a scrap grenade that detonates three times, dealing bullet damage and slowing enemies caught in it.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M60 143 Q120 30 210 100", win: [0.05, 0.25], tone: "weapon", shape: "square" },
      { t: "zone", shape: "circle", at: [210, 100], r: 42, win: [0.28, 0.85], tone: "cold", dashed: true, fill: 0.1 },
      { t: "pulse", at: [210, 100], time: 0.28, tone: "weapon", r: 45 },
      { t: "pulse", at: [210, 100], time: 0.44, tone: "weapon", r: 45 },
      { t: "pulse", at: [210, 100], time: 0.6, tone: "weapon", r: 45 },
      { t: "unit", who: "enemy", at: [192, 84] },
      { t: "unit", who: "enemy", at: [232, 118] },
      { t: "tag", at: [210, 45], text: "slow", win: [0.3, 0.88], tone: "cold" },
      { t: "text", at: [265, 185], text: "3 blasts" },
    ],
  },
  2: {
    alt: "Rat King sends a swarm of rats that leap onto an enemy and bite faster and faster, dealing spirit damage and lowering bullet resist.",
    els: [
      { t: "unit", who: "you", at: [50, 100], label: "You" },
      { t: "shot", path: "M62 100 Q150 50 230 97", win: [0.1, 0.3], tone: "spirit", count: 5, gap: 0.03, trail: true },
      { t: "unit", who: "enemy", at: [240, 100], label: "Enemy" },
      { t: "pulse", at: [240, 100], time: 0.42, tone: "spirit", r: 22 },
      { t: "pulse", at: [240, 100], time: 0.54, tone: "spirit", r: 22 },
      { t: "pulse", at: [240, 100], time: 0.63, tone: "spirit", r: 22 },
      { t: "pulse", at: [240, 100], time: 0.69, tone: "spirit", r: 22 },
      { t: "pulse", at: [240, 100], time: 0.74, tone: "spirit", r: 22 },
      { t: "tag", at: [240, 70], text: "-bullet resist", win: [0.44, 0.88], tone: "weapon" },
    ],
  },
  3: {
    alt: "Rat King puts on scrap armor that gives a barrier, and while it holds some bullets shot at him bounce back to the shooter.",
    els: [
      { t: "zone", shape: "circle", at: [80, 100], r: 16, win: [0.1, 0.85], tone: "vitality", fill: 0.18 },
      { t: "pulse", at: [80, 100], time: 0.1, tone: "vitality", r: 32 },
      { t: "unit", who: "you", at: [80, 100], label: "You" },
      { t: "tag", at: [80, 66], text: "barrier", win: [0.12, 0.85], tone: "vitality" },
      { t: "unit", who: "enemy", at: [260, 100], label: "Enemy" },
      { t: "shot", path: "M248 95 L102 97", win: [0.25, 0.35], tone: "weapon", count: 4, gap: 0.06 },
      { t: "shot", path: "M102 105 L248 106", win: [0.36, 0.46], tone: "weapon", count: 2, gap: 0.12 },
      { t: "bar", at: [260, 72], from: 1, to: 0.65, time: 0.58, tone: "enemy" },
      { t: "tag", at: [175, 140], text: "deflect", win: [0.4, 0.88], tone: "weapon" },
    ],
  },
  4: {
    alt: "Rat King charges up and plants the banner of Ratannia, and allies near it gain move speed, slow immunity and take less damage.",
    els: [
      { t: "zone", shape: "circle", at: [120, 125], r: 14, win: [0.05, 0.3], tone: "brass", grow: true, dashed: true },
      { t: "unit", who: "you", at: [120, 125], label: "You" },
      { t: "zone", shape: "circle", at: [160, 100], r: 70, win: [0.3, 0.88], tone: "vitality", grow: true, fill: 0.12 },
      { t: "pulse", at: [160, 100], time: 0.3, tone: "brass", r: 40 },
      { t: "unit", who: "turret", at: [160, 85], r: 8, label: "Banner", show: [0.3, 0.88] },
      { t: "unit", who: "ally", at: [205, 125], label: "Ally" },
      { t: "tag", at: [55, 60], text: "+speed", win: [0.4, 0.88], tone: "vitality" },
      { t: "tag", at: [270, 60], text: "slow immune", win: [0.48, 0.88], tone: "cold" },
      { t: "tag", at: [262, 160], text: "-damage taken", win: [0.56, 0.88], tone: "vitality" },
      { t: "text", at: [265, 188], text: "20m radius" },
    ],
  },
};

export default ratKing;
