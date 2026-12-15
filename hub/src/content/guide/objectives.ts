import type { GuideChapter } from "../types";

export const objectives: GuideChapter = {
  id: "objectives",
  title: "Objectives and pushing",
  question: "Which building do we hit next, and when is it worth it?",
  tldr: [
    "Each lane: Lane Guardian, Walker, two Base Guardians. Then two Shrines and the Patron.",
    "Guardians get much weaker at 12:00, Walkers at 18:00.",
    "Bring troopers: most buildings shrug off damage without them.",
  ],
  sections: [
    {
      id: "chain",
      title: "The chain",
      blocks: [
        {
          kind: "visual",
          visual: "objective-chain",
          caption: "Each objective must fall before the next can be damaged properly.",
        },
        {
          kind: "visual",
          visual: "map-objectives",
          caption: "Where each team's buildings stand. One broken lane is enough to reach the Shrines.",
        },
        {
          kind: "text",
          body: "More broken lanes means more ways into their base.",
        },
      ],
    },
    {
      id: "backdoor",
      title: "Backdoor protection",
      blocks: [
        {
          kind: "text",
          body: "**Walkers, Base Guardians and Shrines take 65% less damage and heal 65 health per second until your troopers arrive.** Lane Guardians don't. The Patron instead heals faster with none of your troopers near.",
        },
      ],
    },
    {
      id: "guardian",
      title: "Lane Guardian",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Damage resist", value: "+50% at 0:00, 0% at 6:00, -50% from 12:00" },
            { label: "Headshots", value: "Count on its brazier head" },
            { label: "Reward", value: "Souls, and that team's [lane shop](map#shops) closes" },
          ],
        },
        {
          kind: "pic",
          pic: "guardian",
          caption: "A Lane Guardian, the first tower in each lane.",
        },
        {
          kind: "wwW",
          card: {
            who: "The lane pair, or a group after a won fight.",
            when: "It melts from 12:00. Earlier only with the enemy laners dead or gone.",
            why: "It opens the way to their Walker.",
            skip: "Before 6:00 with their laners alive. You'll get [lasered](laning#guardian).",
          },
        },
      ],
    },
    {
      id: "walker",
      title: "Walker",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Health", value: "6,000. Each Walker death gives the team's others +3,000 and a heal." },
            { label: "Damage resist", value: "+65% at 0:00, falling to -65% at 18:00" },
            { label: "Protection", value: "Immune with no enemy within 22 m. Less gun damage from 3–6 attackers. +15% resist to nearby defenders." },
            { label: "Headshots", value: "No" },
            { label: "Reward", value: "Souls, and one extra [flex item slot](items#slots) for your whole team (up to 3)" },
          ],
        },
        {
          kind: "pic",
          pic: "walker",
          caption: "A Walker, the giant second tower. Never fight one without a wave.",
        },
        {
          kind: "text",
          body: "Its Stomp hits everything within 15 m for big damage and a 2 s stun, every 7 s. It can't be [parried](fighting#parry): step out on the wind-up.",
        },
        {
          kind: "pic",
          pic: "walker-fight",
          caption: "A Walker firing its beam at heroes.",
        },
        {
          kind: "wwW",
          card: {
            who: "Three or more of you, with a wave.",
            when: "Easiest near 18:00. Earlier after a won fight or with [Rejuvenator credits](midboss#revive-window).",
            why: "A permanent flex slot for all six of you.",
            skip: "Without troopers, or with the enemy able to collapse in seconds.",
          },
        },
      ],
    },
    {
      id: "base-guardians",
      title: "Base Guardians",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Count", value: "Two at each lane's base entrance" },
            { label: "Health", value: "4,000 each" },
            { label: "Protection", value: "40% resist against a single attacker, none against two or more. No headshots." },
            { label: "Reward", value: "Souls, and the pair gives your team Express Line: a permanent boosted [zipline](map#getting-around) in that lane" },
          ],
        },
        {
          kind: "wwW",
          card: {
            who: "At least two of you, with a wave.",
            when: "Right after their Walker, in the same push or a Rejuvenator window.",
            why: "They unlock the Shrines and give you Express Line.",
            skip: "Solo, right where defenders respawn.",
          },
        },
      ],
    },
    {
      id: "shrines",
      title: "Shrines",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Count", value: "Two, inside the base" },
            { label: "Unlocked", value: "Invulnerable until at least one pair of Base Guardians is dead" },
            { label: "Health", value: "5,000 each. When one dies the other goes to 10,000." },
            { label: "Hit from", value: "Only its own platform" },
            { label: "Reward", value: "Souls, and that lane's troopers become Super Troopers: +60% damage, +40% health for the rest of the match" },
          ],
        },
        {
          kind: "pic",
          pic: "shrines",
          caption: "The two Shrines that guard the Patron.",
        },
        {
          kind: "text",
          body: "Broadway troopers upgrade only once both Shrines are dead. Super Troopers are worth a bit less to the enemy.",
        },
        {
          kind: "wwW",
          card: {
            who: "The whole team.",
            when: "After a won fight or with Rejuvenator credits, while respawns are long.",
            why: "Super Troopers push all game, and the Patron can't be hurt until both Shrines die.",
            skip: "When you're low and the defenders are about to respawn.",
          },
        },
      ],
    },
    {
      id: "patron",
      title: "The Patron",
      blocks: [
        {
          kind: "compare",
          columns: ["How it works", "What to do"],
          rows: [
            {
              label: "Phase 1",
              cells: [
                "Invulnerable until both Shrines die. 12,000 health, growing from 20:00. Heals fast out of combat. A big laser and a delayed blast around it.",
                "Bring troopers. Dodge the blast: it goes off 3.5 s after the wind-up.",
              ],
            },
            {
              label: "Phase 2",
              cells: [
                "A floating orb in a pit, hit only from inside. 50% less damage once one defender has been in 2 s; none with two or more there.",
                "Kill or chase out the defenders, then hit the orb.",
              ],
            },
          ],
        },
        {
          kind: "pic",
          pic: "patron",
          caption: "The Patron. Destroy the enemy's to win.",
        },
        {
          kind: "wwW",
          card: {
            who: "Everyone alive.",
            when: "After both Shrines, with most defenders dead.",
            why: "It ends the match. Killing phase 1 cuts their respawn timers by up to 20 s, so finish fast.",
            skip: "With 2–3 of you against a full team. Back off and regroup.",
          },
        },
      ],
    },
    {
      id: "when",
      title: "When to push what",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "0–10 min", detail: "Hit the Guardian only with a healthy wave and their laners away." },
            { name: "10–18 min", detail: "Guardians after won fights, especially from 12:00." },
            { name: "18 min +", detail: "Walkers fall fast. Each one is a flex slot." },
            { name: "Late", detail: "Push the base after a [Mid-Boss](midboss) or won fight, never right after a death." },
          ],
        },
        {
          kind: "tip",
          body: "After a won fight, take a building and reset. Chasing into their base trades your lead for their respawns.",
        },
      ],
    },
  ],
};
