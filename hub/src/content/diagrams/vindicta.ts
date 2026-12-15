import type { HeroDiagrams } from "./types";

const vindicta: HeroDiagrams = {
  1: {
    alt: "Vindicta throws a stake at the enemies' feet; it tethers everyone nearby so they cannot run past the tether's reach.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "shot", path: "M62 106 Q130 60 200 105", win: [0.08, 0.22], tone: "spirit", shape: "bolt", trail: true },
      { t: "pulse", at: [200, 105], time: 0.22, tone: "spirit", r: 30 },
      { t: "zone", shape: "circle", at: [200, 105], r: 48, win: [0.22, 0.88], tone: "spirit", grow: true, dashed: true, fill: 0.08 },
      { t: "unit", who: "turret", at: [200, 105], r: 5, show: [0.22, 0.88] },
      { t: "beam", from: [200, 105], to: [232, 84], win: [0.5, 0.62], tone: "spirit", width: 2, dashed: true },
      { t: "unit", who: "enemy", at: [218, 92], move: { path: "M218 92 L236 81 L226 88", win: [0.3, 0.65] } },
      { t: "unit", who: "enemy", at: [182, 122], move: { path: "M182 122 L168 138 L176 130", win: [0.32, 0.65] } },
      { t: "tag", at: [200, 42], text: "tethered", win: [0.32, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Vindicta leaps into the air and flies, and her bullets deal bonus spirit damage while she is airborne.",
    els: [
      { t: "path", d: "M60 150 L110 80" },
      { t: "pulse", at: [60, 150], time: 0.06, tone: "paper", r: 22 },
      { t: "unit", who: "you", at: [60, 150], label: "You", move: { path: "M60 150 L110 80", win: [0.06, 0.22] } },
      { t: "tag", at: [110, 45], text: "flying", win: [0.24, 0.88] },
      { t: "unit", who: "enemy", at: [250, 125] },
      { t: "shot", path: "M120 86 L240 120", win: [0.3, 0.4], tone: "spirit", count: 5, gap: 0.06 },
      { t: "bar", at: [250, 97], from: 1, to: 0.35, time: 0.55, tone: "vitality" },
      { t: "tag", at: [250, 85], text: "+spirit dmg", win: [0.4, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Vindicta's crow hits a healthy enemy, lowering their bullet resist and making them bleed based on their current health.",
    els: [
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 105] },
      { t: "bar", at: [240, 77], from: 1, to: 0.55, time: 0.32, tone: "vitality" },
      { t: "shot", path: "M62 105 Q150 50 228 103", win: [0.08, 0.28], tone: "spirit", shape: "blade" },
      { t: "pulse", at: [240, 105], time: 0.28, tone: "spirit", r: 28 },
      { t: "zone", shape: "circle", at: [240, 105], r: 18, win: [0.28, 0.85], tone: "fire", fill: 0.2, dashed: true },
      { t: "tag", at: [240, 62], text: "bleed", win: [0.3, 0.85], tone: "fire" },
      { t: "tag", at: [240, 145], text: "-bullet resist", win: [0.34, 0.85], tone: "weapon" },
      { t: "shot", path: "M62 112 L228 107", win: [0.55, 0.65], tone: "weapon", count: 3, gap: 0.05 },
    ],
  },
  4: {
    alt: "Vindicta scopes in for a second, then fires a long range shot that deals bonus damage to an enemy below half health.",
    els: [
      { t: "unit", who: "you", at: [40, 110], label: "You" },
      { t: "beam", from: [52, 110], to: [278, 100], win: [0.05, 0.36], tone: "weapon", width: 1.5, dashed: true },
      { t: "tag", at: [40, 80], text: "scope 1s", win: [0.05, 0.36], tone: "weapon" },
      { t: "shot", path: "M52 110 L278 100", win: [0.36, 0.42], tone: "weapon", shape: "bolt" },
      { t: "unit", who: "enemy", at: [285, 100], dim: [{ win: [0.44, 0.88], to: 0.25 }] },
      { t: "bar", at: [280, 72], from: 0.45, to: 0, time: 0.42, tone: "vitality", w: 40 },
      { t: "pulse", at: [285, 100], time: 0.42, tone: "weapon", r: 32 },
      { t: "tag", at: [275, 58], text: "bonus dmg", win: [0.44, 0.88], tone: "weapon" },
      { t: "text", at: [160, 180], text: "Below 50% = bonus" },
    ],
  },
};

export default vindicta;
