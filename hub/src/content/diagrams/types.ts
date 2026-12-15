/*
  Ability diagram specs. Drawn by src/components/diagrams/engine.tsx.

  Canvas: 320 wide, 200 tall, top-down view. Keep everything inside x 10..310, y 10..190.
  Time: one 4 second loop. A window [a, b] is a fraction of that loop (0..1).
  A good loop: wind-up 0..0.1, the ability happens 0.1..0.6, result shown until ~0.9, quiet reset.
*/

export type Pt = [number, number];
/** Start and end as fractions of the 4 second loop, 0..1, start < end. */
export type Win = [number, number];

/** Colours. Damage type first: spirit (purple), weapon (orange), vitality (green: heals, buffs).
 *  you/ally/enemy for team colour, cold/fire/dark for flavour (slows, burns, blinds). */
export type Tone =
  | "you"
  | "ally"
  | "enemy"
  | "neutral"
  | "spirit"
  | "weapon"
  | "vitality"
  | "soul"
  | "paper"
  | "brass"
  | "cold"
  | "fire"
  | "dark";

export type UnitKind =
  | "you" // the hero using the ability (filled hero colour)
  | "ally"
  | "enemy"
  | "trooper" // neutral grey diamond
  | "ally-trooper"
  | "enemy-trooper"
  | "camp" // neutral jungle monster
  | "box" // breakable crate
  | "turret" // something the hero places (turret, totem, trap)
  | "clone"; // dashed outline: illusion, decoy, image

export type DEl =
  /** A hero or object. `move.path` must start at `at`; it returns to `at` at the loop end unless `stay`. */
  | {
      t: "unit";
      who: UnitKind;
      at: Pt;
      label?: string;
      r?: number;
      move?: { path: string; win: Win };
      stay?: boolean;
      /** Dimmed during these windows (asleep, stunned, dead). `to` is the opacity, default 0.35. */
      dim?: { win: Win; to?: number }[];
      /** Nearly invisible during these windows (stealth, underground). */
      hide?: Win[];
      /** Only visible during this window (summoned things, clones). */
      show?: Win;
    }
  /** Projectile(s) travelling along `path` during `win`. `count` > 1 fires a burst, each `gap` later. */
  | {
      t: "shot";
      path: string;
      win: Win;
      tone?: Tone;
      shape?: "dot" | "bolt" | "orb" | "blade" | "square" | "pillow";
      count?: number;
      gap?: number;
      /** Draw the flight path as a faint dashed line. */
      trail?: boolean;
    }
  /** An area on the ground, visible during `win`. `grow` expands a circle from its centre. */
  | { t: "zone"; shape: "circle"; at: Pt; r: number; win: Win; tone: Tone; grow?: boolean; dashed?: boolean; fill?: number }
  | { t: "zone"; shape: "poly"; points: string; win: Win; tone: Tone; dashed?: boolean; fill?: number }
  /** A line between two points (tether, laser, lash), visible during `win`. */
  | { t: "beam"; from: Pt; to: Pt; win: Win; tone: Tone; width?: number; dashed?: boolean }
  /** An expanding ring at `time` (impact, explosion, heal burst). */
  | { t: "pulse"; at: Pt; time: number; tone: Tone; r?: number }
  /** Short floating text: "stun", "-30% armor", "+souls". Keep to 1-3 words. */
  | { t: "tag"; at: Pt; text: string; win: Win; tone?: Tone }
  /** Health bar going from `from` to `to` (0..1) at `time`. */
  | { t: "bar"; at: Pt; from: number; to: number; time: number; tone?: Tone; w?: number }
  /** Static scenery. */
  | { t: "wall"; x: number; y: number; w: number; h: number }
  | { t: "path"; d: string; tone?: Tone; dashed?: boolean }
  | { t: "text"; at: Pt; text: string; tone?: Tone };

export type Diagram = {
  /** What happens, in one plain sentence, for screen readers. */
  alt: string;
  els: DEl[];
};

/** One file per hero: ability slot (1-4) to diagram. */
export type HeroDiagrams = Record<number, Diagram>;
