import type { HeroDiagrams } from "./types";

const mirage: HeroDiagrams = {
  1: {
    alt: "Mirage infests an enemy with fire scarabs that steal life back to him and make the enemy deal less damage.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 110] },
      { t: "shot", path: "M72 110 L228 110", win: [0.08, 0.2], tone: "fire", count: 4, gap: 0.03 },
      { t: "zone", shape: "circle", at: [240, 110], r: 19, win: [0.22, 0.85], tone: "fire", fill: 0.3 },
      { t: "shot", path: "M228 110 L72 110", win: [0.32, 0.47], tone: "vitality", count: 3, gap: 0.08 },
      { t: "bar", at: [60, 80], from: 0.45, to: 0.8, time: 0.55, tone: "vitality" },
      { t: "tag", at: [60, 62], text: "+heal", win: [0.55, 0.88], tone: "vitality" },
      { t: "tag", at: [240, 78], text: "-dmg dealt", win: [0.28, 0.88], tone: "fire" },
    ],
  },
  2: {
    alt: "Mirage becomes a whirlwind that travels forward through enemies, damaging, slowing and lifting them, then gains bullet evasion.",
    els: [
      { t: "path", d: "M40 110 L265 110" },
      { t: "unit", who: "you", at: [40, 110], label: "You", move: { path: "M40 110 L265 110", win: [0.1, 0.45] }, stay: true },
      { t: "unit", who: "enemy", at: [130, 100], dim: [{ win: [0.23, 0.7], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [190, 122], dim: [{ win: [0.32, 0.75], to: 0.5 }] },
      { t: "pulse", at: [130, 100], time: 0.23, tone: "spirit", r: 22 },
      { t: "pulse", at: [190, 122], time: 0.32, tone: "spirit", r: 22 },
      { t: "tag", at: [150, 70], text: "lift + slow", win: [0.25, 0.75], tone: "cold" },
      { t: "zone", shape: "circle", at: [265, 110], r: 15, win: [0.45, 0.88], tone: "paper", dashed: true, fill: 0.08 },
      { t: "tag", at: [265, 80], text: "evasion", win: [0.47, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "Mirage's bullets stack Djinn Marks on an enemy over time, and pressing the active consumes them all for burst damage at once.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 110] },
      { t: "shot", path: "M72 110 L228 110", win: [0.06, 0.13], tone: "weapon", count: 2, gap: 0.03 },
      { t: "shot", path: "M72 110 L228 110", win: [0.2, 0.27], tone: "weapon", count: 2, gap: 0.03 },
      { t: "shot", path: "M72 110 L228 110", win: [0.34, 0.41], tone: "weapon", count: 2, gap: 0.03 },
      { t: "tag", at: [240, 82], text: "1 mark", win: [0.16, 0.3], tone: "spirit" },
      { t: "tag", at: [240, 82], text: "2 marks", win: [0.3, 0.44], tone: "spirit" },
      { t: "tag", at: [240, 82], text: "3 marks", win: [0.44, 0.56], tone: "spirit" },
      { t: "pulse", at: [240, 110], time: 0.58, tone: "spirit", r: 40 },
      { t: "bar", at: [240, 145], from: 0.9, to: 0.35, time: 0.58, tone: "vitality" },
      { t: "tag", at: [240, 82], text: "consume", win: [0.58, 0.88], tone: "spirit" },
    ],
  },
  4: {
    alt: "Mirage targets a far location, waits a moment, then teleports there and gains a barrier.",
    els: [
      { t: "path", d: "M60 140 L250 65" },
      { t: "zone", shape: "circle", at: [60, 140], r: 16, win: [0.1, 0.5], tone: "spirit", dashed: true, fill: 0.08 },
      { t: "zone", shape: "circle", at: [250, 65], r: 16, win: [0.1, 0.5], tone: "spirit", dashed: true, fill: 0.08 },
      { t: "tag", at: [60, 108], text: "waiting", win: [0.12, 0.48] },
      { t: "unit", who: "you", at: [60, 140], label: "You", move: { path: "M60 140 L250 65", win: [0.5, 0.53] }, stay: true, hide: [[0.47, 0.56]] },
      { t: "pulse", at: [250, 65], time: 0.53, tone: "spirit", r: 34 },
      { t: "zone", shape: "circle", at: [250, 65], r: 15, win: [0.54, 0.88], tone: "vitality", fill: 0.25 },
      { t: "tag", at: [250, 32], text: "barrier", win: [0.56, 0.88], tone: "vitality" },
    ],
  },
};

export default mirage;
