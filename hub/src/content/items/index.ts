import type { ItemNote, ItemPurpose } from "../types";
import { weaponNotes } from "./weapon";
import { vitalityNotes } from "./vitality";
import { spiritNotes } from "./spirit";

export const itemNotes: Record<string, ItemNote> = { ...weaponNotes, ...vitalityNotes, ...spiritNotes };

/** Purposes in the order a player thinks about them, with the plain question each answers. */
export const PURPOSES: { id: ItemPurpose; name: string; question: string }[] = [
  { id: "gun-damage", name: "Gun damage", question: "I want my bullets to hurt more" },
  { id: "spirit-damage", name: "Ability damage", question: "I want my abilities to hit harder" },
  { id: "cooldowns", name: "Cooldowns", question: "I want my abilities back sooner" },
  { id: "survival", name: "Survive", question: "I keep dying in fights" },
  { id: "sustain", name: "Sustain", question: "I want to heal between fights" },
  { id: "mobility", name: "Mobility", question: "I want to move, chase or escape faster" },
  { id: "anti-heal", name: "Anti-heal", question: "The enemy heals too much" },
  { id: "crowd-control", name: "Crowd control", question: "I want to stop enemies from moving or acting" },
  { id: "counter", name: "Counters", question: "One enemy is a problem" },
  { id: "support", name: "Team support", question: "I want to keep my team alive" },
  { id: "farming", name: "Farming", question: "I want souls faster" },
  { id: "utility", name: "Utility", question: "Everything else" },
];
