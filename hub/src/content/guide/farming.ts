import type { GuideChapter } from "../types";

export const farming: GuideChapter = {
  id: "farming",
  title: "Farming: boxes, camps and buffs",
  question: "What should I farm between waves, and when is it worth leaving lane for it?",
  tldr: [
    "Boxes and camps fill the 30 s gap between waves. Shove the wave, farm the nearest stuff, be back for the next one.",
    "Buff Containers give permanent stats. Break every one you pass.",
    "Large camps and bridge buffs are for whoever benefits most, but never while the Urn, Rift or Mid-Boss is being fought over.",
  ],
  heroes: [
    { slug: "rem", note: "Lil Helpers can collect boxes for you while you stay in lane." },
    { slug: "vyper", note: "Slither gives longer, faster slides, and fast slides break crates as you pass." },
    { slug: "mo-and-krill", note: "Burrow moves faster, and Mo & Krill can travel through tunnel vents." },
    { slug: "calico", note: "Ava gives growing move speed and hides you from the minimap while you travel." },
    { slug: "seven", note: "Lightning Ball and Power Surge's bouncing shocks clear waves and whole camps fast." },
    { slug: "haze", note: "Fixation stacks damage on one target, which melts Large Haunts." },
    { slug: "rat-king", note: "Rat Swarm lowers bullet resist, which helps against tough Large camps." },
    { slug: "lady-geist", note: "Life Drain heals her, so she can chain camps without going back." },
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
        {
          kind: "facts",
          title: "Timers",
          facts: [
            { label: "Most crates", value: "Appear 3:00, respawn every 2:45" },
            { label: "Bell Tower top, Sunken Plaza", value: "Appear 5:00" },
            { label: "Tunnels", value: "Appear 5:00, respawn every 5:00" },
            { label: "Room above the Mid-Boss pit", value: "Appear 10:00" },
          ],
        },
        {
          kind: "text",
          body: "**Pick up what you break.** Souls left on the ground delay that crate's respawn.",
        },
      ],
    },
    {
      id: "buff-containers",
      title: "Buff Containers",
      blocks: [
        {
          kind: "text",
          body: "They break like crates and follow the same timers. Each has a 50% chance to drop a booklet with one permanent stat.",
        },
        {
          kind: "text",
          body: "The stat's size depends on the match time when you break it.",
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
            "Health is twice as likely as most stats. Move speed and ability range are half as likely.",
            "Getting the same stat twice makes it less likely next time.",
            "The same booklets also come from Sinner's jackpots, the Urn and the Mid-Boss.",
          ],
        },
      ],
    },
    {
      id: "box-routes",
      title: "Box routes",
      blocks: [
        {
          kind: "text",
          body: "A box route is a loop you plan in advance: out from your lane, through crates, Buff Containers and maybe a small camp, and back before the next wave.",
        },
        {
          kind: "visual",
          visual: "box-route",
          caption: "Follow the loop from the lane and back. It stays close enough that you return as the next wave arrives.",
        },
        {
          kind: "wwW",
          title: "Running a box route",
          card: {
            who: "Fast movers and quick wave-clearers. Heroes whose dashes, slides or summons break boxes on the move.",
            when: "From 3:00, right after you push your wave. Also while waiting for a timer or rotating across the map.",
            why: "Steady souls plus permanent stats that add up all game. The boxes come back every 2:45, so the same loop works again and again.",
            skip: "When the Urn, Rift or Mid-Boss is live, or your partner is alone against two.",
          },
        },
        {
          kind: "steps",
          title: "An example loop",
          steps: [
            { name: "Shove", detail: "Clear the wave fast so it pushes toward the enemy Guardian." },
            { name: "Behind your Guardian", detail: "Break the boxes on your side first. They're the safest." },
            { name: "Nearest camp", detail: "Clear the closest Small or Medium camp completely." },
            { name: "District edge", detail: "Run the edge of the nearest district. Slide or dash through crates, heavy melee the Tough Crates." },
            { name: "Collect", detail: "Grab every soul and booklet so the boxes respawn on time." },
            { name: "Back", detail: "Return as the next wave meets yours. Run the loop again in about 2:45." },
          ],
        },
        {
          kind: "points",
          title: "Risks",
          points: [
            "Crate souls are haunted. Die on the route and you lose them.",
            "The districts are where ganks happen. Know where the enemy is before going deep.",
            "Your Guardian takes free damage while nobody is there.",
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
          caption: "Small camps sit near lanes, Mediums are spread everywhere, Larges are in the districts. Note the ones closest to your lane.",
        },
        {
          kind: "compare",
          columns: ["Souls per Haunt", "Resist", "First spawn", "Respawn", "Camps"],
          rows: [
            { label: "Small", cells: ["43 + 0.65/min", "55%", "2:00", "1:25", "4"] },
            { label: "Medium", cells: ["85 + 1.28/min", "55%", "5:00", "4:40", "22"] },
            { label: "Large", cells: ["189 + 2.84/min", "65%", "8:00", "5:20", "11"] },
          ],
        },
        {
          kind: "points",
          title: "How camps behave",
          points: [
            "Camps sit in the same place with the same tier every match.",
            "Hit one Haunt and the whole camp attacks you. They don't follow you far.",
            "Haunts take headshots in the eye, and melee Haunts can be parried.",
            "Souls split evenly between allies who hit a Haunt in the last 5 s.",
            "Watch for camp hazards: puddles, lasers, explosions and sleep clouds.",
          ],
        },
        {
          kind: "wwW",
          title: "Small camps",
          card: {
            who: "Laners, especially heroes with self-healing.",
            when: "From 2:00, after shoving a wave. They're back 1:25 after a full clear.",
            why: "Quick souls close to lane during the slow early minutes.",
            skip: "When the walk takes longer than the 30 s until the next wave.",
          },
        },
        {
          kind: "wwW",
          title: "Medium camps",
          card: {
            who: "Anyone passing by, mostly side laners and roamers.",
            when: "From 5:00, as part of a route or a rotation.",
            why: "There are 22 of them, so one is almost always on your way.",
          },
        },
        {
          kind: "wwW",
          title: "Large camps",
          card: {
            who: "Your farming carry and heroes with high single-target damage or resist reduction. Supports leave these to the carries.",
            when: "From 8:00, when your lane is pushed and no objective is up.",
            why: "The best jungle souls. The Cultist Sacrifice item makes them pay much more and gives a lasting stat buff.",
            skip: "At low health, or if your damage is low. 65% resist means a weak hero stands there for ages.",
          },
        },
        {
          kind: "text",
          body: "**A camp's respawn timer only starts once every Haunt in it is dead.**",
        },
        {
          kind: "wwW",
          title: "Leaving one Haunt alive",
          card: {
            who: "Anyone farming an enemy-side camp.",
            when: "When you know where the enemies are and can afford the few seconds.",
            why: "Their camp can't respawn until someone kills the last Haunt, so you starve their jungle.",
            skip: "Always on your own side. You'd be blocking your own team's farm.",
          },
        },
        {
          kind: "text",
          body: "There's no camp stacking like in other MOBAs.",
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
            { label: "Where", value: "The two sky bridges near the Urn spots. The minimap shows each buff's type." },
            { label: "When", value: "First at 5:00, then every 5 minutes. Two spawn each time." },
            { label: "Claim", value: "Heavy melee" },
            { label: "Lasts", value: "160 s. Lost if you die." },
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
            who: "Whoever is closest after pushing their wave. If two of you are there, give it to the hero it helps most.",
            when: "Start moving around 4:45 (and every 5 minutes after). Jump pads are the fastest way up.",
            why: "160 s of a big boost, perfect for a gank or an objective right after.",
            skip: "When it costs you a whole wave and you have nothing to use it on.",
          },
        },
      ],
    },
  ],
};
