import type { GuideChapter } from "../types";

export const match: GuideChapter = {
  id: "match",
  title: "The match at a glance",
  question: "What happens in a match, and how do I win?",
  tldr: [
    "Two teams of six. You win by destroying the enemy Patron at the back of their base.",
    "To reach it you break a chain of objectives down at least one lane.",
    "The match has three phases: laning (0–10 min), mid game (10–25 min) and late game (25 min +).",
  ],
  sections: [
    {
      id: "win",
      title: "How you win",
      blocks: [
        {
          kind: "text",
          body: "Destroy the enemy **Patron**. It stays invulnerable until you break the objectives in front of it.",
        },
        {
          kind: "text",
          body: "Kills, souls and items only matter because they help you do that. The full chain is in Objectives and pushing.",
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
          caption: "Read it left to right. Each marker is something new that appears on the map; the shaded bands are the three phases.",
        },
        {
          kind: "compare",
          title: "When things appear",
          columns: ["What", "Where to read more"],
          rows: [
            { label: "0:00", cells: ["Mid-Boss is already alive", "Mid-Boss and Rejuvenator"] },
            { label: "0:16", cells: ["First trooper wave reaches lane", "Laning"] },
            { label: "2:00", cells: ["Small Haunt camps", "Farming"] },
            { label: "2:30", cells: ["Healing snacks", "The map"] },
            { label: "3:00", cells: ["Crates and Buff Containers", "Farming"] },
            { label: "5:00", cells: ["Bridge buffs, Medium camps, melee troopers join waves", "Farming, Laning"] },
            { label: "6:00", cells: ["Zipline Boost unlocks", "The map"] },
            { label: "8:00", cells: ["Large camps and Sinner's Sacrifices", "Farming, Sinner's Sacrifice"] },
            { label: "10:00", cells: ["First Soul Urn", "The Soul Urn"] },
            { label: "~11:00", cells: ["First Unstable Rift", "The Unstable Rift"] },
            { label: "12:00", cells: ["Lane Guardians become easy to kill", "Objectives and pushing"] },
            { label: "18:00", cells: ["Walkers become easy to kill", "Objectives and pushing"] },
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
              cells: [
                "Farm your lane with your partner and stay alive.",
                "Respawns are short (about 8 s at 5 min). Camps, boxes and bridge buffs open up one by one.",
              ],
            },
            {
              label: "Mid game (10–25 min)",
              cells: [
                "Rotate for the Urn, Rift and Mid-Boss. Take Guardians and Walkers.",
                "Lanes break up. Respawns climb to about 38 s at 20 min. Waves come every 25 s from 20:00.",
              ],
            },
            {
              label: "Late game (25 min +)",
              cells: [
                "Group, take the Mid-Boss, then push the base.",
                "Respawns reach about 70 s at 30 min (cap 90 s). One lost fight can end the match.",
              ],
            },
          ],
        },
        {
          kind: "tip",
          body: "Long respawns are why late-game deaths hurt so much. Dying at 30 minutes leaves your team a player short for over a minute.",
        },
        {
          kind: "points",
          title: "Waves speed up",
          points: [
            "Every 30 s until 20:00.",
            "Every 25 s from 20:00.",
            "Every 20 s from 35:00, and troopers get more health.",
          ],
        },
        {
          kind: "text",
          body: "Dying only to troopers, Haunts or towers adds 10 s to your respawn.",
        },
      ],
    },
  ],
};
