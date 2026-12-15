import type { HeroDiagrams } from "./types";

const baba: HeroDiagrams = {
  1: {
    alt: "Baba sweeps a thread across two enemies; it bursts for spirit damage and steals their spirit for her.",
    els: [
      { t: "unit", who: "you", at: [50, 150], label: "You" },
      { t: "shot", path: "M50 150 Q150 40 270 110", win: [0.1, 0.36], tone: "spirit", shape: "dot", trail: true },
      { t: "unit", who: "enemy", at: [133, 91] },
      { t: "unit", who: "enemy", at: [223, 89] },
      { t: "pulse", at: [133, 91], time: 0.38, tone: "spirit", r: 28 },
      { t: "pulse", at: [223, 89], time: 0.38, tone: "spirit", r: 28 },
      { t: "tag", at: [178, 55], text: "-spirit", win: [0.4, 0.88], tone: "spirit" },
      { t: "shot", path: "M133 91 L50 150", win: [0.42, 0.56], tone: "spirit", shape: "orb" },
      { t: "shot", path: "M223 89 L50 150", win: [0.44, 0.6], tone: "spirit", shape: "orb" },
      { t: "tag", at: [50, 120], text: "+spirit", win: [0.58, 0.88], tone: "spirit" },
    ],
  },
  2: {
    alt: "Baba extends her bench legs for bonus move speed, runs in and kicks an enemy away with light melee.",
    els: [
      { t: "unit", who: "you", at: [60, 110], label: "You", move: { path: "M60 110 L152 110", win: [0.12, 0.36] } },
      { t: "zone", shape: "circle", at: [60, 110], r: 18, win: [0.03, 0.14], tone: "vitality", grow: true, fill: 0.2 },
      { t: "tag", at: [100, 78], text: "+speed", win: [0.06, 0.5], tone: "vitality" },
      { t: "unit", who: "enemy", at: [175, 110], move: { path: "M175 110 L265 110", win: [0.4, 0.55] } },
      { t: "pulse", at: [170, 110], time: 0.4, tone: "spirit", r: 28 },
      { t: "tag", at: [225, 80], text: "kick", win: [0.42, 0.88], tone: "spirit" },
    ],
  },
  3: {
    alt: "Baba's pot cycles between barrier, silence and burn; she throws it on the burn and the area burns enemies and lowers their spirit resist.",
    els: [
      { t: "unit", who: "you", at: [60, 130], label: "You" },
      { t: "tag", at: [60, 100], text: "barrier", win: [0.02, 0.13], tone: "vitality" },
      { t: "tag", at: [60, 100], text: "silence", win: [0.13, 0.24] },
      { t: "tag", at: [60, 100], text: "burn", win: [0.24, 0.4], tone: "fire" },
      { t: "shot", path: "M70 122 Q150 30 230 100", win: [0.36, 0.5], tone: "fire", shape: "orb", trail: true },
      { t: "zone", shape: "circle", at: [230, 100], r: 40, win: [0.5, 0.88], tone: "fire", fill: 0.25 },
      { t: "pulse", at: [230, 100], time: 0.5, tone: "fire", r: 46 },
      { t: "unit", who: "enemy", at: [215, 92] },
      { t: "unit", who: "enemy", at: [250, 115] },
      { t: "tag", at: [230, 48], text: "-spirit resist", win: [0.52, 0.88], tone: "fire" },
      { t: "text", at: [230, 172], text: "6m radius" },
    ],
  },
  4: {
    alt: "Baba covers enemies in front of her with bread that stacks a slow, then pigeons bombard them and hex them into pigeons.",
    els: [
      { t: "unit", who: "you", at: [50, 100], label: "You" },
      { t: "zone", shape: "poly", points: "62,100 265,45 265,155", win: [0.08, 0.6], tone: "brass", fill: 0.12 },
      { t: "unit", who: "enemy", at: [205, 78], dim: [{ win: [0.68, 0.9], to: 0.3 }] },
      { t: "unit", who: "enemy", at: [225, 125], dim: [{ win: [0.68, 0.9], to: 0.3 }] },
      { t: "shot", path: "M62 100 L205 78", win: [0.1, 0.2], tone: "brass", shape: "square", count: 4, gap: 0.1 },
      { t: "shot", path: "M62 100 L225 125", win: [0.12, 0.22], tone: "brass", shape: "square", count: 4, gap: 0.1 },
      { t: "tag", at: [215, 32], text: "slow stacks", win: [0.2, 0.6], tone: "cold" },
      { t: "shot", path: "M150 15 L205 78", win: [0.6, 0.68], tone: "spirit", shape: "bolt", count: 3, gap: 0.03 },
      { t: "shot", path: "M290 20 L225 125", win: [0.6, 0.68], tone: "spirit", shape: "bolt", count: 3, gap: 0.03 },
      { t: "pulse", at: [205, 78], time: 0.7, tone: "spirit", r: 26 },
      { t: "pulse", at: [225, 125], time: 0.7, tone: "spirit", r: 26 },
      { t: "tag", at: [215, 32], text: "pigeon hex", win: [0.7, 0.9], tone: "spirit" },
      { t: "text", at: [160, 185], text: "6.5s channel" },
    ],
  },
};

export default baba;
