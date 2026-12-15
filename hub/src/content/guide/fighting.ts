import type { GuideChapter } from "../types";

export const fighting: GuideChapter = {
  id: "fighting",
  title: "Fighting",
  question: "What should I know to win more fights?",
  tldr: [
    "Heavy melee hits hard but has a wind-up. A well-timed parry stuns the attacker for almost 3 s.",
    "Bullet resist and spirit resist are separate. Buy the one that matches what's killing you.",
    "Movement wins fights: dash-jumps, slides and steam vents get you in and out.",
  ],
  sections: [
    {
      id: "melee",
      title: "Light and heavy melee",
      blocks: [
        {
          kind: "compare",
          columns: ["How", "Use it for"],
          rows: [
            { label: "Light melee", cells: ["Tap Q. Instant.", "Finishing troopers, quick hits, knocking the Urn loose"] },
            { label: "Heavy melee", cells: ["Hold Q. 0.55 s wind-up, lunges forward.", "Big damage, plus claiming bridge buffs, crystals, soul bags, Tough Crates and Sinner's jackpots"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Melee gets half the benefit of your weapon damage bonuses.",
            "Meleeing interrupts your reload.",
            "Hitting someone climbing a ledge or rope slows them heavily for a moment.",
          ],
        },
      ],
    },
    {
      id: "parry",
      title: "Parry",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Key", value: "F" },
            { label: "Window", value: "The first 0.75 s of a 1 s animation" },
            { label: "Success", value: "Attacker is stunned 2.75 s and takes 25% more damage" },
            { label: "Miss", value: "4.5 s cooldown" },
            { label: "Works on", value: "Hero melee, troopers, Guardians, melee Haunts. Not Walker Stomp or most abilities." },
          ],
        },
        {
          kind: "text",
          body: "**Heavy melee has a visible wind-up, so a player waiting to parry will catch it.**",
        },
        {
          kind: "points",
          title: "Baiting a parry",
          points: [
            "Start close, then hesitate or use a light melee first. A nervous enemy parries early and goes on cooldown.",
            "Once they've missed, you have 4.5 s to heavy melee freely.",
            "If someone stands still facing you up close, assume they're holding parry and shoot instead.",
          ],
        },
      ],
    },
    {
      id: "movement",
      title: "Movement",
      blocks: [
        {
          kind: "compare",
          columns: ["How", "Cost"],
          rows: [
            { label: "Dash", cells: ["Shift, on the ground or once per jump in the air", "1 stamina"] },
            { label: "Dash-jump", cells: ["Jump during the blue window of a dash for a long, fast leap", "2 stamina total"] },
            { label: "Slide", cells: ["Crouch while moving fast or on a slope or stairs", "Free"] },
            { label: "Wall jump", cells: ["Jump off a wall in the air", "First is free, then 0.5 each"] },
            { label: "Mantle", cells: ["Hold jump at a ledge. Crouch while mantling to glide off it.", "Free"] },
            { label: "Down-dash", cells: ["Double-tap crouch in the air", "0.5 stamina"] },
          ],
        },
        {
          kind: "points",
          title: "Zipline tricks",
          points: [
            "Riding a zipline refreshes your air jump and air dash.",
            "Drop off with Ctrl and you keep your speed.",
            "You start sprinting by yourself after 5 s out of combat. There's no fall damage.",
          ],
        },
      ],
    },
    {
      id: "headshots",
      title: "Headshots",
      blocks: [
        {
          kind: "points",
          points: [
            "Headshots deal 1.65x bullet damage on heroes, troopers, Haunts and Lane Guardians.",
            "Walkers and Base Guardians take no headshot bonus.",
            "Deadman Danny, Graves and Paige can't crit. Drifter, Doorman and Vyper get a reduced bonus.",
            "Bullets lose damage over distance, down to 10% at the end of their falloff range.",
          ],
        },
      ],
    },
    {
      id: "resists",
      title: "Resists and shred",
      blocks: [
        {
          kind: "compare",
          columns: ["Reduces", "Buy it against"],
          rows: [
            { label: "Bullet resist", cells: ["Gun and melee damage", "Gun heroes"] },
            { label: "Spirit resist", cells: ["Ability damage", "Casters"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Resists stack multiplicatively: 40% plus 20% gives 52%, not 60%.",
            "Shred lowers an enemy's resist and can push it below zero, so they take extra damage.",
            "Shred items include Crippling Headshot, Disarming Hex, Weakening Headshot, Hollow Point, Hunter's Aura and Bullet Resist Shredder.",
          ],
        },
      ],
    },
    {
      id: "anti-heal",
      title: "Anti-heal",
      blocks: [
        {
          kind: "text",
          body: "Healing reduction cuts how much a target heals. Get it when the enemy has big healers or lifesteal.",
        },
        {
          kind: "points",
          points: [
            "Items: Toxic Bullets, Healbane, Decay, Inhibitor, Spirit Burn, Crippling Headshot.",
            "Some heroes have it built in, for example Vyper's Lethal Venom and Infernus's upgraded Napalm.",
          ],
        },
      ],
    },
    {
      id: "debuffs",
      title: "Debuffs and cleanses",
      blocks: [
        {
          kind: "compare",
          columns: ["What it stops"],
          rows: [
            { label: "Stun", cells: ["Everything"] },
            { label: "Silence", cells: ["Abilities"] },
            { label: "Curse", cells: ["Abilities and items"] },
            { label: "Disarm", cells: ["Your gun"] },
            { label: "Sleep", cells: ["Everything, until you take damage"] },
            { label: "Immobilize", cells: ["Moving"] },
            { label: "Movement silence", cells: ["Movement abilities"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Unstoppable makes you immune to stun, silence, sleep and immobilize.",
            "Cleanse items: Dispel Magic and Divine Barrier. Divine Barrier also removes ultimate debuffs.",
            "Some abilities cleanse too, such as Haze's Smoke Bomb, Kelvin's Frozen Shelter, Viscous's Cube and Dynamo's Quantum Entanglement at their top upgrade.",
            "Debuff Reducer only shortens debuffs. It doesn't remove them.",
          ],
        },
      ],
    },
    {
      id: "steam-vents",
      title: "Steam vents",
      blocks: [
        {
          kind: "text",
          body: "There are 47 across the map. Standing on one makes you invisible, stops targeted abilities and items from hitting you, and boosts health and stamina regen.",
        },
        {
          kind: "points",
          points: [
            "Escaping: break line of sight, step onto a vent, recover.",
            "Ambushing: wait on a vent beside a route the enemy uses.",
            "Chasing: if an enemy vanishes near a vent, don't waste a targeted ability on them.",
          ],
        },
      ],
    },
  ],
};
