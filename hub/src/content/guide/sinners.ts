import type { GuideChapter } from "../types";

export const sinners: GuideChapter = {
  id: "sinners",
  title: "Sinner's Sacrifice",
  question: "What are the slot machines, and how do I get the most out of them?",
  tldr: [
    "Slot machines in the districts that pay souls for melee hits, from 8:00.",
    "Always heavy melee: half the health cost, 4x the jackpot buffs.",
    "Land the last hit when every bulb is lit.",
  ],
  heroes: [
    { slug: "rem", note: "Lil Helpers do them for you: always a full jackpot, no damage taken." },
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
            { label: "Sites", value: "6 single, 4 mixed with [Medium camps](farming#camps), and the Bell Tower with three" },
            { label: "First spawn", value: "8:00" },
            { label: "Respawn", value: "5:00 after breaking. Mixed sites also wait for their camp to be cleared." },
            { label: "Pays", value: "310 + 4.65/min [haunted souls](souls#haunted) per machine, plus buffs on a jackpot" },
          ],
        },
        {
          kind: "pic",
          pic: "sinners",
          caption: "Only melee hurts it. Players sharing one machine split the souls.",
        },
        {
          kind: "visual",
          visual: "map-sinners",
          caption: "Pink diamonds are Sinner's Sacrifice sites. Purple marks a Haunt camp on the same spot.",
        },
      ],
    },
    {
      id: "heavy",
      title: "Why heavy melee",
      blocks: [
        {
          kind: "text",
          body: "Each hit costs you 80 + 1% of your max health. The last hit is free.",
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
          body: "Both take about the same time, so [heavy melee](fighting#melee) wins on everything.",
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
            { name: "Jackpot mode", detail: "After 400 damage the bulbs fill left to right." },
            { name: "Time the last hit", detail: "Heavy melee when all are lit. Swing slightly early: it has a wind-up." },
          ],
        },
        {
          kind: "text",
          body: "Miss and you get only the leftover souls, no buffs.",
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
            who: "Anyone with spare health, mostly carries already in the districts.",
            when: "From 8:00, on your route, with your lane pushed.",
            why: "A top soul source, plus permanent buffs.",
            skip: "At low health, or during an Urn, Rift or Mid-Boss fight.",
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
            "Three machines on top of the Bell Tower in [Chinatown](map#districts): the richest single spot.",
            "Ringing the bell is heard across the map.",
            "One central rope is the only quick way in and out. Easy to trap.",
            "Die with all those haunted souls and you drop a [soul bag](souls#haunted).",
          ],
        },
        {
          kind: "tip",
          body: "Go in at full health, knowing where the enemy is. Play safe until the souls are secured.",
        },
      ],
    },
  ],
};
