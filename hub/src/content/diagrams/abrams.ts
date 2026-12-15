import type { HeroDiagrams } from "./types";

// Example spec. Each diagram shows one idea: what the ability does and the one thing to notice.
const abrams: HeroDiagrams = {
  1: {
    alt: "Abrams drains every enemy near him over a few seconds and heals from it.",
    els: [
      { t: "zone", shape: "circle", at: [150, 110], r: 70, win: [0.1, 0.8], tone: "spirit", grow: true },
      { t: "unit", who: "you", at: [150, 110], label: "You" },
      { t: "bar", at: [150, 80], from: 0.35, to: 0.8, time: 0.45, tone: "vitality" },
      { t: "unit", who: "enemy", at: [205, 75] },
      { t: "unit", who: "enemy", at: [100, 150] },
      { t: "beam", from: [205, 75], to: [150, 110], win: [0.2, 0.8], tone: "spirit", width: 2, dashed: true },
      { t: "beam", from: [100, 150], to: [150, 110], win: [0.2, 0.8], tone: "spirit", width: 2, dashed: true },
      { t: "shot", path: "M205 75 L150 110", win: [0.25, 0.4], tone: "vitality", count: 4, gap: 0.1 },
      { t: "shot", path: "M100 150 L150 110", win: [0.28, 0.43], tone: "vitality", count: 4, gap: 0.1 },
      { t: "tag", at: [150, 62], text: "+heal", win: [0.45, 0.85], tone: "vitality" },
      { t: "text", at: [270, 185], text: "8m radius" },
    ],
  },
  2: {
    alt: "Abrams charges forward, scoops up an enemy and pins them into a wall, stunning them.",
    els: [
      { t: "wall", x: 270, y: 40, w: 14, h: 120 },
      { t: "path", d: "M50 100 L255 100" },
      { t: "unit", who: "you", at: [50, 100], label: "You", move: { path: "M50 100 L240 100", win: [0.1, 0.5] } },
      { t: "unit", who: "enemy", at: [160, 100], move: { path: "M160 100 L257 100", win: [0.33, 0.5] }, dim: [{ win: [0.5, 0.85], to: 0.5 }] },
      { t: "pulse", at: [257, 100], time: 0.5, tone: "paper", r: 30 },
      { t: "tag", at: [250, 70], text: "stun", win: [0.52, 0.88] },
      { t: "text", at: [150, 180], text: "Wall = stun" },
    ],
  },
  3: {
    alt: "Passive: damage Abrams takes is partly regenerated back over the next few seconds.",
    els: [
      { t: "unit", who: "you", at: [110, 110], label: "You" },
      { t: "bar", at: [110, 78], from: 1, to: 0.45, time: 0.25, tone: "vitality" },
      { t: "unit", who: "enemy", at: [260, 110], label: "Enemy" },
      { t: "shot", path: "M250 110 L122 110", win: [0.1, 0.24], tone: "weapon", count: 3, gap: 0.04 },
      { t: "zone", shape: "circle", at: [110, 110], r: 22, win: [0.32, 0.85], tone: "vitality", fill: 0.15 },
      { t: "bar", at: [110, 90], from: 0, to: 0.7, time: 0.55, tone: "vitality", w: 44 },
      { t: "tag", at: [110, 62], text: "regen", win: [0.35, 0.85], tone: "vitality" },
      { t: "text", at: [160, 185], text: "Passive: no button" },
    ],
  },
  4: {
    alt: "Abrams leaps high, lands in a group of enemies and stuns everyone in the impact area.",
    els: [
      { t: "path", d: "M50 160 Q130 0 215 105" },
      { t: "unit", who: "you", at: [50, 160], label: "You", move: { path: "M50 160 Q130 0 215 105", win: [0.08, 0.42] } },
      { t: "zone", shape: "circle", at: [215, 105], r: 48, win: [0.08, 0.42], tone: "spirit", dashed: true, fill: 0.05 },
      { t: "zone", shape: "circle", at: [215, 105], r: 48, win: [0.42, 0.6], tone: "spirit", fill: 0.35 },
      { t: "pulse", at: [215, 105], time: 0.42, tone: "paper", r: 55 },
      { t: "unit", who: "enemy", at: [190, 80], dim: [{ win: [0.43, 0.85], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [245, 125], dim: [{ win: [0.43, 0.85], to: 0.5 }] },
      { t: "tag", at: [215, 50], text: "stun", win: [0.45, 0.85] },
    ],
  },
};

export default abrams;
