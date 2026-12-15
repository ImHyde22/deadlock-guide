import type { HeroDiagrams } from "./types";

const violet: HeroDiagrams = {
  1: {
    alt: "Violet steers an inked shot around cover into an enemy hero; the splash hits and cuts her cooldowns.",
    els: [
      { t: "wall", x: 145, y: 72, w: 14, h: 66 },
      { t: "unit", who: "you", at: [50, 110], label: "You" },
      { t: "unit", who: "enemy", at: [250, 110] },
      { t: "shot", path: "M62 106 Q150 10 238 106", win: [0.1, 0.42], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [250, 110], time: 0.42, tone: "spirit", r: 30 },
      { t: "zone", shape: "circle", at: [250, 110], r: 20, win: [0.42, 0.7], tone: "spirit" },
      { t: "tag", at: [250, 150], text: "splash", win: [0.44, 0.85], tone: "spirit" },
      { t: "tag", at: [50, 80], text: "-cooldowns", win: [0.5, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Violet's brush travels forward leaving a trail that slows enemies, hitting harder the further it goes, then flicks for a bigger hit.",
    els: [
      { t: "unit", who: "you", at: [40, 100], label: "You" },
      { t: "beam", from: [52, 100], to: [100, 100], win: [0.15, 0.85], tone: "cold", width: 4 },
      { t: "beam", from: [100, 100], to: [150, 100], win: [0.25, 0.85], tone: "cold", width: 7 },
      { t: "beam", from: [150, 100], to: [200, 100], win: [0.35, 0.85], tone: "cold", width: 10 },
      { t: "beam", from: [200, 100], to: [245, 100], win: [0.45, 0.85], tone: "cold", width: 13 },
      { t: "shot", path: "M52 100 L245 100", win: [0.1, 0.5], tone: "spirit", shape: "square" },
      { t: "unit", who: "enemy", at: [110, 100] },
      { t: "tag", at: [110, 75], text: "slow", win: [0.22, 0.85], tone: "cold" },
      { t: "pulse", at: [255, 100], time: 0.5, tone: "spirit", r: 45 },
      { t: "zone", shape: "circle", at: [255, 100], r: 34, win: [0.5, 0.86], tone: "spirit", fill: 0.15 },
      { t: "unit", who: "enemy", at: [262, 108] },
      { t: "tag", at: [255, 55], text: "flick hit", win: [0.52, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Violet sketches an enemy while looking at them; when the sketch completes they take damage, are stunned and drop a sketch she picks up for stats.",
    els: [
      { t: "unit", who: "you", at: [60, 100], label: "You", move: { path: "M60 100 L234 140", win: [0.66, 0.8] } },
      { t: "beam", from: [72, 100], to: [238, 100], win: [0.1, 0.6], tone: "spirit", width: 2, dashed: true },
      { t: "shot", path: "M72 100 L238 100", win: [0.12, 0.22], tone: "spirit", count: 5, gap: 0.08 },
      { t: "tag", at: [60, 72], text: "drawing", win: [0.12, 0.58], tone: "spirit" },
      { t: "unit", who: "enemy", at: [250, 100], dim: [{ win: [0.6, 0.85], to: 0.45 }] },
      { t: "bar", at: [250, 72], from: 0.8, to: 0.4, time: 0.6, tone: "vitality" },
      { t: "pulse", at: [250, 100], time: 0.6, tone: "spirit", r: 34 },
      { t: "tag", at: [250, 58], text: "stun", win: [0.62, 0.85] },
      { t: "unit", who: "box", at: [250, 140], r: 6, show: [0.62, 0.82] },
      { t: "tag", at: [285, 140], text: "+stats", win: [0.8, 0.92], tone: "vitality" },
    ],
  },
  4: {
    alt: "Violet paints a large ink circle that grants allies inside spirit power; an enemy who leaves it takes damage and is silenced and slowed.",
    els: [
      { t: "zone", shape: "circle", at: [150, 100], r: 70, win: [0.08, 0.88], tone: "dark", grow: true, fill: 0.35 },
      { t: "unit", who: "you", at: [140, 95], label: "You" },
      { t: "unit", who: "ally", at: [110, 130] },
      { t: "tag", at: [125, 68], text: "+spirit", win: [0.22, 0.88], tone: "spirit" },
      { t: "unit", who: "enemy", at: [185, 90], move: { path: "M185 90 L258 62", win: [0.35, 0.55] } },
      { t: "pulse", at: [216, 78], time: 0.44, tone: "spirit", r: 32 },
      { t: "tag", at: [262, 38], text: "silence + slow", win: [0.48, 0.88], tone: "spirit" },
      { t: "unit", who: "enemy", at: [180, 140] },
    ],
  },
};

export default violet;
