import type { HeroDiagrams } from "./types";

const calico: HeroDiagrams = {
  1: {
    alt: "Calico throws a cluster of bombs where the enemy is walking; they explode after a delay and the whole cluster hits.",
    els: [
      { t: "unit", who: "you", at: [50, 130], label: "You" },
      { t: "shot", path: "M60 125 L205 82", win: [0.1, 0.24], tone: "spirit", shape: "orb" },
      { t: "shot", path: "M60 125 L238 80", win: [0.11, 0.25], tone: "spirit", shape: "orb" },
      { t: "shot", path: "M60 125 L208 108", win: [0.12, 0.26], tone: "spirit", shape: "orb" },
      { t: "shot", path: "M60 125 L238 106", win: [0.13, 0.27], tone: "spirit", shape: "orb" },
      { t: "zone", shape: "circle", at: [205, 82], r: 5, win: [0.24, 0.5], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [238, 80], r: 5, win: [0.25, 0.5], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [208, 108], r: 5, win: [0.26, 0.5], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [238, 106], r: 5, win: [0.27, 0.5], tone: "spirit", fill: 0.8 },
      { t: "unit", who: "enemy", at: [280, 160], move: { path: "M280 160 L222 94", win: [0.15, 0.46] } },
      { t: "pulse", at: [205, 82], time: 0.5, tone: "spirit", r: 22 },
      { t: "pulse", at: [238, 80], time: 0.5, tone: "spirit", r: 22 },
      { t: "pulse", at: [208, 108], time: 0.5, tone: "spirit", r: 22 },
      { t: "pulse", at: [238, 106], time: 0.5, tone: "spirit", r: 22 },
      { t: "tag", at: [222, 52], text: "delay", win: [0.26, 0.5] },
      { t: "tag", at: [222, 52], text: "full hit", win: [0.52, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Calico dashes forward and slashes all enemies in a circle, healing a little when she hits a hero.",
    els: [
      { t: "path", d: "M50 110 L170 110", dashed: true },
      { t: "unit", who: "you", at: [50, 110], label: "You", move: { path: "M50 110 L170 110", win: [0.1, 0.32] } },
      { t: "zone", shape: "circle", at: [170, 110], r: 50, win: [0.34, 0.5], tone: "paper", grow: true, fill: 0.2 },
      { t: "pulse", at: [170, 110], time: 0.34, tone: "paper", r: 56 },
      { t: "unit", who: "enemy", at: [212, 92] },
      { t: "unit", who: "enemy", at: [195, 148] },
      { t: "bar", at: [170, 76], from: 0.5, to: 0.72, time: 0.45, tone: "vitality", w: 36 },
      { t: "tag", at: [130, 70], text: "+heal", win: [0.45, 0.88], tone: "vitality" },
      { t: "text", at: [270, 185], text: "9m range" },
    ],
  },
  3: {
    alt: "Calico turns into Ava and runs across the map, getting faster over time and hidden from the enemy minimap.",
    els: [
      { t: "zone", shape: "circle", at: [40, 150], r: 18, win: [0.03, 0.12], tone: "dark", grow: true, fill: 0.4 },
      { t: "path", d: "M40 150 Q160 10 280 150", tone: "dark", dashed: true },
      { t: "unit", who: "you", at: [40, 150], label: "You", move: { path: "M40 150 Q160 10 280 150", win: [0.1, 0.75] } },
      { t: "tag", at: [110, 178], text: "+speed", win: [0.25, 0.88], tone: "vitality" },
      { t: "tag", at: [205, 178], text: "off minimap", win: [0.4, 0.88], tone: "dark" },
    ],
  },
  4: {
    alt: "Calico vanishes into the shadows in the middle of enemies, dealing spirit damage, moves untargetable, then returns and hits them again.",
    els: [
      { t: "unit", who: "enemy", at: [150, 60] },
      { t: "unit", who: "enemy", at: [150, 145] },
      { t: "zone", shape: "circle", at: [130, 100], r: 55, win: [0.1, 0.22], tone: "dark", fill: 0.3 },
      { t: "pulse", at: [130, 100], time: 0.12, tone: "spirit", r: 58 },
      { t: "unit", who: "you", at: [130, 100], label: "You", hide: [[0.13, 0.58]], move: { path: "M130 100 L175 105", win: [0.2, 0.55] } },
      { t: "tag", at: [250, 60], text: "untargetable", win: [0.15, 0.56], tone: "dark" },
      { t: "zone", shape: "circle", at: [175, 105], r: 55, win: [0.58, 0.7], tone: "spirit", fill: 0.25 },
      { t: "pulse", at: [175, 105], time: 0.58, tone: "spirit", r: 58 },
      { t: "tag", at: [250, 60], text: "hit again", win: [0.6, 0.88], tone: "spirit" },
      { t: "text", at: [265, 185], text: "7.5m radius" },
    ],
  },
};

export default calico;
