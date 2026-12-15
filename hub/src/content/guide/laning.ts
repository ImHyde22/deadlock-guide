import type { GuideChapter } from "../types";

export const laning: GuideChapter = {
  id: "laning",
  title: "Laning",
  question: "What should I be doing in lane for the first ten minutes?",
  tldr: [
    "Two heroes per lane. Stay near your wave, take your orbs and don't die.",
    "Chip the enemy when they step up for orbs, from behind cover.",
    "Once your wave is pushed, one of you can leave to farm while the other holds the lane alone.",
  ],
  sections: [
    {
      id: "setup",
      title: "The 2-2-2 setup",
      blocks: [
        {
          kind: "visual",
          visual: "lane-positions",
          caption: "Two heroes per lane on both teams. Watch where each pair stands relative to its troopers and its Guardian.",
        },
        {
          kind: "points",
          points: [
            "Lanes are assigned automatically, two heroes each. There are no solo lanes.",
            "Two per lane gets the most souls out of three waves at once (see Souls: sharing).",
            "In Ranked, lanes are settled in the pre-game phase, and swapping lanes by zipline afterwards is disabled.",
          ],
        },
      ],
    },
    {
      id: "minute-by-minute",
      title: "Minute by minute",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "0:00–0:16", detail: "Get to lane before the first wave. Stand where you can reach the orbs without being the closest target." },
            { name: "0:16–2:00", detail: "Secure orbs. Trade only when the enemy steps up for one." },
            { name: "2:00", detail: "Small camps open. If your wave is pushed, clear the closest one and come back." },
            { name: "2:30", detail: "Healing snacks appear. Use one instead of walking to base." },
            { name: "3:00", detail: "Crates and Buff Containers appear. Break the ones around your lane between waves." },
            { name: "5:00", detail: "Bridge buffs and Medium camps. Melee troopers now join each wave." },
            { name: "6:00", detail: "Zipline Boost is up, so rotations get faster. Expect ganks from other lanes." },
            { name: "8:00", detail: "Large camps and Sinner's Sacrifices open. The jungle is now worth more than a quiet lane." },
            { name: "10:00", detail: "First Urn. Laning is over; push your wave and rotate." },
          ],
        },
      ],
    },
    {
      id: "trading",
      title: "Trading damage",
      blocks: [
        {
          kind: "points",
          points: [
            "Abilities run on cooldowns, not mana. Use them on heroes when it costs the enemy more than it costs you.",
            "The best moment is when an enemy steps forward to shoot an orb.",
            "Fight from cover. Peek, shoot, step back.",
            "Your partner's health matters too. If they're low, don't start a 2v2.",
          ],
        },
      ],
    },
    {
      id: "guardian",
      title: "How the Lane Guardian behaves",
      blocks: [
        {
          kind: "points",
          points: [
            "It lasers any enemy who shoots one of its heroes within 15 m of it.",
            "It can't be damaged unless an enemy is within 24 m of it.",
            "Early on it takes far less damage (see Objectives and pushing), so diving it before 6:00 rarely pays.",
          ],
        },
        {
          kind: "text",
          body: "Standing near your own Guardian makes you hard to fight. Standing near theirs and shooting heroes gets you lasered.",
        },
      ],
    },
    {
      id: "medics",
      title: "Medic troopers",
      blocks: [
        {
          kind: "text",
          body: "Some waves carry a medic that drops heal packs in a 30 m radius. **Kill the enemy medic first.** Otherwise their wave and heroes keep healing.",
        },
      ],
    },
    {
      id: "leaving",
      title: "Leaving lane",
      blocks: [
        {
          kind: "text",
          body: "If you leave, your partner takes 100% of the wave instead of 54%. Your trip has to earn more than that to be worth it.",
        },
        {
          kind: "wwW",
          title: "Leaving to farm or help",
          card: {
            who: "The partner who farms faster away from lane (wave-clearers, fast movers), or whoever can reach a nearby fight.",
            when: "Right after you've pushed the wave out. You have about 30 s before the next one.",
            why: "Your partner soloing the wave plus you farming camps and boxes beats two heroes splitting one wave.",
            skip: "When the wave is crashing into your Guardian, your partner is low, or both enemies are in lane and your partner can't hold alone.",
          },
        },
        {
          kind: "wwW",
          title: "Letting your partner take the wave",
          card: {
            who: "The partner who needs items sooner, usually the one whose hero gets strong from farm.",
            when: "Whenever the other partner has somewhere better to be.",
            why: "One hero on a wave gets the full value. Two get 54% each.",
            skip: "When the enemy pair is aggressive and a lone hero will die.",
          },
        },
      ],
    },
  ],
};
