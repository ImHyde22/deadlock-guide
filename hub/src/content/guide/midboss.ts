import type { GuideChapter } from "../types";

export const midboss: GuideChapter = {
  id: "midboss",
  title: "Mid-Boss and Rejuvenator",
  question: "When should we kill the Mid-Boss, and what do we do after?",
  tldr: [
    "Take the Mid-Boss as a team after a won fight. Everyone gets souls and buffs.",
    "Its crystals give Rejuvenator credits: dead teammates revive on the spot.",
    "Credits last 3 minutes. Push with them.",
  ],
  sections: [
    {
      id: "where",
      title: "Where and when",
      blocks: [
        {
          kind: "visual",
          visual: "map-midboss",
          caption: "The pit under Times Square on Broadway. Watch the entrances.",
        },
        {
          kind: "pic",
          pic: "midboss",
          caption: "The Mid-Boss. **Only heroes inside the pit can hurt it.**",
        },
        {
          kind: "facts",
          facts: [
            { label: "Up", value: "From 0:00" },
            { label: "Respawn", value: "7 min after the first kill, 6 after the second, 5 after that" },
            { label: "Health", value: "12,500 + 250/min, plus a regenerating shield" },
            { label: "Attack", value: "A laser on the closest hero in the pit" },
          ],
        },
      ],
    },
    {
      id: "taking",
      title: "Taking it safely",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "Push first", detail: "Push all three lanes about 30 s before. Your waves pressure their towers; theirs can't hit yours." },
            { name: "Check the map", detail: "Start after a kill, or with most enemies seen far away." },
            { name: "Commit together", detail: "All in at once. Its shield regenerates." },
            { name: "Tank the laser", detail: "Your tankiest hero stands closest." },
            { name: "Assign crystals", detail: "Decide who takes each crystal before it dies." },
          ],
        },
        {
          kind: "text",
          body: "At about 30% health it roars, heard map-wide. Earlier if you're far ahead, later if far behind; your HUD shows when.",
        },
      ],
    },
    {
      id: "rewards",
      title: "Rewards",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Souls", value: "1,500 + 25/min, split evenly" },
            { label: "Buffs", value: "2 permanent buffs per player" },
            { label: "Crystals", value: "3 Rejuvenator crystals" },
          ],
        },
      ],
    },
    {
      id: "crystals",
      title: "The crystals",
      blocks: [
        {
          kind: "points",
          points: [
            "They float down for 6.5 s and can't be claimed while falling.",
            "Heavy melee a landed one to claim it. Either team can.",
            "Claiming fully heals you, removes most debuffs and pays your team souls.",
            "Each gives your team one Rejuvenator credit.",
          ],
        },
        {
          kind: "pic",
          pic: "rejuvenator",
          caption: "A Rejuvenator crystal. Be first to heavy melee it.",
        },
        {
          kind: "facts",
          title: "Rejuvenator credits",
          facts: [
            { label: "Effect", value: "A dead teammate revives where they fell, at full health, after 3 s" },
            { label: "Limit", value: "One revive per player per Mid-Boss" },
            { label: "Lasts", value: "3 minutes" },
          ],
        },
      ],
    },
    {
      id: "revive-window",
      title: "Using the 3-minute window",
      blocks: [
        {
          kind: "points",
          title: "Unused credits are wasted. Leave the pit and push.",
          points: [
            "Take the nearest [Walker](objectives#walker) or [Base Guardians](objectives#base-guardians).",
            "Force fights: a death costs 3 s, not a full respawn.",
            "Stay grouped, so a revive mid-fight counts.",
          ],
        },
      ],
    },
    {
      id: "decide",
      title: "When to do it",
      blocks: [
        {
          kind: "wwW",
          title: "Starting the Mid-Boss",
          card: {
            who: "The whole team, together.",
            when: "After a won fight or a pick, waves pushed, usually mid game on.",
            why: "Team-wide souls and buffs, then 3 minutes where fights favour you.",
            skip: "With the enemy alive and nearby: they'll jump in on the roar. Or if it costs a Walker, whose [flex slot](items#slots) is permanent.",
          },
        },
        {
          kind: "wwW",
          title: "Stealing it",
          card: {
            who: "Your team when the enemy starts it. Fast heroes reach the crystals first.",
            when: "On the roar, or when the enemy team vanishes from the map. Arrive as it dies.",
            why: "No last hit needed: claiming crystals gives you the credits.",
            skip: "If all six of them are there and you'd arrive one by one.",
          },
        },
      ],
    },
  ],
};
