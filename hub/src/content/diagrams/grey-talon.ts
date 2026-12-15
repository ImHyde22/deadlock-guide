import type { HeroDiagrams } from "./types";

const greyTalon: HeroDiagrams = {
  1: {
    alt: "Grey Talon holds a charged shot, then releases it in a line that pierces through every enemy it passes.",
    els: [
      { t: "zone", shape: "circle", at: [45, 110], r: 22, win: [0.05, 0.35], tone: "spirit", grow: true, fill: 0.25 },
      { t: "unit", who: "you", at: [45, 110], label: "You" },
      { t: "tag", at: [45, 75], text: "charge", win: [0.05, 0.35], tone: "spirit" },
      { t: "shot", path: "M58 110 L305 110", win: [0.36, 0.56], tone: "spirit", shape: "bolt", trail: true },
      { t: "unit", who: "enemy-trooper", at: [140, 110] },
      { t: "unit", who: "enemy", at: [195, 110] },
      { t: "unit", who: "enemy", at: [255, 110] },
      { t: "pulse", at: [140, 110], time: 0.42, tone: "spirit", r: 20 },
      { t: "pulse", at: [195, 110], time: 0.47, tone: "spirit", r: 24 },
      { t: "pulse", at: [255, 110], time: 0.52, tone: "spirit", r: 24 },
      { t: "tag", at: [225, 75], text: "pierce", win: [0.48, 0.88] },
    ],
  },
  2: {
    alt: "Grey Talon launches into the air and glides, and while airborne each shot fires several arrows down at the enemies below.",
    els: [
      { t: "pulse", at: [70, 160], time: 0.08, tone: "paper", r: 28 },
      { t: "path", d: "M70 160 L100 70", dashed: true },
      { t: "unit", who: "you", at: [70, 160], label: "You", move: { path: "M70 160 L100 70", win: [0.08, 0.25] }, stay: true },
      { t: "tag", at: [100, 35], text: "airborne", win: [0.25, 0.88] },
      { t: "unit", who: "enemy", at: [230, 90] },
      { t: "unit", who: "enemy-trooper", at: [255, 140] },
      { t: "unit", who: "enemy-trooper", at: [200, 160] },
      { t: "shot", path: "M110 72 L220 90", win: [0.32, 0.42], tone: "weapon", count: 3, gap: 0.14 },
      { t: "shot", path: "M110 74 L247 137", win: [0.32, 0.42], tone: "weapon", count: 3, gap: 0.14 },
      { t: "shot", path: "M108 78 L194 154", win: [0.32, 0.42], tone: "weapon", count: 3, gap: 0.14 },
      { t: "tag", at: [230, 60], text: "multishot", win: [0.4, 0.88], tone: "weapon" },
    ],
  },
  3: {
    alt: "Grey Talon throws a trap that arms after a moment, and the enemy who walks into it is cursed and slowed.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M60 105 Q120 50 190 105", win: [0.04, 0.15], tone: "spirit", shape: "square" },
      { t: "zone", shape: "circle", at: [195, 110], r: 38, win: [0.15, 0.38], tone: "spirit", dashed: true, fill: 0.04 },
      { t: "zone", shape: "circle", at: [195, 110], r: 38, win: [0.38, 0.88], tone: "spirit", fill: 0.2 },
      { t: "unit", who: "turret", at: [195, 110], r: 6, show: [0.15, 0.88] },
      { t: "unit", who: "enemy", at: [285, 60], move: { path: "M285 60 L222 92", win: [0.4, 0.55] }, stay: true, dim: [{ win: [0.55, 0.88], to: 0.5 }] },
      { t: "pulse", at: [195, 110], time: 0.55, tone: "spirit", r: 45 },
      { t: "tag", at: [250, 140], text: "curse", win: [0.56, 0.88], tone: "spirit" },
      { t: "tag", at: [250, 158], text: "slow", win: [0.56, 0.88], tone: "cold" },
      { t: "text", at: [195, 180], text: "6.5m radius" },
    ],
  },
  4: {
    alt: "Grey Talon steers a spirit owl around a wall into a group of enemies, where it explodes and stuns them all.",
    els: [
      { t: "wall", x: 120, y: 100, w: 14, h: 90 },
      { t: "unit", who: "you", at: [50, 160], label: "You" },
      { t: "shot", path: "M60 160 Q60 40 230 75", win: [0.1, 0.5], tone: "spirit", shape: "orb", trail: true },
      { t: "zone", shape: "circle", at: [235, 80], r: 45, win: [0.5, 0.7], tone: "spirit", fill: 0.3 },
      { t: "pulse", at: [235, 80], time: 0.5, tone: "paper", r: 55 },
      { t: "unit", who: "enemy", at: [215, 60], dim: [{ win: [0.51, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [260, 95], dim: [{ win: [0.51, 0.88], to: 0.5 }] },
      { t: "tag", at: [235, 25], text: "stun", win: [0.52, 0.88] },
    ],
  },
};

export default greyTalon;
