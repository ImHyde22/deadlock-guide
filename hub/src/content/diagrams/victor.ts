import type { HeroDiagrams } from "./types";

const victor: HeroDiagrams = {
  1: {
    alt: "Taking damage charges Victor's Pain Battery; once full he fires a fan of bolts that hit each enemy once.",
    els: [
      { t: "unit", who: "you", at: [80, 110], label: "You" },
      { t: "unit", who: "enemy", at: [250, 60] },
      { t: "unit", who: "enemy", at: [262, 110] },
      { t: "unit", who: "enemy", at: [250, 160] },
      { t: "shot", path: "M250 110 L92 110", win: [0.04, 0.16], tone: "weapon", count: 3, gap: 0.04 },
      { t: "bar", at: [80, 78], from: 0.3, to: 1, time: 0.22, tone: "spirit" },
      { t: "tag", at: [80, 66], text: "charged", win: [0.24, 0.42], tone: "spirit" },
      { t: "shot", path: "M92 105 L238 64", win: [0.38, 0.5], tone: "spirit", shape: "bolt" },
      { t: "shot", path: "M92 110 L250 110", win: [0.38, 0.5], tone: "spirit", shape: "bolt" },
      { t: "shot", path: "M92 115 L238 156", win: [0.38, 0.5], tone: "spirit", shape: "bolt" },
      { t: "pulse", at: [250, 60], time: 0.5, tone: "spirit", r: 24 },
      { t: "pulse", at: [262, 110], time: 0.5, tone: "spirit", r: 24 },
      { t: "pulse", at: [250, 160], time: 0.5, tone: "spirit", r: 24 },
      { t: "text", at: [160, 185], text: "Charged by damage taken" },
    ],
  },
  2: {
    alt: "Victor damages himself, then gains regeneration and a burst of move speed.",
    els: [
      { t: "pulse", at: [50, 110], time: 0.1, tone: "spirit", r: 28 },
      { t: "tag", at: [50, 80], text: "self dmg", win: [0.1, 0.3], tone: "spirit" },
      { t: "path", d: "M50 110 L275 110", dashed: true },
      { t: "unit", who: "clone", at: [125, 110], show: [0.32, 0.6] },
      { t: "unit", who: "clone", at: [200, 110], show: [0.42, 0.7] },
      { t: "unit", who: "you", at: [50, 110], label: "You", move: { path: "M50 110 L275 110", win: [0.22, 0.55] } },
      { t: "tag", at: [200, 80], text: "+move speed", win: [0.3, 0.88], tone: "vitality" },
      { t: "tag", at: [200, 145], text: "+regen", win: [0.35, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "Victor's aura damages nearby enemies and himself, and the damage keeps climbing the longer it stays on.",
    els: [
      { t: "zone", shape: "circle", at: [150, 100], r: 60, win: [0.1, 0.88], tone: "spirit", grow: true, fill: 0.15 },
      { t: "pulse", at: [150, 100], time: 0.25, tone: "spirit", r: 30 },
      { t: "pulse", at: [150, 100], time: 0.45, tone: "spirit", r: 48 },
      { t: "pulse", at: [150, 100], time: 0.65, tone: "spirit", r: 66 },
      { t: "unit", who: "you", at: [150, 100], label: "You" },
      { t: "bar", at: [150, 72], from: 1, to: 0.8, time: 0.5 },
      { t: "unit", who: "enemy", at: [200, 70] },
      { t: "bar", at: [200, 42], from: 1, to: 0.4, time: 0.5, tone: "enemy" },
      { t: "unit", who: "enemy", at: [100, 135] },
      { t: "tag", at: [140, 24], text: "ramps up", win: [0.3, 0.88], tone: "spirit" },
      { t: "text", at: [270, 185], text: "8m radius" },
    ],
  },
  4: {
    alt: "When Victor takes lethal damage he releases a slowing wave, then revives and stuns the enemies around him.",
    els: [
      { t: "unit", who: "enemy", at: [95, 55], dim: [{ win: [0.57, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [235, 65], dim: [{ win: [0.57, 0.88], to: 0.5 }] },
      { t: "unit", who: "enemy", at: [225, 150], dim: [{ win: [0.57, 0.88], to: 0.5 }] },
      { t: "shot", path: "M224 70 L172 96", win: [0.04, 0.16], tone: "weapon", count: 3, gap: 0.03 },
      { t: "unit", who: "you", at: [160, 100], label: "You", dim: [{ win: [0.22, 0.55], to: 0.25 }] },
      { t: "tag", at: [160, 72], text: "lethal", win: [0.17, 0.45], tone: "enemy" },
      { t: "pulse", at: [160, 100], time: 0.22, tone: "cold", r: 88 },
      { t: "tag", at: [160, 30], text: "slow", win: [0.24, 0.5], tone: "cold" },
      { t: "pulse", at: [160, 100], time: 0.55, tone: "spirit", r: 92 },
      { t: "zone", shape: "circle", at: [160, 100], r: 88, win: [0.55, 0.65], tone: "spirit", fill: 0.15 },
      { t: "tag", at: [160, 72], text: "revive", win: [0.56, 0.88], tone: "vitality" },
      { t: "tag", at: [160, 30], text: "stun", win: [0.58, 0.88] },
      { t: "text", at: [160, 185], text: "Passive: on death" },
    ],
  },
};

export default victor;
