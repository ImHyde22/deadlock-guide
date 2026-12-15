import type { GuideChapter } from "../types";

export const roles: GuideChapter = {
  id: "roles",
  title: "Roles and teamwork",
  question: "What's my job on the team, and how do I figure it out each match?",
  tldr: [
    "The game has no official roles. Players use a six-position system borrowed from other MOBAs.",
    "Positions 1–2 farm and carry, 3–4 fight and make plays, 5–6 support.",
    "Your hero suggests your job; your team and the score decide it.",
  ],
  sections: [
    {
      id: "positions",
      title: "The six positions",
      blocks: [
        {
          kind: "text",
          body: "Lanes are handed out automatically, so these are habits, not rules. They help six strangers avoid all doing the same thing.",
        },
        {
          kind: "compare",
          columns: ["Laning", "Mid game", "Late game"],
          rows: [
            { label: "1. Hard carry", cells: ["Take every orb. Avoid risky trades.", "Farm lane and jungle, skip fights until your item spike.", "The team's main damage. Stay alive in fights."] },
            { label: "2. Soft carry", cells: ["Farm, look for kills once you have an item.", "The playmaker: join Urn and Rift fights, look for picks.", "Second damage source."] },
            { label: "3. Frontliner", cells: ["Farm, bully when you can.", "Split-push side lanes, start fights, soak damage.", "Engage first and keep enemies busy."] },
            { label: "4. Roamer", cells: ["Shove and leave: gank other lanes, grab bridge buffs.", "Urn, ganks, scouting where the enemy is.", "Catch enemies out of position."] },
            { label: "5. Soft support", cells: ["Take leftover farm, help your partner trade.", "Utility damage, team items such as Cursed Relic or Knockdown.", "Disable the enemy carry."] },
            { label: "6. Hard support", cells: ["Keep your partner alive, give them the wave.", "Heal, shield and save. Little farm.", "Stay next to your carry."] },
          ],
        },
      ],
    },
    {
      id: "groups",
      title: "How positions map to hero types",
      blocks: [
        {
          kind: "text",
          body: "This site sorts heroes into five groups. Each group leans toward certain positions.",
        },
        {
          kind: "compare",
          columns: ["Usual positions", "Examples"],
          rows: [
            { label: "Marksman", cells: ["1–2", "Wraith, Vindicta, Venator, Paradox"] },
            { label: "Assassin", cells: ["1, 2 or 4", "Haze, Lash, Calico, Yamato"] },
            { label: "Spirit caster", cells: ["2, 4 or 5", "Seven, Infernus, Lady Geist, The Doorman"] },
            { label: "Brawler", cells: ["3", "Abrams, Warden, Bebop, Mo & Krill"] },
            { label: "Support", cells: ["5–6", "Rem, Kelvin, Dynamo, Paige, Nurse Harrow, Ivy"] },
          ],
        },
        {
          kind: "text",
          body: "These are tendencies. A spirit hero can carry, and a brawler with a good start can be your main damage.",
        },
      ],
    },
    {
      id: "decide",
      title: "Deciding your job in a match",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "Start from your hero", detail: "Check its group and its builds on this site." },
            { name: "Look at your team", detail: "Two hard carries fight over the same farm. If someone else is the carry, become the soft carry or roamer." },
            { name: "Talk to your lane partner", detail: "Decide who takes the wave when one of you leaves (see Laning)." },
            { name: "Adjust to the score", detail: "Ahead: group and push. Behind: farm safely and contest the Urn and Rift, which pay you extra." },
          ],
        },
      ],
    },
    {
      id: "teamwork",
      title: "Playing as a team",
      blocks: [
        {
          kind: "points",
          points: [
            "In the mid game, side laners usually hold their lane and nearby jungle while others group and roam.",
            "Late game, someone keeps side waves pushed so the enemy can't group all six.",
            "Ping timers: bridge buffs, Urn, Rift, Mid-Boss respawn. Most players don't watch them.",
            "Follow a call even when it's not perfect. Five players doing one plan beats five plans.",
          ],
        },
      ],
    },
  ],
};
