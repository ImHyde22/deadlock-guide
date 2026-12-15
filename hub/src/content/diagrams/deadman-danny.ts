import type { HeroDiagrams } from "./types";

const deadmanDanny: HeroDiagrams = {
  1: {
    alt: "Danny lodges a line of spirit missiles in the ground; an enemy walks in, they explode and mark him, and a charged shot consumes the mark to slow him.",
    els: [
      { t: "unit", who: "you", at: [40, 160], label: "You" },
      { t: "shot", path: "M50 155 L140 70", win: [0.08, 0.18], tone: "spirit", shape: "bolt" },
      { t: "shot", path: "M50 155 L175 80", win: [0.1, 0.2], tone: "spirit", shape: "bolt" },
      { t: "shot", path: "M50 155 L210 90", win: [0.12, 0.22], tone: "spirit", shape: "bolt" },
      { t: "shot", path: "M50 155 L245 100", win: [0.14, 0.24], tone: "spirit", shape: "bolt" },
      { t: "shot", path: "M50 155 L280 110", win: [0.16, 0.26], tone: "spirit", shape: "bolt" },
      { t: "zone", shape: "circle", at: [140, 70], r: 5, win: [0.18, 0.88], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [175, 80], r: 5, win: [0.2, 0.88], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [210, 90], r: 5, win: [0.22, 0.45], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [245, 100], r: 5, win: [0.24, 0.45], tone: "spirit", fill: 0.8 },
      { t: "zone", shape: "circle", at: [280, 110], r: 5, win: [0.26, 0.88], tone: "spirit", fill: 0.8 },
      { t: "unit", who: "enemy", at: [250, 175], move: { path: "M250 175 L222 110", win: [0.2, 0.44] } },
      { t: "pulse", at: [210, 90], time: 0.45, tone: "spirit", r: 28 },
      { t: "pulse", at: [245, 100], time: 0.45, tone: "spirit", r: 28 },
      { t: "zone", shape: "circle", at: [222, 110], r: 16, win: [0.47, 0.68], tone: "spirit", dashed: true },
      { t: "tag", at: [222, 140], text: "mark", win: [0.47, 0.66], tone: "spirit" },
      { t: "shot", path: "M52 158 L210 114", win: [0.6, 0.68], tone: "weapon", shape: "bolt", trail: true },
      { t: "pulse", at: [222, 110], time: 0.68, tone: "spirit", r: 26 },
      { t: "zone", shape: "circle", at: [222, 110], r: 16, win: [0.69, 0.88], tone: "cold", fill: 0.25 },
      { t: "tag", at: [222, 140], text: "slow", win: [0.69, 0.88], tone: "cold" },
    ],
  },
  2: {
    alt: "Danny flies on his jetpack until it overheats, then dives onto a group of enemies, exploding and launching them.",
    els: [
      { t: "path", d: "M40 160 Q60 20 205 100", dashed: true },
      { t: "unit", who: "you", at: [40, 160], label: "You", move: { path: "M40 160 Q60 20 205 100", win: [0.08, 0.5] } },
      { t: "tag", at: [70, 35], text: "overheat", win: [0.28, 0.5], tone: "fire" },
      { t: "zone", shape: "circle", at: [205, 100], r: 45, win: [0.3, 0.5], tone: "brass", dashed: true, fill: 0.05 },
      { t: "zone", shape: "circle", at: [205, 100], r: 45, win: [0.5, 0.62], tone: "brass", fill: 0.35 },
      { t: "pulse", at: [205, 100], time: 0.5, tone: "paper", r: 52 },
      { t: "unit", who: "enemy", at: [225, 80], move: { path: "M225 80 L250 55", win: [0.5, 0.6] } },
      { t: "unit", who: "enemy", at: [215, 128], move: { path: "M215 128 L232 152", win: [0.5, 0.6] } },
      { t: "tag", at: [275, 110], text: "launched", win: [0.52, 0.88] },
      { t: "text", at: [265, 185], text: "6.5m radius" },
    ],
  },
  3: {
    alt: "Danny sprays fuel that shreds an enemy's bullet resist, building to a backblast that deals spirit damage and throws him backwards.",
    els: [
      { t: "unit", who: "you", at: [110, 100], label: "You", move: { path: "M110 100 L40 100", win: [0.46, 0.58] } },
      { t: "zone", shape: "poly", points: "122,100 250,72 250,128", win: [0.1, 0.45], tone: "weapon", fill: 0.15 },
      { t: "shot", path: "M122 100 L228 100", win: [0.1, 0.18], tone: "weapon", count: 6, gap: 0.045 },
      { t: "unit", who: "enemy", at: [240, 100] },
      { t: "tag", at: [240, 60], text: "-bullet resist", win: [0.2, 0.88], tone: "weapon" },
      { t: "pulse", at: [180, 100], time: 0.45, tone: "spirit", r: 60 },
      { t: "zone", shape: "poly", points: "122,100 250,72 250,128", win: [0.45, 0.56], tone: "spirit", fill: 0.35 },
      { t: "tag", at: [75, 70], text: "backblast", win: [0.48, 0.88], tone: "spirit" },
      { t: "text", at: [240, 180], text: "22m range" },
    ],
  },
  4: {
    alt: "Danny grabs a nearby enemy, flies up with them and crashes down, dealing spirit damage to both, with more to an enemy under half health.",
    els: [
      { t: "path", d: "M90 110 Q160 20 226 110", dashed: true },
      { t: "beam", from: [90, 110], to: [115, 110], win: [0.08, 0.18], tone: "brass", width: 3 },
      { t: "unit", who: "you", at: [90, 110], label: "You", move: { path: "M90 110 Q160 20 226 110", win: [0.18, 0.55] } },
      { t: "unit", who: "enemy", at: [115, 110], move: { path: "M115 110 Q190 20 258 110", win: [0.18, 0.55] } },
      { t: "pulse", at: [242, 110], time: 0.55, tone: "spirit", r: 50 },
      { t: "zone", shape: "circle", at: [242, 110], r: 45, win: [0.55, 0.66], tone: "spirit", fill: 0.3 },
      { t: "bar", at: [266, 80], from: 0.45, to: 0.05, time: 0.58, tone: "vitality", w: 36 },
      { t: "tag", at: [250, 55], text: "low HP bonus", win: [0.6, 0.88], tone: "spirit" },
      { t: "text", at: [100, 175], text: "10m grab" },
    ],
  },
};

export default deadmanDanny;
