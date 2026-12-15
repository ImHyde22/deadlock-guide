import type { HeroDiagrams } from "./types";

const billy: HeroDiagrams = {
  1: {
    alt: "Billy slams his bat into the ground, pulling a jumping enemy down, and the shockwave knocks up enemies around him.",
    els: [
      { t: "unit", who: "you", at: [160, 110], label: "You" },
      { t: "pulse", at: [160, 110], time: 0.2, tone: "paper", r: 30 },
      { t: "zone", shape: "circle", at: [160, 110], r: 60, win: [0.2, 0.45], tone: "spirit", grow: true, fill: 0.2 },
      { t: "unit", who: "enemy", at: [205, 80] },
      { t: "unit", who: "enemy", at: [115, 135] },
      { t: "tag", at: [205, 58], text: "airborne", win: [0.02, 0.22] },
      { t: "tag", at: [210, 58], text: "pulled down", win: [0.24, 0.88] },
      { t: "tag", at: [100, 165], text: "knockup", win: [0.3, 0.88], tone: "spirit" },
      { t: "text", at: [272, 185], text: "4m range" },
    ],
  },
  2: {
    alt: "Billy charges head first into an enemy and sends them both into the air, and the cooldown halves on impact.",
    els: [
      { t: "path", d: "M50 110 L200 110", dashed: true },
      { t: "unit", who: "you", at: [50, 110], label: "You", move: { path: "M50 110 L200 110 L205 80", win: [0.1, 0.5] } },
      { t: "unit", who: "enemy", at: [222, 110], move: { path: "M222 110 L234 76", win: [0.43, 0.5] } },
      { t: "pulse", at: [212, 110], time: 0.43, tone: "paper", r: 30 },
      { t: "tag", at: [222, 48], text: "airborne", win: [0.5, 0.88] },
      { t: "tag", at: [110, 150], text: "-50% cooldown", win: [0.46, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "Passive: Billy's melee hit refills his ammo and marks the enemy as Wrecked, then he keeps shooting.",
    els: [
      { t: "unit", who: "you", at: [110, 110], label: "You" },
      { t: "bar", at: [110, 84], from: 0.15, to: 1, time: 0.24, tone: "weapon" },
      { t: "shot", path: "M122 110 L146 110", win: [0.1, 0.18], tone: "paper", shape: "blade" },
      { t: "unit", who: "enemy", at: [165, 110] },
      { t: "pulse", at: [160, 110], time: 0.18, tone: "paper", r: 24 },
      { t: "zone", shape: "circle", at: [165, 110], r: 17, win: [0.2, 0.88], tone: "brass", dashed: true, fill: 0.1 },
      { t: "tag", at: [110, 70], text: "+ammo", win: [0.26, 0.88], tone: "weapon" },
      { t: "tag", at: [178, 80], text: "wrecked", win: [0.22, 0.88], tone: "brass" },
      { t: "shot", path: "M122 112 L152 112", win: [0.42, 0.48], tone: "weapon", count: 4, gap: 0.06 },
      { t: "text", at: [160, 185], text: "Passive" },
    ],
  },
  4: {
    alt: "Billy chains nearby enemies to him so they cannot dash away, then yanks them all in for spirit damage.",
    els: [
      { t: "unit", who: "you", at: [160, 100], label: "You" },
      { t: "beam", from: [160, 100], to: [90, 60], win: [0.1, 0.55], tone: "brass", width: 2, dashed: true },
      { t: "beam", from: [160, 100], to: [240, 70], win: [0.1, 0.55], tone: "brass", width: 2, dashed: true },
      { t: "beam", from: [160, 100], to: [225, 150], win: [0.1, 0.55], tone: "brass", width: 2, dashed: true },
      { t: "unit", who: "enemy", at: [90, 60], move: { path: "M90 60 L134 84", win: [0.55, 0.64] } },
      { t: "unit", who: "enemy", at: [240, 70], move: { path: "M240 70 L187 88", win: [0.55, 0.64] } },
      { t: "unit", who: "enemy", at: [225, 150], move: { path: "M225 150 L184 124", win: [0.55, 0.64] } },
      { t: "tag", at: [160, 35], text: "no dashes", win: [0.15, 0.55] },
      { t: "pulse", at: [160, 100], time: 0.64, tone: "spirit", r: 50 },
      { t: "tag", at: [160, 35], text: "yank", win: [0.58, 0.88], tone: "spirit" },
      { t: "text", at: [270, 185], text: "12m range" },
    ],
  },
};

export default billy;
