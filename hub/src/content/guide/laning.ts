import type { GuideChapter } from "../types";

export const laning: GuideChapter = {
  id: "laning",
  title: "Laning",
  question: "What should I be doing in lane for the first ten minutes?",
  tldr: [
    "Two heroes per lane. Take your orbs and don't die.",
    "Hit the enemy when they step up for an orb.",
    "Once the wave is pushed, one partner can leave to farm while the other holds.",
  ],
  sections: [
    {
      id: "setup",
      title: "The 2-2-2 setup",
      blocks: [
        {
          kind: "visual",
          visual: "lane-positions",
          caption: "Watch where each pair stands relative to its troopers and Guardian.",
        },
        {
          kind: "points",
          points: [
            "Lanes are assigned automatically. No solo lanes.",
            "Two per lane gets the most out of three waves at once (see [sharing](souls#sharing)).",
            "In Ranked, lanes are set before the match; you can't zipline to swap after.",
          ],
        },
        { kind: "pic", pic: "troopers-fight", caption: "Waves meet mid-lane. Every dead trooper drops souls." },
      ],
    },
    {
      id: "minute-by-minute",
      title: "Minute by minute",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "0:00", detail: "Reach lane before the first wave. Stand near the orbs but not as the closest target." },
                        { name: "2:00", detail: "Wave pushed? Clear the closest Small camp." },
            { name: "2:30", detail: "Grab a healing snack instead of walking to base." },
            { name: "3:00", detail: "Break crates near your lane between waves." },
            { name: "5:00", detail: "Bridge buffs and Medium camps. Melee troopers join waves." },
            { name: "6:00", detail: "Zipline Boost is up. Expect ganks." },
            { name: "8:00", detail: "Large camps and Sinner's Sacrifices. The jungle now beats a quiet lane." },
            { name: "10:00", detail: "First Urn. Push your wave and rotate." },
          ],
        },
        {
          kind: "text",
          body: "Everything that spawns is in [the timeline](match#timeline).",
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
            "Abilities use cooldowns, not mana. Spend them when the trade costs the enemy more.",
            "Best moment: an enemy steps up to shoot an orb.",
            "Fight from cover: peek, shoot, step back.",
            "If your partner is low, don't start a 2v2.",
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
            "It lasers enemies who shoot its heroes within 15 m.",
            "It takes no damage unless an enemy is within 24 m.",
            "It takes [far less damage early](objectives#guardian), so diving it before 6:00 rarely pays.",
          ],
        },
        {
          kind: "text",
          body: "Near your Guardian you're hard to fight; near theirs, shooting heroes gets you lasered.",
        },
      ],
    },
    {
      id: "medics",
      title: "Medic troopers",
      blocks: [
        {
          kind: "text",
          body: "Some waves carry a medic that drops heal packs in a 30 m radius. **Kill the enemy medic first**, or their wave and heroes keep healing.",
        },
        { kind: "pic", pic: "trooper", caption: "A trooper. The medic is the one dropping heal packs." },
      ],
    },
    {
      id: "leaving",
      title: "Leaving lane",
      blocks: [
        {
          kind: "text",
          body: "Alone, your partner takes 100% of the wave instead of 54%. Your trip must earn more.",
        },
        {
          kind: "wwW",
          title: "Who leaves, who stays",
          card: {
            who: "The faster farmer (wave-clearers, fast movers) or whoever can reach a fight leaves. The one who needs items sooner stays.",
            when: "Right after pushing the wave out, with about 30 s to the next.",
            why: "One hero soloing the wave plus one farming [boxes and camps](farming#box-routes) beats two splitting a wave.",
            skip: "The wave is hitting your Guardian, your partner is low, or a lone hero will die to an aggressive pair.",
          },
        },
      ],
    },
  ],
};
