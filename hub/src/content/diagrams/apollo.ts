import type { HeroDiagrams } from "./types";

const apollo: HeroDiagrams = {
  1: {
    alt: "Apollo draws a sigil in front of him, then leaps backwards as it explodes, damaging and slowing the enemy caught in it.",
    els: [
      { t: "zone", shape: "circle", at: [195, 105], r: 34, win: [0.08, 0.3], tone: "spirit", dashed: true, grow: true, fill: 0.08 },
      { t: "zone", shape: "circle", at: [195, 105], r: 34, win: [0.3, 0.45], tone: "spirit", fill: 0.35 },
      { t: "pulse", at: [195, 105], time: 0.3, tone: "spirit", r: 44 },
      { t: "path", d: "M130 110 Q95 60 55 110", dashed: true },
      { t: "unit", who: "you", at: [130, 110], label: "You", move: { path: "M130 110 Q95 60 55 110", win: [0.3, 0.5] } },
      { t: "unit", who: "enemy", at: [210, 100] },
      { t: "zone", shape: "circle", at: [210, 100], r: 16, win: [0.32, 0.88], tone: "cold", fill: 0.25 },
      { t: "tag", at: [210, 55], text: "slow", win: [0.34, 0.88], tone: "cold" },
      { t: "tag", at: [95, 55], text: "leap back", win: [0.36, 0.88] },
    ],
  },
  2: {
    alt: "Apollo deflects an enemy ability, then dashes back at the attacker, knocking them back and slowing them.",
    els: [
      { t: "unit", who: "enemy", at: [250, 100], label: "Enemy", move: { path: "M250 100 L285 100", win: [0.55, 0.62] } },
      { t: "shot", path: "M238 100 L104 100", win: [0.08, 0.28], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "circle", at: [90, 100], r: 20, win: [0.05, 0.36], tone: "brass", fill: 0.15 },
      { t: "pulse", at: [100, 100], time: 0.28, tone: "brass", r: 30 },
      { t: "tag", at: [90, 62], text: "deflect", win: [0.28, 0.42], tone: "brass" },
      { t: "unit", who: "you", at: [90, 100], label: "You", move: { path: "M90 100 L222 100", win: [0.42, 0.55] } },
      { t: "pulse", at: [248, 100], time: 0.55, tone: "spirit", r: 30 },
      { t: "zone", shape: "circle", at: [285, 100], r: 16, win: [0.6, 0.88], tone: "cold", fill: 0.25 },
      { t: "tag", at: [270, 65], text: "slow", win: [0.6, 0.88], tone: "cold" },
    ],
  },
  3: {
    alt: "Apollo holds the key to charge, releases in the perfect window and lunges, the stab piercing two enemies in a line.",
    els: [
      { t: "zone", shape: "circle", at: [50, 100], r: 22, win: [0.05, 0.3], tone: "brass", grow: true, dashed: true, fill: 0.1 },
      { t: "tag", at: [50, 66], text: "perfect", win: [0.26, 0.45], tone: "brass" },
      { t: "unit", who: "you", at: [50, 100], label: "You", move: { path: "M50 100 L120 100", win: [0.3, 0.4] } },
      { t: "shot", path: "M130 100 L290 100", win: [0.34, 0.5], tone: "brass", shape: "blade", trail: true },
      { t: "unit", who: "enemy", at: [185, 100] },
      { t: "unit", who: "enemy", at: [240, 100] },
      { t: "pulse", at: [185, 100], time: 0.4, tone: "brass", r: 26 },
      { t: "pulse", at: [240, 100], time: 0.45, tone: "brass", r: 26 },
      { t: "tag", at: [212, 68], text: "pierce", win: [0.46, 0.88], tone: "brass" },
      { t: "text", at: [160, 180], text: "8s to lunge" },
    ],
  },
  4: {
    alt: "Apollo slashes far ahead; struck enemies freeze in slow motion, then take a big hit that finishes the one below half health.",
    els: [
      { t: "zone", shape: "circle", at: [40, 100], r: 18, win: [0.03, 0.14], tone: "brass", grow: true, fill: 0.15 },
      { t: "unit", who: "you", at: [40, 100], label: "You" },
      { t: "zone", shape: "poly", points: "55,94 295,70 295,130 55,106", win: [0.14, 0.28], tone: "brass", fill: 0.3 },
      { t: "unit", who: "enemy", at: [210, 86], dim: [{ win: [0.28, 0.68], to: 0.5 }, { win: [0.72, 0.9], to: 0.15 }] },
      { t: "unit", who: "enemy", at: [255, 122], dim: [{ win: [0.28, 0.68], to: 0.5 }] },
      { t: "bar", at: [210, 64], from: 0.45, to: 0, time: 0.68, tone: "vitality", w: 36 },
      { t: "bar", at: [255, 100], from: 0.9, to: 0.55, time: 0.68, tone: "vitality", w: 36 },
      { t: "tag", at: [230, 40], text: "slow motion", win: [0.3, 0.64], tone: "cold" },
      { t: "pulse", at: [210, 86], time: 0.68, tone: "paper", r: 32 },
      { t: "pulse", at: [255, 122], time: 0.68, tone: "paper", r: 24 },
      { t: "tag", at: [230, 40], text: "big hit", win: [0.68, 0.9] },
    ],
  },
};

export default apollo;
