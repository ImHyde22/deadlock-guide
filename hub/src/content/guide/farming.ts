import type { GuideChapter } from "../types";

export const farming: GuideChapter = {
  id: "farming",
  title: "Farming: boxes, camps and buffs",
  question: "What should I farm between waves, and when is it worth leaving lane for it?",
  tldr: [
    "Fill the 30 s between waves: shove, farm the nearest boxes or camp, be back for the next wave.",
    "Buff Containers can give permanent stats. Break every one you pass.",
    "Large camps and bridge buffs go to whoever gains most, never while the Urn, Rift or Mid-Boss is contested.",
  ],
  heroes: [
    { slug: "rem", note: "Lil Helpers collect boxes while you stay in lane." },
    { slug: "vyper", note: "Slither's fast slides break crates as you pass." },
    { slug: "mo-and-krill", note: "Burrow is fast, and they can use tunnel vents." },
    { slug: "calico", note: "Ava adds move speed and hides you from the minimap." },
    { slug: "seven", note: "Lightning Ball and Power Surge clear whole camps fast." },
    { slug: "haze", note: "Fixation melts Large Haunts." },
    { slug: "rat-king", note: "Rat Swarm lowers bullet resist on tough Large camps." },
    { slug: "lady-geist", note: "Life Drain heals her between camps." },
    { slug: "abrams", note: "Siphon Life hits the whole camp and heals him." },
  ],
  sections: [
    {
      id: "crates",
      title: "Crates",
      blocks: [
        {
          kind: "compare",
          columns: ["Souls", "How to break it"],
          rows: [
            { label: "Crate", cells: ["18 + 2/min, 60% chance", "Shoot, punch, use an ability, or dash or slide through it fast"] },
            { label: "Tough Crate", cells: ["36 + 4/min, always", "Heavy melee only. Teal, with metal edges and locks."] },
          ],
        },
        { kind: "pic", pic: "crate", caption: "A crate. Break it, then walk over its souls." },
        {
          kind: "facts",
          title: "Timers",
          facts: [
            { label: "Most crates", value: "3:00, respawn every 2:45" },
            { label: "Bell Tower top, Sunken Plaza", value: "5:00" },
            { label: "Tunnels", value: "5:00, respawn every 5:00" },
            { label: "Above the Mid-Boss pit", value: "10:00" },
          ],
        },
        {
          kind: "text",
          body: "**Pick up what you break.** Souls left on the ground delay the respawn.",
        },
      ],
    },
    {
      id: "buff-containers",
      title: "Buff Containers",
      blocks: [
        {
          kind: "text",
          body: "They break like crates on the same timers. Each has a 50% chance to drop a booklet with one permanent stat, sized by the match time.",
        },
        {
          kind: "compare",
          title: "Permanent buffs",
          columns: ["0–10 min", "10–30 min", "30 min +"],
          rows: [
            { label: "Max health", cells: ["+15", "+20", "+30"] },
            { label: "Weapon damage", cells: ["+3%", "+4%", "+6%"] },
            { label: "Spirit power", cells: ["+2", "+3", "+4"] },
            { label: "Fire rate", cells: ["+1.5%", "+2%", "+2.5%"] },
            { label: "Max ammo", cells: ["+3%", "+5%", "+7%"] },
            { label: "Cooldown reduction", cells: ["+0.5%", "+0.75%", "+1%"] },
            { label: "Bullet resist", cells: ["+0.5%", "+1%", "+1.5%"] },
            { label: "Spirit resist", cells: ["+0.5%", "+1%", "+1.5%"] },
            { label: "Move speed", cells: ["+0.1 m/s", "+0.2 m/s", "+0.4 m/s"] },
            { label: "Ability range", cells: ["+0.5%", "+0.75%", "+1%"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Health is twice as likely as most stats; move speed and ability range half as likely.",
            "A stat you already got twice gets less likely.",
            "[Sinner's jackpots](sinners#jackpot), the Urn and the Mid-Boss drop the same booklets.",
          ],
        },
      ],
    },
    {
      id: "box-routes",
      title: "Box routes",
      blocks: [
        {
          kind: "visual",
          visual: "box-route",
          caption: "A planned loop from your lane through boxes and maybe a camp, back as the next wave arrives.",
        },
        {
          kind: "wwW",
          title: "Running a box route",
          card: {
            who: "Fast movers and quick wave-clearers, especially if dashes, slides or summons break boxes on the move.",
            when: "From 3:00, right after you push your wave, or while rotating.",
            why: "Steady souls plus permanent stats. Boxes return every 2:45, so the loop keeps paying.",
            skip: "The Urn, Rift or Mid-Boss is live, or your partner is alone against two.",
          },
        },
        {
          kind: "steps",
          title: "An example loop",
          steps: [
            { name: "Shove", detail: "Push the wave toward the enemy Guardian." },
            { name: "Your side", detail: "Break the safe boxes behind your Guardian." },
            { name: "Camp", detail: "Fully clear the nearest Small or Medium camp." },
            { name: "District edge", detail: "Slide through crates, heavy melee the Tough Crates, grab every drop." },
            { name: "Back", detail: "Meet the next wave. Repeat in about 2:45." },
          ],
        },
        { kind: "pic", pic: "crates-world", caption: "Side rooms often hold several crates. Learn the ones near your lane." },
        {
          kind: "points",
          title: "Risks",
          points: [
            "Crate souls are [haunted](souls#haunted): die on the route and you lose them.",
            "Ganks happen in the districts. Know where the enemy is before going deep.",
            "Your Guardian takes free damage while you're away.",
          ],
        },
      ],
    },
    {
      id: "camps",
      title: "Haunt camps",
      blocks: [
        {
          kind: "visual",
          visual: "map-camps",
          caption: "Small camps sit near lanes, Mediums everywhere, Larges in the districts.",
        },
        {
          kind: "compare",
          columns: ["Souls per Haunt", "Resist", "First spawn", "Respawn", "Camps"],
          rows: [
            { label: "Small (3 Haunts)", cells: ["43 + 0.65/min", "55%", "2:00", "1:25", "4"] },
            { label: "Medium", cells: ["85 + 1.28/min", "55%", "5:00", "4:40", "22"] },
            { label: "Large", cells: ["189 + 2.84/min", "65%", "8:00", "5:20", "11"] },
          ],
        },
        { kind: "pic", pic: "denizen", caption: "A Haunt. Hit one and its whole camp turns on you." },
        {
          kind: "points",
          title: "How camps behave",
          points: [
            "Same place and tier every match. No camp stacking.",
            "The whole camp fights back, but they don't chase far.",
            "Haunts take headshots in the eye; melee Haunts can be parried.",
            "Souls split evenly between allies who hit a Haunt in the last 5 s.",
            "Watch for hazards: puddles, lasers, explosions, sleep clouds.",
          ],
        },
        {
          kind: "compare",
          title: "Who takes which camp",
          columns: ["Who", "Skip when"],
          rows: [
            { label: "Small", cells: ["Laners after shoving, best with self-healing", "The walk is longer than the 30 s to the next wave"] },
            { label: "Medium", cells: ["Anyone passing by on a route or rotation", "-"] },
            { label: "Large", cells: ["Your farming carry, or high single-target damage or resist reduction. Not supports.", "You're low on health or damage; 65% resist keeps a weak hero there for ages"] },
          ],
        },
        {
          kind: "tip",
          body: "[Cultist Sacrifice](item:Cultist Sacrifice) makes Large camps pay much more and gives a lasting stat buff.",
        },
        {
          kind: "wwW",
          id: "last-haunt",
          title: "Leaving one Haunt alive",
          card: {
            who: "Anyone farming an enemy-side camp.",
            when: "When you know where the enemies are.",
            why: "**A camp only starts its respawn once every Haunt is dead**, so you starve their jungle.",
            skip: "Always on your own side.",
          },
        },
      ],
    },
    {
      id: "bridge-buffs",
      title: "Bridge buffs",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Where", value: "The two sky bridges near the Urn spots. The minimap shows each type." },
            { label: "When", value: "Two at 5:00, then every 5 minutes" },
            { label: "Claim", value: "Heavy melee" },
            { label: "Lasts", value: "160 s, or until you die" },
          ],
        },
        {
          kind: "compare",
          title: "Types (at 5 min, growing to 40 min)",
          columns: ["What it gives", "Best for"],
          rows: [
            { label: "Casting", cells: ["+15 to +65 spirit power, +12% to +20% cooldown reduction", "Spirit heroes"] },
            { label: "Gun", cells: ["+12% to +35% fire rate, +35% to +70% ammo, instant reload", "Gun heroes"] },
            { label: "Movement", cells: ["More stamina, sprint, stamina regen and zipline speed; refills stamina", "Roamers and Urn carriers"] },
            { label: "Survival", cells: ["+200 to +750 bonus health, +4 to +40 health regen", "Frontliners"] },
          ],
        },
        {
          kind: "wwW",
          title: "Taking a bridge buff",
          card: {
            who: "Whoever is closest after pushing. Two of you there? Give it to the hero it helps most.",
            when: "Leave around 4:45 and every 5 minutes after. [Jump pads](map#shortcuts) are the fastest way up.",
            why: "A big boost for a gank or objective right after.",
            skip: "It costs a whole wave and you have nothing to use it on.",
          },
        },
      ],
    },
  ],
};
