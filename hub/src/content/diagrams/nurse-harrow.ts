import type { HeroDiagrams } from "./types";

const nurseHarrow: HeroDiagrams = {
  1: {
    alt: "Nurse Harrow throws a jar of leeches that latch onto enemies, dealing spirit damage over time and eating away an enemy's buff.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M60 143 Q130 30 210 100", win: [0.08, 0.32], tone: "spirit", shape: "square" },
      { t: "pulse", at: [210, 100], time: 0.32, tone: "spirit", r: 48 },
      { t: "zone", shape: "circle", at: [210, 100], r: 45, win: [0.32, 0.85], tone: "spirit", dashed: true, fill: 0.12 },
      { t: "zone", shape: "circle", at: [195, 85], r: 17, win: [0.0, 0.5], tone: "vitality", fill: 0.1 },
      { t: "unit", who: "enemy", at: [195, 85] },
      { t: "unit", who: "enemy", at: [235, 118] },
      { t: "pulse", at: [195, 85], time: 0.5, tone: "spirit", r: 18 },
      { t: "pulse", at: [235, 118], time: 0.55, tone: "spirit", r: 18 },
      { t: "pulse", at: [195, 85], time: 0.68, tone: "spirit", r: 18 },
      { t: "pulse", at: [235, 118], time: 0.72, tone: "spirit", r: 18 },
      { t: "tag", at: [195, 45], text: "buff eaten", win: [0.5, 0.86], tone: "spirit" },
      { t: "text", at: [265, 185], text: "6.5m radius" },
    ],
  },
  2: {
    alt: "Nurse Harrow gives an ally a rush that numbs incoming damage into specters, then the specters hit all at once when the rush crashes.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M60 144 L150 106", win: [0.05, 0.15], tone: "vitality", shape: "orb" },
      { t: "zone", shape: "circle", at: [160, 100], r: 16, win: [0.15, 0.62], tone: "vitality", fill: 0.15 },
      { t: "unit", who: "ally", at: [160, 100], label: "Ally" },
      { t: "bar", at: [160, 70], from: 1, to: 0.35, time: 0.64, tone: "vitality" },
      { t: "unit", who: "enemy", at: [280, 100] },
      { t: "shot", path: "M268 100 L172 100", win: [0.2, 0.3], tone: "weapon", count: 3, gap: 0.08 },
      { t: "unit", who: "clone", at: [196, 78], r: 6, show: [0.3, 0.66] },
      { t: "unit", who: "clone", at: [198, 122], r: 6, show: [0.38, 0.66] },
      { t: "unit", who: "clone", at: [124, 84], r: 6, show: [0.46, 0.66] },
      { t: "pulse", at: [160, 100], time: 0.64, tone: "dark", r: 40 },
      { t: "tag", at: [160, 55], text: "rush", win: [0.15, 0.6], tone: "vitality" },
      { t: "tag", at: [160, 55], text: "crash", win: [0.64, 0.88], tone: "dark" },
    ],
  },
  3: {
    alt: "Nurse Harrow's gun fires healing syringes into an ally, then shooting an enemy earns back a needle charge.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "ally", at: [220, 60], label: "Ally" },
      { t: "bar", at: [220, 32], from: 0.3, to: 0.9, time: 0.36, tone: "vitality" },
      { t: "shot", path: "M72 106 L208 64", win: [0.1, 0.2], tone: "vitality", shape: "bolt", count: 4, gap: 0.05 },
      { t: "tag", at: [275, 64], text: "+heal", win: [0.3, 0.6], tone: "vitality" },
      { t: "unit", who: "enemy", at: [230, 160] },
      { t: "shot", path: "M72 114 L218 156", win: [0.5, 0.6], tone: "weapon", count: 3, gap: 0.05 },
      { t: "pulse", at: [230, 160], time: 0.6, tone: "weapon", r: 20 },
      { t: "tag", at: [60, 80], text: "+charge", win: [0.64, 0.88], tone: "vitality" },
    ],
  },
  4: {
    alt: "Nurse Harrow opens her bag, damaging enemies in a cone; their terror builds until they flee away from her in fear.",
    els: [
      { t: "zone", shape: "poly", points: "52 105 300 30 300 180", win: [0.1, 0.85], tone: "spirit", fill: 0.15 },
      { t: "unit", who: "you", at: [40, 105], label: "You" },
      { t: "unit", who: "enemy", at: [185, 88], move: { path: "M185 88 L285 62", win: [0.5, 0.75] }, stay: true },
      { t: "unit", who: "enemy", at: [195, 135], move: { path: "M195 135 L290 160", win: [0.5, 0.75] }, stay: true },
      { t: "pulse", at: [185, 88], time: 0.2, tone: "spirit", r: 18 },
      { t: "pulse", at: [195, 135], time: 0.25, tone: "spirit", r: 18 },
      { t: "pulse", at: [185, 88], time: 0.35, tone: "spirit", r: 18 },
      { t: "pulse", at: [195, 135], time: 0.4, tone: "spirit", r: 18 },
      { t: "bar", at: [130, 40], from: 0, to: 1, time: 0.4, tone: "dark" },
      { t: "tag", at: [130, 30], text: "terror", win: [0.12, 0.48], tone: "dark" },
      { t: "tag", at: [130, 30], text: "fear", win: [0.5, 0.88], tone: "dark" },
    ],
  },
};

export default nurseHarrow;
