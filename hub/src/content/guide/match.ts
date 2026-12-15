import type { GuideChapter } from "../types";

export const match: GuideChapter = {
  id: "match",
  title: "The match at a glance",
  question: "What happens in a match, and how do I win?",
  tldr: [
    "Two teams of six. Destroy the enemy Patron at the back of their base to win.",
    "Laning runs to 10:00, the mid game to 25:00, then the late game.",
    "Respawns grow all match, so a late death costs far more than an early one.",
  ],
  sections: [
    {
      id: "win",
      title: "How you win",
      blocks: [
        {
          kind: "text",
          body: "The **Patron** is invulnerable until you break the [chain of objectives](objectives#chain) in front of it, down at least one lane. Kills, souls and items only matter because they get you there.",
        },
      ],
    },
    {
      id: "timeline",
      title: "The timeline",
      blocks: [
        {
          kind: "visual",
          visual: "match-timeline",
          caption: "Each marker is something new on the map; the shaded bands are the three phases.",
        },
        {
          kind: "facts",
          title: "When things appear",
          facts: [
            { label: "0:00", value: "The [Mid-Boss](midboss#where) is already alive" },
            { label: "0:16", value: "First trooper wave reaches lane" },
            { label: "2:00", value: "Small [Haunt camps](farming#camps)" },
            { label: "2:30", value: "[Healing snacks](map#snacks)" },
            { label: "3:00", value: "[Crates](farming#crates) and Buff Containers" },
            { label: "5:00", value: "Bridge buffs, Medium camps, melee troopers join waves" },
            { label: "6:00", value: "Zipline Boost unlocks" },
            { label: "8:00", value: "Large camps and [Sinner's Sacrifices](sinners#what)" },
            { label: "10:00", value: "First [Soul Urn](urn#spawn)" },
            { label: "~11:00", value: "First [Unstable Rift](rift#known)" },
            { label: "12:00", value: "Lane Guardians become easy to kill" },
            { label: "18:00", value: "Walkers become easy to kill" },
          ],
        },
      ],
    },
    {
      id: "phases",
      title: "The three phases",
      blocks: [
        {
          kind: "compare",
          columns: ["Your main job", "What changes"],
          rows: [
            {
              label: "Laning (0–10 min)",
              cells: ["Farm your lane with your partner and stay alive.", "Respawns are short (about 8 s at 5 min)."],
            },
            {
              label: "Mid game (10–25 min)",
              cells: ["Rotate for the Urn, Rift and Mid-Boss. Take Guardians and Walkers.", "Lanes break up. Respawns about 38 s at 20 min."],
            },
            {
              label: "Late game (25 min +)",
              cells: ["Group, take the Mid-Boss, then push the base.", "Respawns about 70 s at 30 min (cap 90 s). One lost fight can end the match."],
            },
          ],
        },
        {
          kind: "facts",
          title: "Waves and respawns",
          facts: [
            { label: "Waves", value: "Every 30 s, every 25 s from 20:00, every 20 s from 35:00 (with tougher troopers)" },
            { label: "Bad death", value: "Dying only to troopers, Haunts or towers adds 10 s to your respawn" },
          ],
        },
      ],
    },
  ],
};
