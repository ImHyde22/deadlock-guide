import type { GuideChapter } from "../types";

export const rift: GuideChapter = {
  id: "rift",
  title: "The Unstable Rift",
  question: "What is the Rift, and should my team fight for it?",
  tldr: [
    "A newer objective that first appears around 11:00 on a side-lane bridge, then about every 7 minutes.",
    "It pays a large soul bounty split evenly across the whole team.",
    "The trailing team gets extra, so it's one of the best ways to come back.",
  ],
  sections: [
    {
      id: "known",
      title: "What we know",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "First spawn", value: "Around 11:00 (somewhere between 10 and 12 minutes)" },
            { label: "Where", value: "On a side-lane bridge" },
            { label: "Then", value: "About every 7 minutes" },
            { label: "Reward", value: "About 1,500 souls at first, growing from minute 13. Split evenly across your team." },
            { label: "Catch-up", value: "The trailing team gets extra" },
          ],
        },
      ],
    },
    {
      id: "uncertain",
      title: "What's less clear",
      blocks: [
        {
          kind: "text",
          body: "The Rift was added in mid-2026 and grew out of a king-of-the-hill test, so expect to hold an area rather than kill something. Exact capture rules may still be changing. Follow the in-game prompt when it appears.",
        },
      ],
    },
    {
      id: "who",
      title: "Should you go?",
      blocks: [
        {
          kind: "wwW",
          card: {
            who: "The whole team, or most of it. Side laners near that bridge get there first.",
            when: "Push your waves just before it spawns, then group.",
            why: "Everyone gets an equal share, so even your support gets rich.",
            skip: "When you'd arrive one at a time into a grouped enemy team.",
          },
        },
      ],
    },
  ],
};
