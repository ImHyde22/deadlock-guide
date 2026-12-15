import type { HeroDiagrams } from "./types";

const holliday: HeroDiagrams = {
  1: {
    alt: "Holliday throws a powder keg, then shoots it to set it off early, knocking up nearby enemies and setting them on fire.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M60 105 Q125 40 195 105", win: [0.05, 0.2], tone: "brass", shape: "square" },
      { t: "unit", who: "box", at: [200, 110], show: [0.2, 0.46] },
      { t: "shot", path: "M62 110 L190 110", win: [0.38, 0.44], tone: "weapon", count: 2, gap: 0.02 },
      { t: "pulse", at: [200, 110], time: 0.46, tone: "fire", r: 50 },
      { t: "zone", shape: "circle", at: [200, 110], r: 42, win: [0.46, 0.85], tone: "fire", fill: 0.25 },
      { t: "unit", who: "enemy", at: [180, 85], move: { path: "M180 85 L180 68 L180 85", win: [0.46, 0.6] } },
      { t: "unit", who: "enemy", at: [228, 130], move: { path: "M228 130 L228 113 L228 130", win: [0.46, 0.6] } },
      { t: "tag", at: [200, 40], text: "knockup", win: [0.48, 0.7] },
      { t: "tag", at: [200, 175], text: "burn", win: [0.5, 0.88], tone: "fire" },
    ],
  },
  2: {
    alt: "Holliday steps on her bounce pad, flies over into a group of enemies and explodes on landing, damaging them.",
    els: [
      { t: "unit", who: "turret", at: [85, 150], label: "Pad" },
      { t: "path", d: "M85 150 Q150 0 225 95", dashed: true },
      { t: "unit", who: "you", at: [40, 150], label: "You", move: { path: "M40 150 L85 150 Q150 0 225 95", win: [0.05, 0.45] } },
      { t: "pulse", at: [85, 150], time: 0.13, tone: "paper", r: 24 },
      { t: "unit", who: "enemy", at: [205, 75] },
      { t: "unit", who: "enemy", at: [255, 110] },
      { t: "pulse", at: [225, 95], time: 0.45, tone: "spirit", r: 50 },
      { t: "zone", shape: "circle", at: [225, 95], r: 45, win: [0.45, 0.62], tone: "spirit", fill: 0.3 },
      { t: "tag", at: [225, 40], text: "landing blast", win: [0.47, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Passive: when Holliday's headshot lands while Crackshot is ready, it deals bonus damage and slows the enemy, then goes on cooldown.",
    els: [
      { t: "unit", who: "you", at: [60, 120], label: "You" },
      { t: "unit", who: "enemy", at: [245, 100], label: "Enemy" },
      { t: "shot", path: "M72 118 L235 98", win: [0.15, 0.25], tone: "weapon", shape: "bolt" },
      { t: "pulse", at: [245, 92], time: 0.25, tone: "weapon", r: 30 },
      { t: "tag", at: [245, 60], text: "headshot", win: [0.26, 0.4], tone: "weapon" },
      { t: "tag", at: [245, 60], text: "+damage", win: [0.4, 0.88], tone: "weapon" },
      { t: "tag", at: [245, 150], text: "slow", win: [0.3, 0.88], tone: "cold" },
      { t: "text", at: [160, 185], text: "Passive" },
    ],
  },
  4: {
    alt: "Holliday throws her lasso at an enemy, pulls them to her and holds them stunned.",
    els: [
      { t: "unit", who: "you", at: [70, 105], label: "You" },
      { t: "unit", who: "ally", at: [55, 160], label: "Ally" },
      { t: "shot", path: "M82 105 L233 95", win: [0.1, 0.25], tone: "spirit", shape: "orb", trail: true },
      { t: "unit", who: "enemy", at: [245, 95], move: { path: "M245 95 L125 102", win: [0.27, 0.5] }, dim: [{ win: [0.27, 0.88], to: 0.5 }] },
      { t: "beam", from: [80, 105], to: [115, 103], win: [0.5, 0.88], tone: "spirit", width: 3 },
      { t: "pulse", at: [245, 95], time: 0.26, tone: "spirit", r: 22 },
      { t: "tag", at: [125, 70], text: "pull + stun", win: [0.4, 0.88] },
    ],
  },
};

export default holliday;
