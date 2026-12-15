import type { GuideChapter } from "../types";

export const roles: GuideChapter = {
  id: "roles",
  title: "Roles and teamwork",
  question: "What's my job on the team, and how do I figure it out each match?",
  tldr: [
    "No official roles: players use six positions from other MOBAs.",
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
          body: "Lanes are assigned automatically, so these are habits, not rules.",
        },
        {
          kind: "compare",
          columns: ["Laning", "Mid game", "Late game"],
          rows: [
            { label: "1. Hard carry", cells: ["Take every orb. Avoid risky trades.", "Farm, skip fights until your item spike.", "Main damage. Stay alive."] },
            { label: "2. Soft carry", cells: ["Farm, kill once you have an item.", "Playmaker: Urn and Rift fights, picks.", "Second damage source."] },
            { label: "3. Frontliner", cells: ["Farm, bully when you can.", "Split-push, start fights, soak damage.", "Engage first, keep enemies busy."] },
            { label: "4. Roamer", cells: ["Shove and leave: gank, grab bridge buffs.", "Urn, ganks, scouting.", "Catch enemies out of position."] },
            { label: "5. Soft support", cells: ["Leftover farm, help your partner trade.", "Utility damage, team items like [Cursed Relic](item:Cursed Relic) or [Knockdown](item:Knockdown).", "Disable the enemy carry."] },
            { label: "6. Hard support", cells: ["Keep your partner alive, give them the wave.", "Heal, shield, save. Little farm.", "Stay next to your carry."] },
          ],
        },
      ],
    },
    {
      id: "groups",
      title: "How positions map to hero types",
      blocks: [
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
          body: "This site's five hero groups. Only tendencies: a spirit hero can carry, a brawler with a good start can be main damage.",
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
            { name: "Look at your team", detail: "Two hard carries starve each other. If someone else carries, soft carry or roam." },
            { name: "Talk to your lane partner", detail: "Agree who takes the wave when one of you [leaves lane](laning#leaving)." },
            { name: "Adjust to the score", detail: "Ahead: group and push. Behind: farm safely and contest the Urn and Rift, which [pay you extra](souls#comeback)." },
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
            "Mid game, side laners hold lane and nearby jungle; others group and roam.",
            "Late game, someone keeps side waves pushed so the enemy can't group six.",
            "Ping [timers](match#timeline): bridge buffs, Urn, Rift, Mid-Boss respawn. Most players don't watch them.",
            "Follow calls even when imperfect. One plan beats five.",
          ],
        },
      ],
    },
  ],
};
