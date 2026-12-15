import type { HeroDiagrams } from "./types";

const mcginnis: HeroDiagrams = {
  1: {
    alt: "McGinnis places a mini turret that keeps shooting a nearby enemy for spirit damage.",
    els: [
      { t: "unit", who: "you", at: [50, 135], label: "You" },
      { t: "shot", path: "M60 128 L125 85", win: [0.03, 0.1], tone: "brass", shape: "square" },
      { t: "unit", who: "turret", at: [125, 85], label: "Turret", show: [0.1, 0.92] },
      { t: "pulse", at: [125, 85], time: 0.1, tone: "paper", r: 22 },
      { t: "unit", who: "enemy", at: [250, 95] },
      { t: "shot", path: "M137 86 L238 94", win: [0.15, 0.22], tone: "spirit", count: 6, gap: 0.1 },
      { t: "bar", at: [250, 65], from: 1, to: 0.45, time: 0.5, tone: "vitality" },
      { t: "tag", at: [250, 132], text: "spirit dmg", win: [0.22, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "McGinnis drops a healing spirit that heals allies standing near it.",
    els: [
      { t: "unit", who: "you", at: [55, 140], label: "You" },
      { t: "shot", path: "M65 133 L170 100", win: [0.03, 0.1], tone: "vitality", shape: "orb" },
      { t: "zone", shape: "circle", at: [170, 100], r: 58, win: [0.1, 0.88], tone: "vitality", grow: true, fill: 0.16 },
      { t: "unit", who: "clone", at: [170, 100], r: 9, label: "Specter", show: [0.1, 0.9] },
      { t: "unit", who: "ally", at: [135, 68] },
      { t: "unit", who: "ally", at: [218, 125] },
      { t: "bar", at: [135, 40], from: 0.35, to: 0.8, time: 0.35, tone: "vitality" },
      { t: "bar", at: [218, 97], from: 0.3, to: 0.75, time: 0.45, tone: "vitality" },
      { t: "pulse", at: [135, 68], time: 0.3, tone: "vitality", r: 20 },
      { t: "pulse", at: [218, 125], time: 0.4, tone: "vitality", r: 20 },
      { t: "tag", at: [135, 25], text: "+heal", win: [0.35, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "McGinnis casts a spectral wall, then erupts it to block the path and damage enemies next to it.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "beam", from: [175, 30], to: [175, 170], win: [0.1, 0.45], tone: "spirit", width: 4, dashed: true },
      { t: "beam", from: [175, 30], to: [175, 170], win: [0.45, 0.88], tone: "spirit", width: 10 },
      { t: "pulse", at: [175, 60], time: 0.45, tone: "spirit", r: 24 },
      { t: "pulse", at: [175, 105], time: 0.45, tone: "spirit", r: 24 },
      { t: "pulse", at: [175, 150], time: 0.45, tone: "spirit", r: 24 },
      { t: "unit", who: "enemy", at: [275, 105], move: { path: "M275 105 L195 105", win: [0.15, 0.44] }, stay: true },
      { t: "pulse", at: [195, 105], time: 0.47, tone: "spirit", r: 18 },
      { t: "tag", at: [240, 75], text: "blocked", win: [0.5, 0.88] },
      { t: "text", at: [175, 188], text: "Wall" },
    ],
  },
  4: {
    alt: "McGinnis fires a long volley of rockets that keep falling on one target area for several seconds.",
    els: [
      { t: "unit", who: "you", at: [45, 150], label: "You" },
      { t: "zone", shape: "circle", at: [225, 90], r: 48, win: [0.1, 0.88], tone: "spirit", dashed: true, fill: 0.08 },
      { t: "unit", who: "enemy", at: [208, 78] },
      { t: "unit", who: "enemy", at: [248, 108] },
      { t: "shot", path: "M55 142 Q110 40 205 70", win: [0.1, 0.22], tone: "spirit", count: 4, gap: 0.1 },
      { t: "shot", path: "M55 142 Q140 60 245 110", win: [0.15, 0.27], tone: "spirit", count: 4, gap: 0.1 },
      { t: "shot", path: "M55 142 Q130 50 225 95", win: [0.2, 0.32], tone: "spirit", count: 4, gap: 0.1 },
      { t: "pulse", at: [205, 70], time: 0.22, tone: "spirit", r: 16 },
      { t: "pulse", at: [245, 110], time: 0.27, tone: "spirit", r: 16 },
      { t: "pulse", at: [225, 95], time: 0.32, tone: "spirit", r: 16 },
      { t: "pulse", at: [205, 70], time: 0.42, tone: "spirit", r: 16 },
      { t: "pulse", at: [245, 110], time: 0.47, tone: "spirit", r: 16 },
      { t: "pulse", at: [225, 95], time: 0.52, tone: "spirit", r: 16 },
      { t: "pulse", at: [225, 95], time: 0.62, tone: "spirit", r: 16 },
      { t: "text", at: [225, 165], text: "8s barrage" },
    ],
  },
};

export default mcginnis;
