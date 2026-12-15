import type { HeroDiagrams } from "./types";

const bebop: HeroDiagrams = {
  1: {
    alt: "Bebop uppercuts a nearby enemy, knocking them away; where they land they deal spirit damage and reduce the fire rate of other enemies.",
    els: [
      { t: "unit", who: "you", at: [70, 110], label: "You" },
      { t: "path", d: "M97 110 Q165 20 232 110", dashed: true },
      { t: "unit", who: "enemy", at: [97, 110], move: { path: "M97 110 Q165 20 232 110", win: [0.15, 0.45] } },
      { t: "pulse", at: [88, 110], time: 0.14, tone: "paper", r: 26 },
      { t: "pulse", at: [232, 110], time: 0.45, tone: "spirit", r: 46 },
      { t: "zone", shape: "circle", at: [232, 110], r: 42, win: [0.45, 0.6], tone: "spirit", fill: 0.25 },
      { t: "unit", who: "enemy", at: [262, 85] },
      { t: "unit", who: "enemy", at: [255, 142] },
      { t: "tag", at: [240, 175], text: "-fire rate", win: [0.48, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Bebop sticks a bomb on an enemy; after a short delay it explodes, damaging everyone nearby and adding a permanent damage stack.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "shot", path: "M72 110 L198 105", win: [0.08, 0.18], tone: "spirit", shape: "orb" },
      { t: "unit", who: "enemy", at: [210, 105] },
      { t: "unit", who: "enemy", at: [245, 138] },
      { t: "zone", shape: "circle", at: [210, 105], r: 5, win: [0.18, 0.55], tone: "spirit", fill: 0.9 },
      { t: "zone", shape: "circle", at: [210, 105], r: 50, win: [0.2, 0.55], tone: "spirit", dashed: true, fill: 0.04 },
      { t: "pulse", at: [210, 105], time: 0.55, tone: "spirit", r: 56 },
      { t: "zone", shape: "circle", at: [210, 105], r: 50, win: [0.55, 0.68], tone: "spirit", fill: 0.35 },
      { t: "tag", at: [60, 80], text: "+1 stack", win: [0.6, 0.9], tone: "spirit" },
    ],
  },
  3: {
    alt: "Bebop launches his grapple hand, which grabs the first enemy it hits and reels them in to him.",
    els: [
      { t: "unit", who: "you", at: [50, 100], label: "You" },
      { t: "shot", path: "M62 100 L228 100", win: [0.1, 0.3], tone: "brass", shape: "square", trail: true },
      { t: "unit", who: "enemy", at: [240, 100], move: { path: "M240 100 L76 100", win: [0.32, 0.55] } },
      { t: "pulse", at: [240, 100], time: 0.3, tone: "brass", r: 24 },
      { t: "tag", at: [160, 72], text: "pull", win: [0.32, 0.88], tone: "brass" },
      { t: "text", at: [160, 180], text: "30m range" },
    ],
  },
  4: {
    alt: "Bebop channels a huge beam and sweeps it across a group of enemies, damaging and slowing each one it touches.",
    els: [
      { t: "unit", who: "you", at: [40, 100], label: "You" },
      { t: "beam", from: [52, 100], to: [290, 60], win: [0.1, 0.3], tone: "spirit", width: 8 },
      { t: "beam", from: [52, 100], to: [290, 100], win: [0.3, 0.5], tone: "spirit", width: 8 },
      { t: "beam", from: [52, 100], to: [290, 140], win: [0.5, 0.7], tone: "spirit", width: 8 },
      { t: "unit", who: "enemy", at: [200, 75] },
      { t: "unit", who: "enemy", at: [230, 100] },
      { t: "unit", who: "enemy", at: [210, 127] },
      { t: "zone", shape: "circle", at: [200, 75], r: 15, win: [0.2, 0.88], tone: "cold", fill: 0.25 },
      { t: "zone", shape: "circle", at: [230, 100], r: 15, win: [0.4, 0.88], tone: "cold", fill: 0.25 },
      { t: "zone", shape: "circle", at: [210, 127], r: 15, win: [0.6, 0.88], tone: "cold", fill: 0.25 },
      { t: "tag", at: [210, 40], text: "slow", win: [0.22, 0.88], tone: "cold" },
      { t: "text", at: [160, 185], text: "11s channel" },
    ],
  },
};

export default bebop;
