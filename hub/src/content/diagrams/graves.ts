import type { HeroDiagrams } from "./types";

const graves: HeroDiagrams = {
  1: {
    alt: "Graves throws a jar that releases Deadheads, which chase the enemy he is shooting and keep dealing spirit damage.",
    els: [
      { t: "unit", who: "you", at: [55, 120], label: "You" },
      { t: "shot", path: "M65 115 Q120 40 165 105", win: [0.05, 0.2], tone: "spirit", shape: "square" },
      { t: "pulse", at: [165, 105], time: 0.2, tone: "spirit", r: 22 },
      { t: "unit", who: "clone", at: [165, 105], r: 6, show: [0.2, 0.88], move: { path: "M165 105 L228 90", win: [0.22, 0.4] }, stay: true },
      { t: "unit", who: "clone", at: [165, 105], r: 6, show: [0.2, 0.88], move: { path: "M165 105 L240 128", win: [0.24, 0.42] }, stay: true },
      { t: "unit", who: "clone", at: [165, 105], r: 6, show: [0.2, 0.88], move: { path: "M165 105 L268 88", win: [0.26, 0.44] }, stay: true },
      { t: "unit", who: "enemy", at: [250, 105] },
      { t: "pulse", at: [250, 105], time: 0.5, tone: "spirit", r: 22 },
      { t: "pulse", at: [250, 105], time: 0.66, tone: "spirit", r: 22 },
      { t: "tag", at: [250, 70], text: "Deadheads", win: [0.42, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Graves raises a line of grasping hands across the enemy's escape path, and the enemy who walks into it is immobilized and damaged.",
    els: [
      { t: "zone", shape: "poly", points: "145 35 158 35 158 175 145 175", win: [0.1, 0.88], tone: "spirit", fill: 0.4 },
      { t: "unit", who: "you", at: [275, 105], label: "You" },
      { t: "unit", who: "enemy", at: [225, 105], move: { path: "M225 105 L165 105", win: [0.2, 0.42] }, stay: true, dim: [{ win: [0.42, 0.88], to: 0.5 }] },
      { t: "pulse", at: [160, 105], time: 0.42, tone: "spirit", r: 28 },
      { t: "tag", at: [190, 75], text: "rooted", win: [0.44, 0.88] },
      { t: "text", at: [150, 190], text: "Hands" },
    ],
  },
  3: {
    alt: "Passive: as Graves keeps shooting one enemy, he steals their weapon damage and spirit resist over a few seconds.",
    els: [
      { t: "unit", who: "you", at: [70, 110], label: "You" },
      { t: "unit", who: "enemy", at: [245, 110], label: "Enemy" },
      { t: "shot", path: "M82 110 L233 110", win: [0.08, 0.18], tone: "weapon", count: 6, gap: 0.07 },
      { t: "shot", path: "M235 100 Q160 60 80 100", win: [0.3, 0.45], tone: "weapon", shape: "orb", count: 2, gap: 0.15 },
      { t: "shot", path: "M235 120 Q160 160 80 120", win: [0.35, 0.5], tone: "spirit", shape: "orb", count: 2, gap: 0.15 },
      { t: "tag", at: [70, 75], text: "+weapon dmg", win: [0.45, 0.88], tone: "weapon" },
      { t: "tag", at: [245, 75], text: "-spirit resist", win: [0.5, 0.88], tone: "spirit" },
      { t: "text", at: [160, 190], text: "Passive" },
    ],
  },
  4: {
    alt: "Graves places a gravestone that keeps raising Ghouls, which walk at the enemy and explode near them for spirit damage and a slow.",
    els: [
      { t: "unit", who: "you", at: [40, 160], label: "You" },
      { t: "shot", path: "M48 152 L85 110", win: [0.02, 0.1], tone: "spirit", shape: "square" },
      { t: "unit", who: "turret", at: [90, 105], label: "Gravestone", show: [0.1, 0.92] },
      { t: "unit", who: "clone", at: [100, 100], r: 7, show: [0.12, 0.42], move: { path: "M100 100 L235 95", win: [0.12, 0.42] } },
      { t: "unit", who: "clone", at: [100, 100], r: 7, show: [0.35, 0.65], move: { path: "M100 100 L235 95", win: [0.35, 0.65] } },
      { t: "unit", who: "enemy", at: [250, 95] },
      { t: "pulse", at: [240, 95], time: 0.42, tone: "spirit", r: 34 },
      { t: "pulse", at: [240, 95], time: 0.65, tone: "spirit", r: 34 },
      { t: "tag", at: [250, 60], text: "boom + slow", win: [0.43, 0.88], tone: "cold" },
    ],
  },
};

export default graves;
