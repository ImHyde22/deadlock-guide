import type { GuideChapter } from "../types";

export const urn: GuideChapter = {
  id: "urn",
  title: "The Soul Urn",
  question: "What is the Urn, when does it show up, and who should carry it?",
  tldr: [
    "From 10:00, every 5 minutes, an Urn drops on a side-lane bridge. Carry it to the drop-off on the opposite side lane.",
    "Delivering pays souls to your team and 4 permanent buffs to the carrier.",
    "Send a tough, mobile carrier with escorts. Any enemy melee or stun knocks it loose.",
  ],
  heroes: [
    { slug: "warden", note: "Willpower gives a barrier and move speed, ideal for a run." },
    { slug: "abrams", note: "Infernal Resilience makes him hard to bring down on the way." },
    { slug: "yamato", note: "Shadow Transformation makes her immune to stuns for its duration, so stuns can't knock the Urn loose." },
    { slug: "kelvin", note: "Ice Path speeds up the carrier and escorts. Strong escort." },
    { slug: "rat-king", note: "Rule, Ratannia! gives nearby allies speed, slow immunity and less damage taken. Strong escort." },
    { slug: "seven", note: "Static Charge stuns, which knocks the Urn out of an enemy carrier's hands." },
  ],
  sections: [
    {
      id: "spawn",
      title: "Where and when",
      blocks: [
        {
          kind: "visual",
          visual: "map-urn",
          caption: "The Urn sites on the York and Greenwich bridges. It spawns on one side and is delivered to the other, so the carry crosses the whole map.",
        },
        {
          kind: "facts",
          facts: [
            { label: "First Urn", value: "10:00, on the York (yellow) bridge" },
            { label: "Then", value: "Every 5 minutes, alternating Greenwich and York" },
            { label: "Drop-off", value: "On the opposite side lane" },
            { label: "Descent", value: "12.5 s before anyone can grab it" },
            { label: "Ignored for 3 min", value: "It starts walking to the drop-off on its own" },
          ],
        },
      ],
    },
    {
      id: "reward",
      title: "The reward",
      blocks: [
        {
          kind: "points",
          points: [
            "250 + 70/min souls, set when the Urn spawns (about 950 at 10:00).",
            "Paid as orbs. Allies who shoot one split it 50/50 with the carrier, and enemies can deny them.",
            "The carrier also gets 4 random permanent buffs.",
            "The trailing team gets extra on top.",
          ],
        },
      ],
    },
    {
      id: "carrying",
      title: "Carrying rules",
      blocks: [
        {
          kind: "compare",
          columns: ["Details"],
          rows: [
            { label: "Grab it", cells: ["Light or heavy melee"] },
            { label: "While carrying", cells: ["+2 m/s move speed, +1 stamina, longer dashes, faster stamina regen, immune to slows"] },
            { label: "Can't use", cells: ["Ziplines, teleporters, tunnel vents, parry"] },
            { label: "Dropped by", cells: ["Any enemy melee hit or melee ability, any stun, troopers and other NPC attacks, Doorman's Doorway"] },
            { label: "Your own abilities that drop it", cells: ["Mirage's Traveler, Rem's Tag Along, Sinclair's Spectral Assistant swap, Viscous's Goo Ball"] },
          ],
        },
        {
          kind: "text",
          body: "**After 45 s undelivered, its value starts shrinking**, down to nothing over the next 45 s. It also talks every 6 s, so enemies can hear where it is.",
        },
      ],
    },
    {
      id: "who",
      title: "Who carries, who escorts",
      blocks: [
        {
          kind: "wwW",
          title: "Carrying the Urn",
          card: {
            who: "A tanky, mobile hero who's hard to stun and who will use 4 extra permanent stats.",
            when: "As soon as it lands, if your team is there first.",
            why: "The carrier keeps the buffs and half of each orb your team shoots.",
            skip: "If your kit has a teleport or swap ability you'd normally use to escape: it drops the Urn.",
          },
        },
        {
          kind: "wwW",
          title: "Escorting",
          card: {
            who: "Two or three teammates, ideally with slows, stuns, shields or speed buffs.",
            when: "The whole run, walking slightly ahead of the carrier.",
            why: "Enemies need to melee or stun the carrier. Your job is to stop them reaching melee range.",
            skip: "If the escort leaves a lane wave crashing into your Guardian with nobody behind.",
          },
        },
      ],
    },
    {
      id: "when",
      title: "When to go, when to skip",
      blocks: [
        {
          kind: "points",
          title: "Go when",
          points: [
            "Your wave is pushed out about 30 s before the spawn.",
            "Your lane partner can hold the lane alone, or the lane is safe for a minute.",
            "You're behind. The comeback bonus makes it worth more to you.",
          ],
        },
        {
          kind: "points",
          title: "Skip when",
          points: [
            "The enemy has more players there and you'd be fighting 3v5.",
            "Going means your Walker or Guardian falls to an undefended push.",
          ],
        },
      ],
    },
    {
      id: "steal",
      title: "Stealing it",
      blocks: [
        {
          kind: "text",
          body: "There's no steal button. You knock it loose and pick it up yourself.",
        },
        {
          kind: "steps",
          steps: [
            { name: "Cut the path", detail: "Wait between the carrier and the drop-off. It can't zipline or teleport, so its route is predictable." },
            { name: "Knock it loose", detail: "Stun or melee the carrier. Any stun works." },
            { name: "Grab and run", detail: "Melee the Urn to pick it up and head for your own drop-off." },
            { name: "Deny", detail: "If they deliver anyway, shoot the orbs to deny their share." },
          ],
        },
      ],
    },
  ],
  mistakes: [
    {
      mistake: "Running the Urn the long way round, or stalling to fight.",
      why: "After 45 s it starts losing value, and it's gone 45 s later.",
      instead: "Plan the shortest walking route before you grab it. Let the escorts do the fighting.",
    },
    {
      mistake: "Trying to zipline or teleport with the Urn.",
      why: "You can't, and you waste seconds standing at the zipline.",
      instead: "Walk. Use jump pads, dashes and a Movement bridge buff instead.",
    },
  ],
};
