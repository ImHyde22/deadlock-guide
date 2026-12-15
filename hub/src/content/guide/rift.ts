import type { GuideChapter } from "../types";

export const rift: GuideChapter = {
  id: "rift",
  title: "The Unstable Rift",
  question: "What is the Rift, and should my team fight for it?",
  tldr: [
    "A team objective on a side-lane bridge, from around 11:00.",
    "Equal shares of a big soul bounty, and the losing team gets more.",
    "Group for it.",
  ],
  sections: [
    {
      id: "known",
      title: "What we know",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "First spawn", value: "Around 11:00 (10 to 12 min)" },
            { label: "Where", value: "A side-lane bridge" },
            { label: "Then", value: "About every 7 minutes" },
            { label: "Reward", value: "About 1,500 souls, growing from 13:00, split evenly across your team" },
            { label: "Catch-up", value: "The [trailing team](souls#comeback) gets extra" },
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
          body: "It was added in mid-2026 from a king-of-the-hill test, so expect to hold an area. Rules may still change: follow the in-game prompt.",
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
            who: "Most of the team. Side laners near that bridge arrive first.",
            when: "Push your waves just before it spawns, then group.",
            why: "Equal shares make even your support rich.",
            skip: "If you'd arrive one at a time into a grouped enemy.",
          },
        },
      ],
    },
  ],
};
