import type { HeroDiagrams } from "./types";

const vyper: HeroDiagrams = {
  1: {
    alt: "Vyper throws two daggers at the same enemy; the second one stacks, dealing more spirit damage and a stronger slow.",
    els: [
      { t: "unit", who: "you", at: [50, 105], label: "You" },
      { t: "unit", who: "enemy", at: [250, 105] },
      { t: "bar", at: [250, 77], from: 1, to: 0.4, time: 0.6, tone: "vitality" },
      { t: "shot", path: "M62 105 L238 105", win: [0.1, 0.25], tone: "spirit", shape: "blade" },
      { t: "pulse", at: [250, 105], time: 0.25, tone: "spirit", r: 20 },
      { t: "zone", shape: "circle", at: [250, 105], r: 17, win: [0.25, 0.5], tone: "cold" },
      { t: "tag", at: [250, 62], text: "slow", win: [0.27, 0.48], tone: "cold" },
      { t: "shot", path: "M62 105 L238 105", win: [0.45, 0.6], tone: "spirit", shape: "blade" },
      { t: "pulse", at: [250, 105], time: 0.6, tone: "spirit", r: 36 },
      { t: "zone", shape: "circle", at: [250, 105], r: 28, win: [0.6, 0.88], tone: "cold", fill: 0.35 },
      { t: "tag", at: [250, 62], text: "x2 stack", win: [0.62, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Vyper injects a nearby enemy with venom that bursts after a delay, dealing more damage the lower their health is.",
    els: [
      { t: "unit", who: "you", at: [110, 110], label: "You" },
      { t: "unit", who: "enemy", at: [200, 110] },
      { t: "bar", at: [200, 82], from: 0.5, to: 0.08, time: 0.55, tone: "vitality" },
      { t: "shot", path: "M122 110 L188 110", win: [0.08, 0.16], tone: "spirit", shape: "blade" },
      { t: "zone", shape: "circle", at: [200, 110], r: 20, win: [0.16, 0.55], tone: "spirit", dashed: true, fill: 0.12 },
      { t: "tag", at: [200, 68], text: "venom", win: [0.18, 0.52], tone: "spirit" },
      { t: "pulse", at: [200, 110], time: 0.55, tone: "spirit", r: 40 },
      { t: "tag", at: [200, 68], text: "big hit", win: [0.57, 0.88], tone: "spirit" },
      { t: "text", at: [160, 180], text: "Lower health = more dmg" },
    ],
  },
  3: {
    alt: "Passive: Vyper slides much farther than normal and can turn while sliding.",
    els: [
      { t: "path", d: "M40 130 Q170 140 260 70" },
      { t: "unit", who: "clone", at: [115, 134], label: "Normal", show: [0.3, 0.85] },
      { t: "unit", who: "you", at: [40, 130], label: "You", move: { path: "M40 130 Q170 140 260 70", win: [0.1, 0.55] } },
      { t: "tag", at: [260, 40], text: "longer slide", win: [0.55, 0.88], tone: "vitality" },
      { t: "text", at: [160, 185], text: "Passive" },
    ],
  },
  4: {
    alt: "Vyper's bola explodes over a large area, slowing every enemy, and petrifies the one it hits directly so they cannot act or take damage.",
    els: [
      { t: "unit", who: "you", at: [45, 110], label: "You" },
      { t: "shot", path: "M57 106 Q130 50 210 92", win: [0.08, 0.3], tone: "spirit", shape: "orb", trail: true },
      { t: "pulse", at: [215, 95], time: 0.3, tone: "spirit", r: 60 },
      { t: "zone", shape: "circle", at: [215, 95], r: 55, win: [0.3, 0.86], tone: "cold", grow: true, fill: 0.15 },
      { t: "zone", shape: "circle", at: [215, 95], r: 15, win: [0.3, 0.86], tone: "paper", fill: 0.5 },
      { t: "unit", who: "enemy", at: [215, 95], dim: [{ win: [0.3, 0.86], to: 0.45 }] },
      { t: "tag", at: [215, 72], text: "petrify", win: [0.32, 0.86] },
      { t: "unit", who: "enemy", at: [245, 130] },
      { t: "tag", at: [255, 160], text: "slow", win: [0.34, 0.86], tone: "cold" },
    ],
  },
};

export default vyper;
