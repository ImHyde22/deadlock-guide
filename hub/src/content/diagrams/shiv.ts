import type { HeroDiagrams } from "./types";

const shiv: HeroDiagrams = {
  1: {
    alt: "Shiv throws several knives at the same enemy; each hit adds a bleed stack and the bleed grows stronger.",
    els: [
      { t: "unit", who: "you", at: [55, 110], label: "You" },
      { t: "unit", who: "enemy", at: [250, 110] },
      { t: "shot", path: "M68 110 L237 110", win: [0.1, 0.2], tone: "spirit", shape: "blade", count: 3, gap: 0.14 },
      { t: "pulse", at: [250, 110], time: 0.2, tone: "spirit", r: 20 },
      { t: "pulse", at: [250, 110], time: 0.34, tone: "spirit", r: 24 },
      { t: "pulse", at: [250, 110], time: 0.48, tone: "spirit", r: 30 },
      { t: "zone", shape: "circle", at: [250, 110], r: 18, win: [0.2, 0.88], tone: "spirit", fill: 0.15 },
      { t: "bar", at: [250, 80], from: 1, to: 0.35, time: 0.55, tone: "enemy" },
      { t: "tag", at: [250, 68], text: "bleed x1", win: [0.21, 0.34], tone: "spirit" },
      { t: "tag", at: [250, 68], text: "bleed x2", win: [0.35, 0.48], tone: "spirit" },
      { t: "tag", at: [250, 68], text: "bleed x3", win: [0.49, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Shiv dashes through a line of enemies, damaging each one and lowering their spirit resist, and ends up behind them.",
    els: [
      { t: "path", d: "M40 100 L270 100", dashed: true },
      { t: "zone", shape: "poly", points: "40,88 270,88 270,112 40,112", win: [0.1, 0.5], tone: "spirit", fill: 0.12 },
      { t: "unit", who: "enemy", at: [130, 92] },
      { t: "unit", who: "enemy", at: [190, 108] },
      { t: "unit", who: "you", at: [40, 100], label: "You", move: { path: "M40 100 L270 100", win: [0.1, 0.4] } },
      { t: "pulse", at: [130, 92], time: 0.22, tone: "spirit", r: 24 },
      { t: "pulse", at: [190, 108], time: 0.3, tone: "spirit", r: 24 },
      { t: "tag", at: [130, 66], text: "-resist", win: [0.23, 0.88], tone: "spirit" },
      { t: "tag", at: [190, 142], text: "-resist", win: [0.31, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Shiv takes only part of a burst right away and the rest is delayed; activating Bloodletting clears part of the delayed damage.",
    els: [
      { t: "unit", who: "you", at: [110, 110], label: "You" },
      { t: "unit", who: "enemy", at: [260, 110] },
      { t: "shot", path: "M248 110 L122 110", win: [0.08, 0.2], tone: "weapon", count: 3, gap: 0.04 },
      { t: "pulse", at: [110, 110], time: 0.24, tone: "weapon", r: 22 },
      { t: "bar", at: [110, 80], from: 1, to: 0.78, time: 0.24 },
      { t: "zone", shape: "circle", at: [110, 110], r: 22, win: [0.26, 0.5], tone: "dark", fill: 0.35, dashed: true },
      { t: "tag", at: [110, 66], text: "rest delayed", win: [0.27, 0.48] },
      { t: "pulse", at: [110, 110], time: 0.52, tone: "vitality", r: 36 },
      { t: "tag", at: [110, 66], text: "cleared", win: [0.53, 0.88], tone: "vitality" },
    ],
  },
  4: {
    alt: "Shiv leaps at an enemy hero who is below the kill threshold and executes them.",
    els: [
      { t: "path", d: "M50 155 Q120 30 222 100", dashed: true },
      { t: "unit", who: "enemy", at: [248, 100], dim: [{ win: [0.44, 0.88], to: 0.15 }] },
      { t: "bar", at: [248, 72], from: 0.22, to: 0, time: 0.4, tone: "enemy" },
      { t: "unit", who: "you", at: [50, 155], label: "You", move: { path: "M50 155 Q120 30 222 100", win: [0.1, 0.4] } },
      { t: "pulse", at: [240, 100], time: 0.4, tone: "spirit", r: 40 },
      { t: "tag", at: [248, 58], text: "execute", win: [0.43, 0.88], tone: "spirit" },
      { t: "text", at: [160, 185], text: "Low HP = execute" },
    ],
  },
};

export default shiv;
