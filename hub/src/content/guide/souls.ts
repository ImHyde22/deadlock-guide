import type { GuideChapter } from "../types";

export const souls: GuideChapter = {
  id: "souls",
  title: "Souls",
  question: "Where do souls come from, and how do I get more of them?",
  tldr: [
    "Souls buy items and level you up at the same time, so every soul counts twice.",
    "Most of your early souls come from trooper orbs. Being near the wave and grabbing your own orbs matters far more than denying.",
    "Jungle souls are 'haunted': you lose them if you die before they finish securing.",
  ],
  sections: [
    {
      id: "what",
      title: "What souls do",
      blocks: [
        {
          kind: "points",
          points: [
            "Spend them on items.",
            "The total you've earned sets your level. Each level gives a boon: more bullet damage, melee damage, spirit power and health.",
            "You start with 600.",
          ],
        },
        {
          kind: "facts",
          title: "Levels and abilities",
          facts: [
            { label: "Max level", value: "35 boons (49,200 souls)" },
            { label: "Ability unlocks", value: "At levels 0, 2, 4 and 7. Your ultimate unlocks at 3,800 souls (level 7)." },
            { label: "Ability points", value: "Every other level gives 1 point, 32 in total" },
            { label: "Upgrade costs", value: "1, 2 and 5 points for the three tiers" },
            { label: "Refund", value: "Right-click an ability icon to take points back" },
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
          title: "Lane and kills",
          columns: ["Souls", "Notes"],
          rows: [
            { label: "Trooper", cells: ["100 + 2/min", "Half in a ground orb, half in a floating orb"] },
            { label: "Hero kill", cells: ["200 + 50/min (max 2,200)", "Split between killer and helpers, see below"] },
            { label: "First Blood", cells: ["+175", "On top of the kill"] },
            { label: "Soul Well", cells: ["10 per orb", "In your spawn room, one orb every 2 s"] },
          ],
        },
        {
          kind: "compare",
          title: "Jungle (haunted souls)",
          columns: ["Souls", "Notes"],
          rows: [
            { label: "Crate", cells: ["18 + 2/min", "60% chance to drop anything"] },
            { label: "Tough Crate", cells: ["36 + 4/min", "Always drops. Needs heavy melee."] },
            { label: "Small Haunt", cells: ["43 + 0.65/min", "Per Haunt. A Small camp has three."] },
            { label: "Medium Haunt", cells: ["85 + 1.28/min", "Per Haunt"] },
            { label: "Large Haunt", cells: ["189 + 2.84/min", "Per Haunt"] },
            { label: "Sinner's Sacrifice", cells: ["310 + 4.65/min", "Paid per melee hit"] },
          ],
        },
        {
          kind: "compare",
          title: "Objectives",
          columns: ["Souls", "Who gets them"],
          rows: [
            { label: "Soul Urn", cells: ["250 + 70/min", "Courier and the allies who grab its orbs"] },
            { label: "Unstable Rift", cells: ["About 1,500 at first spawn, more later", "Split evenly across the team"] },
            { label: "Mid-Boss", cells: ["1,500 + 25/min", "Split evenly across the team"] },
            { label: "Lane Guardian", cells: ["1,375", "40% to heroes nearby, 60% to the team"] },
            { label: "Walker", cells: ["3,675", "40% to heroes nearby, the rest to the team"] },
            { label: "Base Guardian", cells: ["1,000", ""] },
            { label: "Shrine", cells: ["2,000", ""] },
          ],
        },
        {
          kind: "tip",
          body: "The /min part means a source pays more the later it is. A Large camp at 30 minutes is worth far more than at 8.",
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
          caption: "One trooper, two orbs: the ground orb only your team can take, the floating one either team can shoot.",
        },
        {
          kind: "compare",
          columns: ["How to take it", "Can it be denied?"],
          rows: [
            { label: "Ground orb (50%)", cells: ["Walk over it. Lasts 18 s (40 s after 10:00).", "No"] },
            { label: "Floating orb (50%)", cells: ["Shoot it. Green means it's yours to confirm.", "Yes. Orange means it's the enemy's and you can shoot it to deny."] },
          ],
        },
        {
          kind: "points",
          points: [
            "A floating orb nobody shoots pops after about 1 s and goes to the team that killed the trooper.",
            "If you and the enemy hit it within 60 ms of each other, the confirming player wins.",
            "A melee last hit gives the souls straight away with no orb, so it can't be denied.",
          ],
        },
        {
          kind: "text",
          body: "In an average match, denies cost the enemy under 200 souls while orbs give each player several thousand. **Secure your own orbs first; deny only when it's free.**",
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
          caption: "Each extra hero near the wave shrinks everyone's cut. A third hero adds nothing to the total; it just takes a slice from the other two.",
        },
        {
          kind: "text",
          body: "When your troopers kill an enemy trooper, nobody gets the souls unless one of you is within 42 m.",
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
        {
          kind: "text",
          body: "You share if you're within 42 m of the orb or 30 m of the hero who killed the trooper.",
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
            "You get an assist if you hit the victim in the last 10 s or were nearby when they died.",
            "Six players collapsing on one target pays out less than half of a solo kill.",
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
          body: "Souls from crates, Haunts and Sinner's Sacrifices arrive as **haunted souls**. They turn into normal souls over time.",
        },
        {
          kind: "points",
          points: [
            "Securing is slow: with 1,000 haunted, roughly 6 per second at 10 minutes and 9 per second at 20.",
            "Die before they're secured and you lose them.",
            "If you die holding at least 50 + 5/min haunted souls, you drop a soul bag. Anyone on either team can take it with heavy melee within 3 minutes.",
            "You can spend haunted souls, but the game spends your secured ones first.",
            "Dying also sets back your progress to the next level. You keep levels you already reached.",
          ],
        },
        {
          kind: "tip",
          body: "After a big jungle run, buy at the nearest shop and avoid fights for a bit. An item can't be lost.",
        },
      ],
    },
    {
      id: "comeback",
      title: "Comeback help",
      blocks: [
        {
          kind: "text",
          body: "A lead is never safe. The losing team gets extra souls, and most of it goes to its poorest players.",
        },
        {
          kind: "points",
          points: [
            "The trailing team earns up to 28.5% more from troopers, Haunts, Sinner's Sacrifices and objectives. The bonus peaks when the gap is 20% of net worth.",
            "From 8:00, the two poorest players on each team get a small share of their team's income.",
            "The Urn and the Rift pay the trailing team extra.",
          ],
        },
        {
          kind: "text",
          body: "If you're behind, contest the Urn and Rift. If you're ahead, keep your richest player out of risky fights.",
        },
      ],
    },
  ],
};
