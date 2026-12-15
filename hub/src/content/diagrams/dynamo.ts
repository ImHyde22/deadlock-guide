import type { HeroDiagrams } from "./types";

const dynamo: HeroDiagrams = {
  1: {
    alt: "Dynamo sends a pulse along the ground in a line, damaging and knocking up every enemy in its path.",
    els: [
      { t: "path", d: "M62 110 L295 110", dashed: true },
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 110 L295 110", win: [0.1, 0.5], tone: "spirit", shape: "orb" },
      { t: "unit", who: "enemy", at: [150, 110], move: { path: "M150 110 L150 92 L150 110", win: [0.26, 0.42] } },
      { t: "unit", who: "enemy-trooper", at: [190, 110], move: { path: "M190 110 L190 94 L190 110", win: [0.31, 0.47] } },
      { t: "unit", who: "enemy", at: [235, 110], move: { path: "M235 110 L235 92 L235 110", win: [0.39, 0.55] } },
      { t: "pulse", at: [150, 110], time: 0.26, tone: "spirit", r: 20 },
      { t: "pulse", at: [235, 110], time: 0.39, tone: "spirit", r: 20 },
      { t: "tag", at: [192, 70], text: "knockup", win: [0.3, 0.85] },
    ],
  },
  2: {
    alt: "Dynamo becomes untargetable and teleports a short distance, bringing a nearby ally with him.",
    els: [
      { t: "zone", shape: "circle", at: [212, 115], r: 42, win: [0.05, 0.4], tone: "spirit", dashed: true, fill: 0.05 },
      { t: "unit", who: "you", at: [75, 115], label: "You", move: { path: "M75 115 L235 115", win: [0.38, 0.42] }, hide: [[0.22, 0.44]] },
      { t: "unit", who: "ally", at: [30, 115], label: "Ally", move: { path: "M30 115 L190 115", win: [0.38, 0.42] }, hide: [[0.22, 0.44]] },
      { t: "tag", at: [55, 80], text: "untargetable", win: [0.2, 0.4], tone: "spirit" },
      { t: "pulse", at: [212, 115], time: 0.43, tone: "spirit", r: 40 },
      { t: "text", at: [150, 180], text: "10m range" },
    ],
  },
  3: {
    alt: "While Dynamo channels, he and every ally standing close to him regenerate health.",
    els: [
      { t: "zone", shape: "circle", at: [160, 110], r: 62, win: [0.1, 0.88], tone: "vitality", grow: true, fill: 0.12 },
      { t: "unit", who: "you", at: [160, 110], label: "You" },
      { t: "unit", who: "ally", at: [115, 75] },
      { t: "unit", who: "ally", at: [205, 85] },
      { t: "bar", at: [115, 55], from: 0.3, to: 0.85, time: 0.5, tone: "vitality" },
      { t: "bar", at: [205, 65], from: 0.4, to: 0.9, time: 0.5, tone: "vitality" },
      { t: "pulse", at: [160, 110], time: 0.25, tone: "vitality", r: 60 },
      { t: "pulse", at: [160, 110], time: 0.45, tone: "vitality", r: 60 },
      { t: "pulse", at: [160, 110], time: 0.65, tone: "vitality", r: 60 },
      { t: "tag", at: [160, 30], text: "+heal", win: [0.3, 0.88], tone: "vitality" },
    ],
  },
  4: {
    alt: "Dynamo channels a singularity that pulls nearby enemies to him, stuns them and deals spirit damage over time.",
    els: [
      { t: "zone", shape: "circle", at: [160, 105], r: 75, win: [0.1, 0.85], tone: "spirit", grow: true, fill: 0.15 },
      { t: "unit", who: "you", at: [160, 105], label: "You" },
      { t: "unit", who: "enemy", at: [95, 60], move: { path: "M95 60 L135 88", win: [0.15, 0.4] }, dim: [{ win: [0.4, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [230, 75], move: { path: "M230 75 L185 92", win: [0.15, 0.4] }, dim: [{ win: [0.4, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [215, 160], move: { path: "M215 160 L190 127", win: [0.15, 0.4] }, dim: [{ win: [0.4, 0.88], to: 0.5 }] },
      { t: "pulse", at: [160, 105], time: 0.42, tone: "spirit", r: 50 },
      { t: "pulse", at: [160, 105], time: 0.62, tone: "spirit", r: 50 },
      { t: "tag", at: [160, 22], text: "pull + stun", win: [0.3, 0.88] },
    ],
  },
};

export default dynamo;
