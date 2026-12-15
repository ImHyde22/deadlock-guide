import type { HeroDiagrams } from "./types";

const celeste: HeroDiagrams = {
  1: {
    alt: "Celeste blasts a cone of light; for a while, attacking the marked enemies deals bonus spirit damage and heals her.",
    els: [
      { t: "unit", who: "you", at: [50, 100], label: "You" },
      { t: "bar", at: [50, 72], from: 0.5, to: 0.8, time: 0.6, tone: "vitality", w: 36 },
      { t: "zone", shape: "poly", points: "62,100 225,40 225,160", win: [0.1, 0.25], tone: "spirit", fill: 0.3 },
      { t: "unit", who: "enemy", at: [185, 75] },
      { t: "unit", who: "enemy", at: [195, 128] },
      { t: "zone", shape: "circle", at: [185, 75], r: 16, win: [0.22, 0.88], tone: "spirit", dashed: true, fill: 0.1 },
      { t: "zone", shape: "circle", at: [195, 128], r: 16, win: [0.22, 0.88], tone: "spirit", dashed: true, fill: 0.1 },
      { t: "shot", path: "M62 98 L173 78", win: [0.32, 0.4], tone: "weapon", count: 3, gap: 0.05 },
      { t: "shot", path: "M62 102 L183 125", win: [0.35, 0.43], tone: "weapon", count: 3, gap: 0.05 },
      { t: "shot", path: "M185 75 L60 96", win: [0.45, 0.6], tone: "vitality", shape: "orb" },
      { t: "shot", path: "M195 128 L60 104", win: [0.48, 0.62], tone: "vitality", shape: "orb" },
      { t: "tag", at: [50, 58], text: "lifesteal", win: [0.6, 0.88], tone: "vitality" },
      { t: "text", at: [265, 185], text: "8s mark" },
    ],
  },
  2: {
    alt: "Celeste wraps herself in a prism barrier; when enemy fire breaks it, it bursts and silences nearby enemies.",
    els: [
      { t: "unit", who: "you", at: [110, 100], label: "You" },
      { t: "zone", shape: "circle", at: [110, 100], r: 22, win: [0.06, 0.5], tone: "vitality", fill: 0.2 },
      { t: "tag", at: [110, 66], text: "barrier", win: [0.08, 0.48], tone: "vitality" },
      { t: "unit", who: "enemy", at: [185, 70] },
      { t: "unit", who: "enemy", at: [180, 140] },
      { t: "shot", path: "M175 74 L130 92", win: [0.15, 0.22], tone: "weapon", count: 5, gap: 0.06 },
      { t: "shot", path: "M170 135 L130 108", win: [0.18, 0.25], tone: "weapon", count: 4, gap: 0.06 },
      { t: "pulse", at: [110, 100], time: 0.5, tone: "spirit", r: 90 },
      { t: "zone", shape: "circle", at: [110, 100], r: 90, win: [0.5, 0.62], tone: "spirit", fill: 0.15 },
      { t: "tag", at: [250, 105], text: "silence", win: [0.52, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Celeste calls a beam of light onto the ground; after a short delay it explodes for spirit damage and gives her a stacking buff on a hero hit.",
    els: [
      { t: "unit", who: "you", at: [60, 120], label: "You" },
      { t: "zone", shape: "circle", at: [220, 100], r: 32, win: [0.1, 0.45], tone: "spirit", grow: true, dashed: true, fill: 0.08 },
      { t: "unit", who: "enemy", at: [225, 106] },
      { t: "beam", from: [220, 12], to: [220, 100], win: [0.4, 0.5], tone: "paper", width: 6 },
      { t: "pulse", at: [220, 100], time: 0.45, tone: "spirit", r: 42 },
      { t: "zone", shape: "circle", at: [220, 100], r: 32, win: [0.45, 0.58], tone: "spirit", fill: 0.4 },
      { t: "tag", at: [60, 90], text: "+1 stack", win: [0.5, 0.88], tone: "spirit" },
      { t: "text", at: [220, 175], text: "25m range" },
    ],
  },
  4: {
    alt: "Celeste throws an orb of light that hits an enemy hero, then bounces from hero to hero, slowing each one, and skips the trooper.",
    els: [
      { t: "unit", who: "you", at: [40, 150], label: "You" },
      { t: "shot", path: "M50 145 L140 80", win: [0.1, 0.25], tone: "spirit", shape: "orb" },
      { t: "shot", path: "M140 80 L220 130", win: [0.25, 0.37], tone: "spirit", shape: "orb" },
      { t: "shot", path: "M220 130 L280 60", win: [0.37, 0.49], tone: "spirit", shape: "orb" },
      { t: "unit", who: "enemy-trooper", at: [190, 45] },
      { t: "unit", who: "enemy", at: [140, 80] },
      { t: "unit", who: "enemy", at: [220, 130] },
      { t: "unit", who: "enemy", at: [280, 60] },
      { t: "pulse", at: [140, 80], time: 0.25, tone: "spirit", r: 26 },
      { t: "pulse", at: [220, 130], time: 0.37, tone: "spirit", r: 26 },
      { t: "pulse", at: [280, 60], time: 0.49, tone: "spirit", r: 26 },
      { t: "zone", shape: "circle", at: [140, 80], r: 16, win: [0.26, 0.88], tone: "cold", fill: 0.25 },
      { t: "zone", shape: "circle", at: [220, 130], r: 16, win: [0.38, 0.88], tone: "cold", fill: 0.25 },
      { t: "zone", shape: "circle", at: [280, 60], r: 16, win: [0.5, 0.88], tone: "cold", fill: 0.25 },
      { t: "tag", at: [220, 165], text: "slow", win: [0.4, 0.88], tone: "cold" },
    ],
  },
};

export default celeste;
