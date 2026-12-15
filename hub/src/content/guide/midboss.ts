import type { GuideChapter } from "../types";

export const midboss: GuideChapter = {
  id: "midboss",
  title: "Mid-Boss and Rejuvenator",
  question: "When should we kill the Mid-Boss, and what do we do after?",
  tldr: [
    "The Mid-Boss is in the pit under Times Square. Killing it pays the whole team souls and permanent buffs.",
    "It drops 3 crystals. Heavy melee one and your team gets a Rejuvenator credit: a dead teammate revives on the spot.",
    "Credits last 3 minutes. Use them straight away to push.",
  ],
  sections: [
    {
      id: "where",
      title: "Where and when",
      blocks: [
        {
          kind: "visual",
          visual: "map-midboss",
          caption: "The pit is under Times Square on Broadway. Look at the entrances: that's where the enemy will come from.",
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
        {
          kind: "text",
          body: "**Only heroes inside the pit can damage it.** You can't poke it from above.",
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
            { name: "Push first", detail: "Push all three lanes about 30 s before. Your waves pressure their towers and theirs can't hit yours." },
            { name: "Check the map", detail: "Start after you've killed someone or can see most of the enemy team far away." },
            { name: "Commit together", detail: "Everyone in the pit at once. Its shield regenerates, so a slow start wastes damage." },
            { name: "Tank the laser", detail: "Let your tankiest hero stand closest. The laser targets whoever is nearest." },
            { name: "Assign crystals", detail: "Before it dies, decide who goes to each crystal landing spot." },
          ],
        },
        {
          kind: "text",
          body: "At about 30% health it roars. Everyone on the map hears it. If your team is far ahead it roars earlier, if far behind later; your HUD shows the threshold.",
        },
      ],
    },
    {
      id: "rewards",
      title: "Rewards",
      blocks: [
        {
          kind: "points",
          points: [
            "1,500 + 25/min souls, split evenly across the team.",
            "2 permanent buffs for every player on the team.",
            "3 Rejuvenator crystals.",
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
            "Heavy melee a landed crystal to claim it.",
            "Claiming fully heals you, removes most debuffs and pays your team a soul bounty.",
            "Each crystal gives your team one Rejuvenator credit.",
            "Either team can claim them.",
          ],
        },
        {
          kind: "facts",
          title: "Rejuvenator credits",
          facts: [
            { label: "Effect", value: "A teammate who dies revives where they fell, at full health, after 3 s" },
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
          kind: "text",
          body: "Credits that run out unused are wasted. Walk out of the pit and push.",
        },
        {
          kind: "points",
          points: [
            "Take the nearest Walker or Base Guardians while you can't really lose a fight.",
            "Force fights. A death costs you 3 s, not a long respawn.",
            "Group up. A revive mid-fight only helps if the team is there.",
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
            when: "After a won fight or a pick, with waves pushed, usually mid game onward.",
            why: "Team-wide souls and buffs, then 3 minutes where fights favour you.",
            skip: "When the enemy is alive and nearby. They'll wait for the roar and jump into the pit. Also skip it if it means giving up a Walker: a Walker's flex slot is permanent.",
          },
        },
        {
          kind: "wwW",
          title: "Stealing it",
          card: {
            who: "Your team, when the enemy has started it. Fast heroes reach the crystals first.",
            when: "When you hear the roar or see the enemy team missing from the map. Arrive as it dies.",
            why: "You don't need the last hit. Claiming crystals gives your team the credits.",
            skip: "If they have all six there and you'd arrive one by one.",
          },
        },
      ],
    },
  ],
};
