import type { GuideChapter } from "../types";

export const sinners: GuideChapter = {
  id: "sinners",
  title: "Sinner's Sacrifice",
  question: "What are the slot machines, and how do I get the most out of them?",
  tldr: [
    "Slot machines in the districts that pay souls when you melee them. They open at 8:00.",
    "Always use heavy melee: it costs half the health and a heavy jackpot gives 4 permanent buffs instead of 1.",
    "Hit the final blow when all the bulbs are lit to win the jackpot.",
  ],
  heroes: [
    { slug: "rem", note: "Lil Helpers can do Sinner's Sacrifices for you. They always hit full jackpots and take no damage." },
  ],
  sections: [
    {
      id: "what",
      title: "What and where",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Machines", value: "15, at 11 sites in the districts" },
            { label: "Sites", value: "6 single machines, 4 mixed with Medium camps, and the Bell Tower with three on top" },
            { label: "First spawn", value: "8:00" },
            { label: "Respawn", value: "5:00 after it breaks. Mixed sites wait until the camp is cleared too." },
            { label: "Pays", value: "310 + 4.65/min haunted souls per machine, plus permanent buffs on a jackpot" },
          ],
        },
        {
          kind: "text",
          body: "Only melee damages them. Several players hitting one machine split the souls.",
        },
        {
          kind: "visual",
          visual: "map-sinners",
          caption: "Pink diamonds are Sinner's Sacrifice sites. Some share a spot with a Haunt camp (purple).",
        },
      ],
    },
    {
      id: "heavy",
      title: "Why heavy melee",
      blocks: [
        {
          kind: "text",
          body: "Every hit makes the machine hit you back for 80 + 1% of your max health. The last hit is free.",
        },
        {
          kind: "compare",
          columns: ["Hits to break", "Health you lose", "Jackpot"],
          rows: [
            { label: "Heavy melee", cells: ["4", "About 320 + 4% max health", "4 permanent buffs"] },
            { label: "Light melee", cells: ["8", "About 640 + 8% max health", "1 permanent buff"] },
          ],
        },
        {
          kind: "text",
          body: "Both take about the same time. **Heavy melee is better in every way.**",
        },
      ],
    },
    {
      id: "jackpot",
      title: "Hitting the jackpot",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "Read the speed", detail: "After 300 damage the lights pick a speed: blinking orange-red is fast, steady white is slow." },
            { name: "Jackpot mode", detail: "After 400 damage the bulbs start filling from left to right." },
            { name: "Time the last hit", detail: "Land your heavy melee when every bulb is lit. Start the swing a little early: it has a short wind-up." },
          ],
        },
        {
          kind: "text",
          body: "Miss the timing and you only get the remaining souls, no buffs.",
        },
      ],
    },
    {
      id: "who",
      title: "Who should do it",
      blocks: [
        {
          kind: "wwW",
          card: {
            who: "Anyone with spare health, mostly carries and players already farming the districts.",
            when: "From 8:00, on a route past a site, with your lane pushed.",
            why: "One of the best soul sources in the game, and a heavy jackpot is 4 permanent buffs.",
            skip: "At low health, or when the Urn, Rift or Mid-Boss is being fought over.",
          },
        },
      ],
    },
    {
      id: "bell-tower",
      title: "The Bell Tower risk",
      blocks: [
        {
          kind: "points",
          points: [
            "Three machines on top of the Bell Tower in Chinatown. The richest single spot.",
            "Ringing the bell is heard across the whole map, so the enemy knows you're there.",
            "The only quick way in and out is one central rope. Easy to trap.",
            "You leave with a lot of haunted souls. Die and you drop a soul bag.",
          ],
        },
        {
          kind: "tip",
          body: "Start it at full health and know where the enemy team is. Afterwards, play safe until your souls are secured.",
        },
      ],
    },
  ],
};
