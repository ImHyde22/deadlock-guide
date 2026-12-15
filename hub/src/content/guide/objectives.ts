import type { GuideChapter } from "../types";

export const objectives: GuideChapter = {
  id: "objectives",
  title: "Objectives and pushing",
  question: "Which building do we hit next, and when is it worth it?",
  tldr: [
    "Each lane has a chain: Lane Guardian, Walker, two Base Guardians. Then two Shrines and the Patron in the base.",
    "Guardians get much weaker at 12:00 and Walkers at 18:00. Hitting them earlier is slow.",
    "Bring a trooper wave. Most buildings shrug off damage if your troopers aren't there.",
  ],
  sections: [
    {
      id: "chain",
      title: "The chain",
      blocks: [
        {
          kind: "visual",
          visual: "objective-chain",
          caption: "Left to right, each objective has to fall before the next one can be damaged properly.",
        },
        {
          kind: "visual",
          visual: "map-objectives",
          caption: "Each team has 3 Guardians, 3 Walkers and 6 Base Guardians along its lanes, then 2 Shrines and the Patron inside the base.",
        },
        {
          kind: "text",
          body: "You only need to break one lane to reach the Shrines. More broken lanes means more ways in and fewer places for them to defend.",
        },
      ],
    },
    {
      id: "backdoor",
      title: "Backdoor protection",
      blocks: [
        {
          kind: "text",
          body: "Walkers, Base Guardians and Shrines have it. **Hit them before your troopers arrive and they take 65% less damage and heal 65 health per second.**",
        },
        {
          kind: "text",
          body: "Lane Guardians don't. The Patron instead heals faster when none of your troopers are near it.",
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
            { label: "Reward", value: "Souls, and that team's lane shop closes" },
          ],
        },
        {
          kind: "wwW",
          card: {
            who: "The lane pair, or a group after a won fight.",
            when: "From 12:00 it melts. Before that, only when the enemy laners are dead or gone.",
            why: "It opens the lane, and you can't reach their Walker without it.",
            skip: "Before 6:00 with the enemy laners alive. It takes extra damage-resist and you'll get lasered.",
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
            { label: "Health", value: "6,000. When one of their Walkers dies, the others gain 3,000 and heal." },
            { label: "Damage resist", value: "+65% at 0:00, falling to -65% at 18:00" },
            { label: "Protection", value: "Immune with no enemy within 22 m. Takes less gun damage with 3–6 attackers. Gives nearby defenders +15% resist." },
            { label: "Headshots", value: "No" },
            { label: "Reward", value: "Souls, and one extra flex item slot for your whole team (up to 3)" },
          ],
        },
        {
          kind: "text",
          body: "Its Stomp hits everything within 15 m for big damage and a 2 s stun, every 7 s. It can't be parried. Step out of range when it winds up.",
        },
        {
          kind: "wwW",
          card: {
            who: "Three or more of you, with a wave.",
            when: "Easiest towards 18:00. Earlier if you've just won a fight or have Rejuvenator credits.",
            why: "The flex slot is permanent for all six of you. Few things in the game are worth more.",
            skip: "Without troopers, or if the enemy can collapse on you within seconds.",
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
            { label: "Reward", value: "Souls, and killing the pair gives your team a permanent boosted zipline in that lane (Express Line)" },
          ],
        },
        {
          kind: "wwW",
          card: {
            who: "At least two of you, with a wave.",
            when: "Right after their Walker falls, ideally in the same push or during a Rejuvenator window.",
            why: "They unlock the Shrines, and the Express Line gets your team back to that lane fast.",
            skip: "Solo. A lone attacker does 40% less and the base is where defenders respawn.",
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
            { label: "Hit from", value: "Only their own platform" },
            { label: "Reward", value: "Souls, and your troopers in that lane become Super Troopers: +60% damage, +40% health for the rest of the match" },
          ],
        },
        {
          kind: "text",
          body: "Your Broadway troopers upgrade only once both Shrines are dead. Super Troopers are worth a bit less to the enemy.",
        },
        {
          kind: "wwW",
          card: {
            who: "The whole team.",
            when: "After a won fight or with Rejuvenator credits, when defenders' respawns are long.",
            why: "Super Troopers push for you all game, and both Shrines must die before the Patron can be hurt.",
            skip: "When your team is low and the defenders are about to respawn next to you.",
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
                "Invulnerable until both Shrines are dead. 12,000 health, growing from 20:00. Heals fast out of combat. A big laser and a delayed blast around it.",
                "Bring troopers. Dodge the blast, it goes off 3.5 s after the wind-up.",
              ],
            },
            {
              label: "Phase 2",
              cells: [
                "A floating orb in a pit. Only damageable from inside the pit. Takes 50% less damage once one defender has been in the pit for 2 s, and no damage at all with two or more there.",
                "Kill or chase out the defenders first, then hit the orb.",
              ],
            },
          ],
        },
        {
          kind: "text",
          body: "Killing phase 1 cuts the defenders' current respawn timers by up to 20 s. Expect them back fast.",
        },
        {
          kind: "wwW",
          card: {
            who: "Everyone who's alive.",
            when: "After both Shrines, when most defenders are dead.",
            why: "It ends the match.",
            skip: "With 2–3 of you against a full respawned team. Back off and come again.",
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
            { name: "0–10 min", detail: "Pressure the Guardian only when your wave is healthy and their laners are away." },
            { name: "10–18 min", detail: "Guardians drop after won fights, especially from 12:00." },
            { name: "18 min +", detail: "Walkers become fast to kill. Each one is a flex slot." },
            { name: "Late", detail: "Push the base after a Mid-Boss or a won fight, never straight after a death." },
          ],
        },
        {
          kind: "tip",
          body: "After a won fight, take a building and reset. Chasing survivors into their base trades your lead for their respawns.",
        },
      ],
    },
  ],
};
