import type { HeroDiagrams } from "./types";

const sinclair: HeroDiagrams = {
  1: {
    alt: "Sinclair fires a bolt wide around a wall, redirects it toward an enemy, and it hits harder the farther it has travelled.",
    els: [
      { t: "wall", x: 150, y: 50, w: 14, h: 80 },
      { t: "unit", who: "you", at: [40, 95], label: "You" },
      { t: "unit", who: "enemy", at: [280, 95] },
      { t: "shot", path: "M52 100 L210 165 L272 104", win: [0.1, 0.5], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [210, 165], time: 0.36, tone: "paper", r: 16 },
      { t: "tag", at: [250, 182], text: "redirect", win: [0.36, 0.6] },
      { t: "pulse", at: [280, 95], time: 0.5, tone: "spirit", r: 36 },
      { t: "tag", at: [280, 62], text: "max dmg", win: [0.52, 0.88], tone: "spirit" },
      { t: "text", at: [90, 30], text: "Farther = harder" },
    ],
  },
  2: {
    alt: "Sinclair summons an Assistant that shoots spirit damage at the same target every time Sinclair fires his gun.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M58 140 L118 62", win: [0.04, 0.14], tone: "spirit", shape: "orb" },
      { t: "unit", who: "turret", at: [120, 55], r: 8, label: "Assistant", show: [0.14, 0.92] },
      { t: "unit", who: "enemy", at: [265, 105] },
      { t: "shot", path: "M62 147 L253 108", win: [0.25, 0.35], tone: "weapon", count: 3, gap: 0.1 },
      { t: "shot", path: "M130 58 L254 100", win: [0.26, 0.36], tone: "spirit", count: 3, gap: 0.1 },
      { t: "pulse", at: [265, 105], time: 0.56, tone: "spirit", r: 26 },
      { t: "tag", at: [265, 76], text: "+spirit dmg", win: [0.4, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Sinclair hexes an area and the enemies in it turn into fast but helpless rabbits that take extra damage.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M60 143 L200 108", win: [0.02, 0.12], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "circle", at: [212, 102], r: 45, win: [0.12, 0.27], tone: "spirit", dashed: true, fill: 0.05 },
      { t: "zone", shape: "circle", at: [212, 102], r: 45, win: [0.27, 0.88], tone: "spirit", fill: 0.15 },
      { t: "pulse", at: [212, 102], time: 0.27, tone: "spirit", r: 50 },
      { t: "unit", who: "enemy", at: [195, 90], dim: [{ win: [0.27, 0.9], to: 0 }] },
      { t: "unit", who: "enemy", at: [232, 118], dim: [{ win: [0.27, 0.9], to: 0 }] },
      { t: "unit", who: "enemy", at: [195, 90], r: 5, show: [0.27, 0.9], move: { path: "M195 90 L175 68", win: [0.35, 0.55] }, stay: true },
      { t: "unit", who: "enemy", at: [232, 118], r: 5, show: [0.27, 0.9], move: { path: "M232 118 L258 136", win: [0.35, 0.55] }, stay: true },
      { t: "tag", at: [212, 42], text: "rabbit", win: [0.29, 0.55], tone: "spirit" },
      { t: "tag", at: [212, 42], text: "+dmg taken", win: [0.56, 0.88], tone: "spirit" },
      { t: "text", at: [270, 185], text: "6m radius" },
    ],
  },
  4: {
    alt: "Sinclair copies a nearby enemy's ultimate, then casts the copy back on the enemy team.",
    els: [
      { t: "unit", who: "you", at: [70, 140], label: "You" },
      { t: "unit", who: "enemy", at: [230, 70] },
      { t: "unit", who: "enemy", at: [265, 105] },
      { t: "beam", from: [230, 70], to: [70, 140], win: [0.08, 0.35], tone: "spirit", width: 2, dashed: true },
      { t: "shot", path: "M220 75 L82 135", win: [0.12, 0.35], tone: "spirit", shape: "orb" },
      { t: "tag", at: [70, 110], text: "copy ult", win: [0.35, 0.6], tone: "spirit" },
      { t: "pulse", at: [70, 140], time: 0.48, tone: "spirit", r: 30 },
      { t: "zone", shape: "circle", at: [245, 88], r: 45, win: [0.5, 0.85], tone: "spirit", grow: true },
      { t: "tag", at: [245, 30], text: "their ult", win: [0.55, 0.88], tone: "spirit" },
      { t: "text", at: [100, 185], text: "20m range" },
    ],
  },
};

export default sinclair;
