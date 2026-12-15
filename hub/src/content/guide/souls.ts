import type { GuideChapter } from "../types";

export const souls: GuideChapter = {
  id: "souls",
  title: "Souls",
  question: "Where do souls come from, and how do I get more of them?",
  tldr: [
    "Souls buy items and level you up at the same time, so every soul counts twice.",
    "Early souls are mostly trooper orbs. Taking your own beats denying theirs.",
    "Jungle souls are haunted: die before they secure and you lose them.",
  ],
  sections: [
    {
      id: "what",
      title: "What souls do",
      blocks: [
        {
          kind: "points",
          points: [
            "You start with 600 and spend them on [items](items#categories).",
            "Your total earned sets your level. Each level's boon adds bullet and melee damage, spirit power and health.",
          ],
        },
        {
          kind: "facts",
          title: "Levels and abilities",
          facts: [
            { label: "Max level", value: "35 boons (49,200 souls)" },
            { label: "Ability unlocks", value: "Levels 0, 2, 4 and 7 (ultimate: 3,800 souls)" },
            { label: "Ability points", value: "1 every other level, 32 total" },
            { label: "Upgrade costs", value: "1, 2 and 5 points per tier" },
            { label: "Refund", value: "Right-click an ability icon" },
          ],
        },
      ],
    },
    {
      id: "sources",
      title: "Every source",
      blocks: [
        {
          kind: "compare",
          title: "Lane, kills and towers",
          columns: ["Souls", "Notes"],
          rows: [
            { label: "Trooper", cells: ["100 + 2/min", "Half ground orb, half floating orb"] },
            { label: "Hero kill", cells: ["200 + 50/min (max 2,200)", "Split between killer and helpers"] },
            { label: "First Blood", cells: ["+175", "On top of the kill"] },
            { label: "Soul Well", cells: ["10 per orb", "Spawn room, one orb every 2 s"] },
            { label: "Lane Guardian", cells: ["1,375", "40% to heroes nearby, 60% to the team"] },
            { label: "Walker", cells: ["3,675", "40% to heroes nearby, the rest to the team"] },
            { label: "Base Guardian", cells: ["1,000", ""] },
            { label: "Shrine", cells: ["2,000", ""] },
          ],
        },
        {
          kind: "points",
          title: "Covered in their own chapters",
          points: [
            "Jungle: [crates](farming#crates), [Haunt camps](farming#camps) and [Sinner's Sacrifices](sinners#what). All pay haunted souls.",
            "Objectives: the [Urn](urn#reward), the [Rift](rift#known) and the [Mid-Boss](midboss#rewards).",
          ],
        },
        {
          kind: "tip",
          body: "**/min** means a source pays more the later it is.",
        },
      ],
    },
    {
      id: "orbs",
      title: "Orbs and denying",
      blocks: [
        {
          kind: "visual",
          visual: "soul-orb",
          caption: "One trooper, two orbs: the ground one is only your team's; either team can shoot the floating one.",
        },
        {
          kind: "compare",
          columns: ["How to take it", "Can it be denied?"],
          rows: [
            { label: "Ground orb (50%)", cells: ["Walk over it. Lasts 18 s (40 s after 10:00).", "No"] },
            { label: "Floating orb (50%)", cells: ["Shoot it while it's green.", "Yes. Orange means it's the enemy's; shoot it to deny."] },
          ],
        },
        {
          kind: "points",
          points: [
            "Unshot, a floating orb pops after about 1 s for the team that killed the trooper.",
            "Both sides hit it within 60 ms? The confirm wins.",
            "A melee last hit pays instantly, with no orb to deny.",
          ],
        },
        {
          kind: "text",
          body: "Denies cost the enemy under 200 souls a match; orbs give you several thousand. **Secure yours first; deny only when it's free.**",
        },
      ],
    },
    {
      id: "sharing",
      title: "Sharing",
      blocks: [
        {
          kind: "visual",
          visual: "soul-sharing",
          caption: "A third hero adds nothing to the total; it just takes a slice from the other two.",
        },
        {
          kind: "text",
          body: "You share a trooper's souls within 42 m of the orb or 30 m of its killer. If troopers kill it with no hero within 42 m, nobody gets them.",
        },
        {
          kind: "compare",
          title: "Trooper souls per hero",
          columns: ["Each gets", "Team total"],
          rows: [
            { label: "1 hero", cells: ["100%", "100%"] },
            { label: "2 heroes", cells: ["54%", "108%"] },
            { label: "3 heroes", cells: ["36%", "108%"] },
            { label: "4 heroes", cells: ["25%", "100%"] },
            { label: "6 heroes", cells: ["16%", "96%"] },
          ],
        },
      ],
    },
    {
      id: "kills",
      title: "Kills and assists",
      blocks: [
        {
          kind: "compare",
          title: "Kill bounty split",
          columns: ["Killer", "Each helper", "Total paid"],
          rows: [
            { label: "Solo", cells: ["125%", "-", "125%"] },
            { label: "2 heroes", cells: ["79%", "36%", "115%"] },
            { label: "3 heroes", cells: ["44%", "20%", "85%"] },
            { label: "6 heroes", cells: ["15%", "7%", "50%"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Assist: you hit the victim in the last 10 s or were nearby.",
            "Killing a hero richer than your team's average pays up to 92% more.",
            "Rich heroes also respawn slower: up to 22 s extra late in the match.",
          ],
        },
      ],
    },
    {
      id: "haunted",
      title: "Haunted souls and soul bags",
      blocks: [
        {
          kind: "text",
          body: "Souls from crates, Haunts and Sinner's Sacrifices arrive **haunted** and turn into normal souls over time. Die first and you lose them.",
        },
        {
          kind: "points",
          points: [
            "Securing is slow: from 1,000 haunted, about 6 per second at 10 min, 9 at 20.",
            "Die with 50 + 5/min or more and you drop a soul bag. Either team can heavy melee it within 3 minutes.",
            "You can spend them, but secured souls go first.",
            "Dying also sets back progress to your next level, never a level you reached.",
          ],
        },
        {
          kind: "tip",
          body: "After a big jungle run, buy at the nearest shop and avoid fights: an item can't be lost.",
        },
      ],
    },
    {
      id: "comeback",
      title: "Comeback help",
      blocks: [
        {
          kind: "points",
          points: [
            "The trailing team earns up to 28.5% more from troopers, Haunts, Sinner's Sacrifices and objectives, peaking at a 20% net worth gap.",
            "From 8:00, each team's two poorest players get a small share of team income.",
            "The Urn and the Rift pay the trailing team extra.",
          ],
        },
        {
          kind: "text",
          body: "Behind? Contest the Urn and Rift. Ahead? Keep your richest player out of risky fights.",
        },
      ],
    },
  ],
};
