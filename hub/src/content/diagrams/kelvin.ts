import type { HeroDiagrams } from "./types";

const kelvin: HeroDiagrams = {
  1: {
    alt: "Kelvin throws a frost grenade between an ally and an enemy: the cloud heals the ally and damages and slows the enemy.",
    els: [
      { t: "unit", who: "you", at: [45, 110], label: "You" },
      { t: "shot", path: "M57 108 Q130 45 200 105", win: [0.04, 0.2], tone: "cold", shape: "orb" },
      { t: "zone", shape: "circle", at: [200, 105], r: 55, win: [0.2, 0.88], tone: "cold", grow: true },
      { t: "pulse", at: [200, 105], time: 0.2, tone: "cold", r: 58 },
      { t: "unit", who: "ally", at: [170, 88], label: "Ally" },
      { t: "bar", at: [170, 60], from: 0.4, to: 0.8, time: 0.32, tone: "vitality" },
      { t: "tag", at: [170, 44], text: "+heal", win: [0.32, 0.88], tone: "vitality" },
      { t: "unit", who: "enemy", at: [235, 122], move: { path: "M235 122 L250 132", win: [0.2, 0.88] } },
      { t: "pulse", at: [235, 122], time: 0.25, tone: "spirit", r: 20 },
      { t: "tag", at: [270, 168], text: "slow", win: [0.28, 0.88], tone: "cold" },
    ],
  },
  2: {
    alt: "Kelvin lays a floating ice trail behind him as he moves, and an ally rides the same trail after him.",
    els: [
      { t: "beam", from: [60, 120], to: [95, 120], win: [0.12, 0.88], tone: "cold", width: 12 },
      { t: "beam", from: [95, 120], to: [130, 120], win: [0.19, 0.88], tone: "cold", width: 12 },
      { t: "beam", from: [130, 120], to: [158, 92], win: [0.26, 0.88], tone: "cold", width: 12 },
      { t: "beam", from: [158, 92], to: [185, 65], win: [0.33, 0.88], tone: "cold", width: 12 },
      { t: "beam", from: [185, 65], to: [220, 65], win: [0.4, 0.88], tone: "cold", width: 12 },
      { t: "beam", from: [220, 65], to: [255, 65], win: [0.46, 0.88], tone: "cold", width: 12 },
      { t: "beam", from: [255, 65], to: [290, 65], win: [0.52, 0.88], tone: "cold", width: 12 },
      { t: "unit", who: "you", at: [60, 120], label: "You", move: { path: "M60 120 L130 120 L185 65 L290 65", win: [0.1, 0.55] } },
      { t: "unit", who: "ally", at: [25, 150], label: "Ally", move: { path: "M25 150 L60 120 L130 120 L185 65 L250 65", win: [0.3, 0.8] } },
      { t: "tag", at: [220, 38], text: "+speed", win: [0.45, 0.88], tone: "vitality" },
    ],
  },
  3: {
    alt: "Kelvin holds a freezing beam on an enemy; the longer it stays on, the more damage it does and the more it slows them.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You" },
      { t: "unit", who: "enemy", at: [240, 110] },
      { t: "beam", from: [72, 110], to: [229, 110], win: [0.1, 0.85], tone: "cold", width: 2 },
      { t: "beam", from: [72, 110], to: [229, 110], win: [0.3, 0.85], tone: "cold", width: 5 },
      { t: "beam", from: [72, 110], to: [229, 110], win: [0.5, 0.85], tone: "cold", width: 9 },
      { t: "pulse", at: [240, 110], time: 0.2, tone: "spirit", r: 18 },
      { t: "pulse", at: [240, 110], time: 0.4, tone: "spirit", r: 26 },
      { t: "pulse", at: [240, 110], time: 0.6, tone: "spirit", r: 34 },
      { t: "tag", at: [240, 78], text: "slow", win: [0.3, 0.88], tone: "cold" },
      { t: "tag", at: [150, 88], text: "ramps up", win: [0.45, 0.88], tone: "spirit" },
    ],
  },
  4: {
    alt: "Kelvin raises an ice dome that blocks enemy bullets while allies inside regenerate health.",
    els: [
      { t: "zone", shape: "circle", at: [150, 105], r: 62, win: [0.1, 0.88], tone: "cold", grow: true, fill: 0.2 },
      { t: "pulse", at: [150, 105], time: 0.1, tone: "cold", r: 64 },
      { t: "unit", who: "you", at: [125, 100], label: "You" },
      { t: "unit", who: "ally", at: [165, 125], label: "Ally" },
      { t: "bar", at: [165, 97], from: 0.3, to: 0.8, time: 0.45, tone: "vitality" },
      { t: "tag", at: [165, 86], text: "+regen", win: [0.45, 0.88], tone: "vitality" },
      { t: "unit", who: "enemy", at: [285, 105] },
      { t: "shot", path: "M273 105 L214 105", win: [0.28, 0.36], tone: "weapon", count: 3, gap: 0.08 },
      { t: "pulse", at: [214, 105], time: 0.36, tone: "cold", r: 12 },
      { t: "pulse", at: [214, 105], time: 0.52, tone: "cold", r: 12 },
      { t: "tag", at: [255, 140], text: "blocked", win: [0.38, 0.88] },
    ],
  },
};

export default kelvin;
