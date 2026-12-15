import type { HeroDiagrams } from "./types";

const ladyGeist: HeroDiagrams = {
  1: {
    alt: "Lady Geist pays some health to throw a bomb that arms for a moment, then explodes for spirit damage.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "bar", at: [50, 80], from: 0.9, to: 0.7, time: 0.05, tone: "vitality" },
      { t: "tag", at: [50, 64], text: "-health", win: [0.06, 0.4] },
      { t: "shot", path: "M62 108 Q140 40 215 105", win: [0.08, 0.24], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "circle", at: [215, 105], r: 48, win: [0.24, 0.5], tone: "spirit", dashed: true, fill: 0.06 },
      { t: "zone", shape: "circle", at: [215, 105], r: 48, win: [0.5, 0.64], tone: "spirit", fill: 0.35 },
      { t: "pulse", at: [215, 105], time: 0.5, tone: "spirit", r: 55 },
      { t: "unit", who: "enemy", at: [200, 88] },
      { t: "unit", who: "enemy", at: [240, 122] },
      { t: "unit", who: "enemy-trooper", at: [188, 130] },
      { t: "tag", at: [215, 45], text: "arming", win: [0.26, 0.5] },
      { t: "tag", at: [215, 45], text: "boom", win: [0.52, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Lady Geist tethers an enemy and drains their health over time, healing herself by the same flow.",
    els: [
      { t: "unit", who: "you", at: [70, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 110] },
      { t: "beam", from: [70, 110], to: [240, 110], win: [0.1, 0.8], tone: "spirit", width: 2, dashed: true },
      { t: "shot", path: "M228 110 L82 110", win: [0.15, 0.32], tone: "vitality", count: 5, gap: 0.09 },
      { t: "bar", at: [240, 80], from: 0.9, to: 0.5, time: 0.45, tone: "vitality" },
      { t: "bar", at: [70, 80], from: 0.3, to: 0.7, time: 0.5, tone: "vitality" },
      { t: "tag", at: [240, 62], text: "drain", win: [0.15, 0.85], tone: "spirit" },
      { t: "tag", at: [70, 62], text: "+heal", win: [0.5, 0.85], tone: "vitality" },
      { t: "text", at: [155, 160], text: "18m range" },
    ],
  },
  3: {
    alt: "Lady Geist pays some health to throw blood shards; each hit stacks Malice, slowing the enemy and making them take more damage from her.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "bar", at: [50, 80], from: 0.9, to: 0.8, time: 0.05, tone: "vitality" },
      { t: "shot", path: "M62 110 L228 110", win: [0.08, 0.2], tone: "spirit", shape: "blade", count: 4, gap: 0.05 },
      { t: "unit", who: "enemy", at: [240, 110], label: "Enemy" },
      { t: "pulse", at: [240, 110], time: 0.2, tone: "spirit", r: 16 },
      { t: "pulse", at: [240, 110], time: 0.25, tone: "spirit", r: 20 },
      { t: "pulse", at: [240, 110], time: 0.3, tone: "spirit", r: 24 },
      { t: "pulse", at: [240, 110], time: 0.35, tone: "spirit", r: 28 },
      { t: "tag", at: [240, 82], text: "slow", win: [0.3, 0.88], tone: "cold" },
      { t: "tag", at: [240, 64], text: "+dmg taken", win: [0.38, 0.88], tone: "spirit" },
    ],
  },
  4: {
    alt: "Lady Geist swaps health levels with a nearby enemy: her low health becomes high and theirs drops.",
    els: [
      { t: "unit", who: "you", at: [100, 110], label: "You" },
      { t: "unit", who: "enemy", at: [220, 110] },
      { t: "bar", at: [100, 80], from: 0.2, to: 0.85, time: 0.42, tone: "vitality" },
      { t: "bar", at: [220, 80], from: 0.9, to: 0.3, time: 0.42, tone: "vitality" },
      { t: "beam", from: [100, 110], to: [220, 110], win: [0.25, 0.45], tone: "spirit", width: 3 },
      { t: "shot", path: "M208 104 L112 104", win: [0.28, 0.42], tone: "vitality", shape: "orb" },
      { t: "shot", path: "M112 116 L208 116", win: [0.28, 0.42], tone: "spirit", shape: "orb" },
      { t: "pulse", at: [100, 110], time: 0.42, tone: "vitality", r: 30 },
      { t: "pulse", at: [220, 110], time: 0.42, tone: "spirit", r: 30 },
      { t: "tag", at: [160, 62], text: "swap", win: [0.25, 0.88], tone: "spirit" },
      { t: "text", at: [160, 170], text: "5.5m range" },
    ],
  },
};

export default ladyGeist;
