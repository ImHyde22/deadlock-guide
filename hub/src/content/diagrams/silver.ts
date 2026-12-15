import type { HeroDiagrams } from "./types";

const silver: HeroDiagrams = {
  1: {
    alt: "Silver instantly reloads and fires a fast, less accurate burst that deals bonus damage based on the target's health.",
    els: [
      { t: "unit", who: "you", at: [60, 100], label: "You" },
      { t: "tag", at: [60, 70], text: "reload", win: [0.06, 0.3] },
      { t: "unit", who: "enemy", at: [250, 100] },
      { t: "shot", path: "M72 100 L238 100", win: [0.15, 0.25], tone: "weapon", count: 4, gap: 0.09 },
      { t: "shot", path: "M72 98 L240 90", win: [0.19, 0.29], tone: "weapon", count: 3, gap: 0.09 },
      { t: "shot", path: "M72 102 L300 140", win: [0.23, 0.35], tone: "weapon", count: 2, gap: 0.12 },
      { t: "bar", at: [250, 72], from: 1, to: 0.45, time: 0.45, tone: "enemy" },
      { t: "tag", at: [250, 58], text: "+% health dmg", win: [0.3, 0.88], tone: "weapon" },
    ],
  },
  2: {
    alt: "Silver dashes into an enemy, kicks them and bounces back, marking them; shooting the marked enemy deals bonus spirit damage.",
    els: [
      { t: "unit", who: "enemy", at: [232, 100] },
      { t: "unit", who: "you", at: [60, 100], label: "You", move: { path: "M60 100 L210 100 L140 100", win: [0.1, 0.4] } },
      { t: "pulse", at: [222, 100], time: 0.31, tone: "paper", r: 24 },
      { t: "zone", shape: "circle", at: [232, 100], r: 18, win: [0.31, 0.56], tone: "spirit", dashed: true, fill: 0.1 },
      { t: "tag", at: [232, 70], text: "marked", win: [0.32, 0.54], tone: "spirit" },
      { t: "shot", path: "M152 100 L220 100", win: [0.46, 0.53], tone: "weapon", count: 2, gap: 0.04 },
      { t: "pulse", at: [232, 100], time: 0.56, tone: "spirit", r: 32 },
      { t: "tag", at: [232, 70], text: "+spirit dmg", win: [0.57, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Silver throws a bola at an enemy, damaging and slowing them and stopping them from dashing or using stamina.",
    els: [
      { t: "unit", who: "you", at: [60, 100], label: "You" },
      { t: "unit", who: "enemy", at: [230, 100] },
      { t: "shot", path: "M72 100 L218 100", win: [0.1, 0.3], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [230, 100], time: 0.3, tone: "spirit", r: 28 },
      { t: "zone", shape: "circle", at: [230, 100], r: 18, win: [0.3, 0.88], tone: "cold", fill: 0.3 },
      { t: "tag", at: [230, 70], text: "no dash", win: [0.33, 0.88] },
      { t: "tag", at: [230, 140], text: "slow", win: [0.33, 0.88], tone: "cold" },
    ],
  },
  4: {
    alt: "Dealing damage fills Silver's bloodlust; when it is full he transforms into a werewolf with more max health.",
    els: [
      { t: "unit", who: "enemy", at: [255, 110] },
      { t: "shot", path: "M102 110 L243 110", win: [0.06, 0.14], tone: "weapon", count: 4, gap: 0.07 },
      { t: "bar", at: [90, 78], from: 0.2, to: 1, time: 0.3, tone: "fire" },
      { t: "tag", at: [90, 66], text: "bloodlust", win: [0.08, 0.4], tone: "fire" },
      { t: "unit", who: "you", at: [90, 110], label: "You" },
      { t: "pulse", at: [90, 110], time: 0.42, tone: "vitality", r: 40 },
      { t: "unit", who: "you", at: [90, 110], r: 18, show: [0.42, 0.88] },
      { t: "tag", at: [90, 60], text: "transform", win: [0.44, 0.88], tone: "vitality" },
      { t: "text", at: [160, 185], text: "Passive: full bar = wolf" },
    ],
  },
};

export default silver;
