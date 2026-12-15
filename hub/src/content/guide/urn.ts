import type { GuideChapter } from "../types";

export const urn: GuideChapter = {
  id: "urn",
  title: "The Soul Urn",
  question: "What is the Urn, when does it show up, and who should carry it?",
  tldr: [
    "From 10:00, every 5 minutes, an Urn lands on a side-lane bridge. Deliver it to the other side lane.",
    "Delivery pays your team souls and gives the carrier 4 permanent buffs.",
    "Send a tanky, mobile carrier with escorts. Enemy melee or stuns knock it loose.",
  ],
  heroes: [
    { slug: "warden", note: "Willpower: barrier and move speed for the run." },
    { slug: "abrams", note: "Infernal Resilience keeps him alive on the way." },
    { slug: "yamato", note: "Shadow Transformation makes her stun-immune, so stuns can't drop the Urn." },
    { slug: "kelvin", note: "Ice Path speeds up carrier and escorts." },
    { slug: "rat-king", note: "Rule, Ratannia! gives allies speed, slow immunity and less damage taken." },
    { slug: "seven", note: "Static Charge stuns an enemy carrier, dropping the Urn." },
  ],
  sections: [
    {
      id: "spawn",
      title: "Where and when",
      blocks: [
        {
          kind: "visual",
          visual: "map-urn",
          caption: "Urn sites on the York and Greenwich bridges. Every carry crosses the map.",
        },
        {
          kind: "pic",
          pic: "urn",
          caption: "The Soul Urn you carry across the map.",
        },
        {
          kind: "facts",
          facts: [
            { label: "First Urn", value: "10:00, on the York (yellow) bridge" },
            { label: "Then", value: "Every 5 minutes, alternating Greenwich and York" },
            { label: "Drop-off", value: "On the opposite side lane" },
            { label: "Descent", value: "12.5 s before anyone can grab it" },
            { label: "Ignored for 3 min", value: "It walks to the drop-off on its own" },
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
            "250 + 70/min souls, fixed at spawn (about 950 at 10:00).",
            "Paid as orbs. Allies who shoot one split it 50/50 with the carrier; enemies can [deny them](souls#orbs).",
            "The carrier gets 4 random permanent buffs.",
            "The [trailing team](souls#comeback) gets extra.",
          ],
        },
        {
          kind: "pic",
          pic: "urn-site",
          caption: "An Urn site, with the soul count above it.",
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
            { label: "Your abilities that drop it", cells: ["Mirage's Traveler, Rem's Tag Along, Sinclair's Spectral Assistant swap, Viscous's Goo Ball"] },
          ],
        },
        {
          kind: "text",
          body: "**After 45 s undelivered it starts losing value**, reaching nothing 45 s later. It talks every 6 s, so enemies can hear it.",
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
            who: "Tanky, mobile, hard to stun, and able to use 4 extra stats.",
            when: "As soon as it lands, if you're there first.",
            why: "The carrier keeps the buffs and half of each orb.",
            skip: "If your escape is a teleport or swap: those [drop it](urn#carrying).",
          },
        },
        {
          kind: "wwW",
          title: "Escorting",
          card: {
            who: "2 or 3 teammates with slows, stuns, shields or speed.",
            when: "The whole run, slightly ahead of the carrier.",
            why: "Keep enemies out of melee range.",
            skip: "If a wave would crash into your Guardian with nobody behind.",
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
            "Your partner can hold the lane, or it's safe for a minute.",
            "You're behind: it pays you extra.",
          ],
        },
        {
          kind: "points",
          title: "Skip when",
          points: [
            "They outnumber you there.",
            "Going costs you a Walker or Guardian to an undefended push.",
          ],
        },
      ],
    },
    {
      id: "steal",
      title: "Stealing it",
      blocks: [
        {
          kind: "steps",
          title: "No steal button: knock it loose, then take it",
          steps: [
            { name: "Cut the path", detail: "Wait between carrier and drop-off. No ziplines or teleports means a predictable route." },
            { name: "Knock it loose", detail: "Stun or melee the carrier." },
            { name: "Grab and run", detail: "Melee the Urn and head for your own drop-off." },
            { name: "Deny", detail: "If they deliver anyway, shoot the orbs." },
          ],
        },
      ],
    },
  ],
  mistakes: [
    {
      mistake: "Taking the long way round, or stopping to fight.",
      why: "It starts losing value after 45 s.",
      instead: "Plan the shortest walk before you grab it. Let the escorts fight.",
    },
    {
      mistake: "Trying to zipline or teleport with the Urn.",
      why: "You can't, and you waste seconds.",
      instead: "Walk. Use jump pads, dashes and a [Movement bridge buff](farming#bridge-buffs).",
    },
  ],
};
