import type { HeroGuide } from "../types";

export const seven: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Farm fast, shock whole groups with your gun, and decide big fights with a Storm Cloud the enemy can't walk away from.",
  tldr: [
    "Lane: cast Power Surge, then shoot troopers standing next to enemy heroes. The shocks jump onto them.",
    "After lane: farm camps and lanes toward your spirit items, then join every objective fight.",
    "Your trick: Storm Cloud can't hurt anyone out of line of sight. Cast it in the open, away from walls they can step behind.",
  ],
  abilities: {
    1: [
      "It slows down on every enemy it touches, so it does the most damage passing through a group or a wave.",
      "The first upgrade gives a second charge: one to poke, one to cut off a retreat.",
      "The second upgrade adds a strong slow, which makes the follow-up stun or cloud much easier.",
    ],
    2: [
      "The stun goes off after about 3.5 seconds and hits everyone near the target. The target can't outrun it; their teammates can.",
      "The second upgrade grows the stun radius a lot. From then on, charge whoever stands in the middle of their team.",
      "It has short range for a stun. Get the cast off before you have to walk into danger.",
    ],
    3: [
      "Shocks jump to enemies near your target, so shoot whoever stands in the middle of a group.",
      "Each shock is spirit damage: it triggers Mystic Vulnerability, Escalating Exposure, Healbane and Suppressor on every burst.",
      "Max it first: the first upgrade cuts the cooldown, and the last doubles the duration and lowers spirit resist.",
    ],
    4: [
      "It starts small and grows over a few seconds. Start it close to the enemy, not at the edge of the fight.",
      "The first upgrade gives big bullet resist while you channel, so gunners struggle to kill you mid-cloud.",
      "Any stun or silence ends the channel. Cast it after the enemy's crowd control is spent.",
      "The last upgrade lets you move while channeling: drift toward anyone trying to get out of sight.",
    ],
  },
  phases: {
    laning: {
      where: "In lane, a step behind your troopers.",
      goal: "Win the wave with shocks, chip both enemy heroes, and stay healthy enough to farm.",
      do: [
        "Throw Lightning Ball through the enemy wave when a hero stands behind it.",
        "Static Charge the enemy who steps up for a last hit, then shoot them as they try to walk back.",
        "Shoot your own orbs first, and deny theirs only when it's safe.",
      ],
      spike: "Static Charge's cooldown upgrade plus Power Surge's first upgrade: both come back much faster.",
    },
    mid: {
      where: "Camps and side lanes close to the next objective.",
      goal: "Farm toward your big spirit items, and arrive for objective fights with Storm Cloud ready.",
      do: [
        "Push a side lane with Lightning Ball and shocks, then rotate to wherever your team is grouping.",
        "Plan clouds around Guardians, Walkers and the Mid-Boss: enemies have to stand there to contest.",
        "Static Charge the Soul Urn carrier. Any stun knocks the Urn out of their hands.",
      ],
      spike: "Cultist Sacrifice around 10 minutes for farm speed, then Mystic Vulnerability: every shock lowers spirit resist.",
    },
    late: {
      where: "To the side of the fight, on high ground or a flank, behind your frontline.",
      goal: "Land one full Storm Cloud per big fight and clean up with your gun.",
      do: [
        "Let your frontline engage first. Cloud once the enemy has committed to fighting them.",
        "After the cloud, finish low enemies with Power Surge bursts and cut off their retreat with Lightning Ball.",
        "Before a base fight, take high ground near the Walker or Patron so the cloud sees the whole defending team.",
      ],
      spike: "Unstoppable: stuns and silences can no longer end your cloud early.",
    },
  },
  playstyles: [
    {
      id: "shock-gunner",
      name: "Shock gunner",
      idea: "Keep shooting with Power Surge up: fire rate and ammo turn every burst into chained spirit damage.",
      why: [
        "Power Surge shocks once per burst, so more fire rate and ammo mean more shocks, and every shock is spirit damage.",
        "Suppressor rides on those shocks: every enemy your chain touches shoots slower.",
        "Fleetfoot removes the slow while shooting, so you can reposition without stopping your damage.",
      ],
      howToPlay: [
        "Fight at mid range with your gun out. Your bullets, not your cloud, do most of the work in this build.",
        "Strafe with Fleetfoot when someone shoots back, and keep firing the whole time.",
        "Use Storm Cloud to finish a fight you're already winning, not to start one.",
      ],
      skillOrder: ["Power Surge", "Lightning Ball", "Static Charge", "Storm Cloud"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Almost every high-rank Seven opens with it: faster camps and safer trades near troopers." },
          { item: "Battle Vest", why: "Weapon damage and fire rate while healthy. More bursts means more shocks." },
          { item: "Enchanter's Emblem", why: "Spirit power, spirit resist and cooldowns for a cheap price while you stay healthy." },
        ],
        mid: [
          { item: "Suppressor", why: "Every shock slows the fire rate of everyone it hits, so you win gun duels." },
          { item: "Titanic Magazine", why: "Double ammo: you keep chaining shocks without stopping to reload." },
          { item: "Mystic Vulnerability", why: "Each shock lowers spirit resist, so the next shock and your cloud hit harder." },
          { item: "Fleetfoot", why: "Shoot at full speed while you move, plus slow resist against kiting heroes." },
        ],
        late: [
          { item: "Escalating Exposure", why: "Stacks spirit amp fast because every burst applies a shock." },
          { item: "Leech", why: "Lifesteal on both bullets and spirit, and it fights back against anti-heal." },
          { item: "Unstoppable", why: "Press it before Storm Cloud so stuns can't end the channel." },
        ],
      },
      situational: [
        { item: "Toxic Bullets", why: "Against tanks and healers: a max-health bleed and less healing on everyone you shoot." },
        { item: "Healbane", why: "Against healers: your shocks apply the anti-heal on every burst." },
        { item: "Debuff Reducer", why: "Against slow and stun-heavy teams that pin you before you can shoot." },
      ],
      weakAgainst: [
        "Divers who reach you before you shoot. You have no escape ability.",
        "Bullet-resist tanks: your shocks only land when your bullets do.",
      ],
      coreItems: ["Fleetfoot", "Suppressor", "Titanic Magazine", "Battle Vest", "Enchanter's Emblem"],
    },
    {
      id: "storm-caster",
      name: "Durable spirit caster",
      idea: "Go almost all spirit, keep Power Surge up all fight, and buy the items that let every Storm Cloud finish.",
      why: [
        "Duration Extender and Superior Duration keep Power Surge, and its spirit resist shred, running for most of a fight.",
        "Greater Expansion grows Storm Cloud, Static Charge and Lightning Ball, so one cloud covers a whole team.",
        "Reactive Barrier, Debuff Reducer and Unstoppable blunt the stuns and silences that would end your cloud early.",
      ],
      howToPlay: [
        "Play from the second line: poke with Lightning Ball and shocks, and keep your health high for the cloud.",
        "Once you own Unstoppable, press it first and channel right after. Then nothing interrupts the cloud.",
        "Very late, Refresher gives two clouds in one fight: cloud, Refresher, cloud.",
      ],
      skillOrder: ["Power Surge", "Lightning Ball", "Static Charge", "Storm Cloud"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Faster camp clears for a hero who wants to farm early." },
          { item: "Arcane Surge", why: "Dash-jump, then cast Power Surge for a longer, stronger shock buff." },
          { item: "Cultist Sacrifice", why: "Bonus souls from one camp. Half of this group buys it by 8 minutes." },
        ],
        mid: [
          { item: "Duration Extender", why: "Imbue Power Surge so it stays up through a whole fight." },
          { item: "Spirit Lifesteal", why: "Shocks and cloud ticks heal you, so you can stay in range." },
          { item: "Mystic Vulnerability", why: "Your constant spirit damage keeps the enemy's spirit resist down." },
          { item: "Superior Duration", why: "Longer Power Surge and longer item effects: the signature of this build." },
        ],
        late: [
          { item: "Escalating Exposure", why: "A long cloud stacks it high on everyone inside." },
          { item: "Unstoppable", why: "The answer to every stun that would end your cloud." },
          { item: "Debuff Reducer", why: "Slows and silences end sooner, so you get back to casting." },
        ],
      },
      situational: [
        { item: "Greater Expansion", why: "When enemies keep escaping the cloud's edge: a much bigger area for every ability." },
        { item: "Reactive Barrier", why: "Against teams with several stuns or silences: a barrier every time you're locked down." },
        { item: "Refresher", why: "Very late: a second Storm Cloud straight away in the fight that decides the game." },
      ],
      weakAgainst: [
        "Teams that fight around corners, where the cloud can't see them.",
        "Cursed Relic or Knockdown saved for the moment you start channeling.",
      ],
      coreItems: ["Greater Expansion", "Reactive Barrier", "Duration Extender", "Superior Duration", "Debuff Reducer"],
    },
    {
      id: "resist-shredder",
      name: "Resist shredder",
      idea: "Shoot to strip both resists, so your shocks, your cloud and your team's guns all hit harder.",
      why: [
        "Spirit Shredder and Spirit Rend lower spirit resist with every bullet, and every Power Surge shock is spirit damage.",
        "Bullet Resist Shredder turns your shocks into bullet resist loss, which helps your team's gunners.",
        "Toxic Bullets adds a max-health bleed and cuts healing, which wears down tanks that spirit damage alone can't.",
      ],
      howToPlay: [
        "Shoot whoever your team is focusing. Your debuffs raise everyone's damage, not just yours.",
        "Aim for heads: Spirit Rend lowers spirit resist further on headshots.",
        "Stay near your team. Spirit Shredder and Spirit Rend give your allies spirit lifesteal against your target too.",
      ],
      skillOrder: ["Power Surge", "Lightning Ball", "Static Charge", "Storm Cloud"],
      items: {
        laning: [
          { item: "Battle Vest", why: "Bullet resist and gun damage for a build that shoots a lot." },
          { item: "Extra Stamina", why: "An extra dash for spacing in lane, and more dash-jumps for Arcane Surge." },
          { item: "Arcane Surge", why: "Dash-jump into Power Surge for bonus duration and spirit power." },
        ],
        mid: [
          { item: "Spirit Shredder", why: "The first piece of the build: your bullets lower spirit resist for your shocks." },
          { item: "Enchanter's Emblem", why: "Spirit power and cooldowns while healthy." },
          { item: "Toxic Bullets", why: "A bleed on everyone you shoot, and less healing for them." },
        ],
        late: [
          { item: "Superior Duration", why: "Half of this group buys it: longer Power Surge and longer item effects." },
          { item: "Spirit Rend", why: "The upgrade of Spirit Shredder: more shred, more on headshots." },
          { item: "Escalating Exposure", why: "Spirit amp on top of shredded resist makes your cloud lethal." },
        ],
      },
      situational: [
        { item: "Bullet Resist Shredder", why: "When your team has strong gunners: your shocks lower bullet resist for them." },
        { item: "Unstoppable", why: "When their stuns keep ending your cloud." },
      ],
      weakAgainst: [
        "Short burst fights: the shred needs a few seconds of shooting to pay off.",
        "Divers: this version buys few defensive items.",
      ],
      coreItems: ["Spirit Shredder", "Spirit Rend", "Bullet Resist Shredder", "Toxic Bullets"],
    },
  ],
  mistakes: [
    {
      mistake: "Starting Storm Cloud on your own.",
      why: "Enemies just walk out of it or step behind a wall, and nobody follows up.",
      instead: "Cast it when your team is already fighting, so enemies must choose between the fight and the cloud.",
    },
    {
      mistake: "Holding Storm Cloud for the perfect five-hero cloud.",
      why: "It has a very long cooldown. A cloud on three heroes at an objective already wins that objective.",
      instead: "Use it in every big objective fight. Unused, it's wasted.",
    },
    {
      mistake: "Throwing Lightning Ball at a target standing next to a wall.",
      why: "The ball stops when it hits the world, so it dies early and does little damage.",
      instead: "Throw it down open lanes and streets, where it can travel through the whole group.",
    },
    {
      mistake: "Trading without Power Surge up.",
      why: "Most of your damage is the shocks, not the bullets.",
      instead: "Cast it before the first shot of every trade and every fight.",
    },
    {
      mistake: "Using Static Charge as an escape.",
      why: "The stun lands after about 3.5 seconds. A diver on top of you kills you first.",
      instead: "Charge divers as they approach, or walk back to your team before you're caught.",
    },
    {
      mistake: "Building pure gun.",
      why: "Power Surge, Lightning Ball and Storm Cloud all grow with spirit power. Pure gun leaves most of your kit weak.",
      instead: "Even the gun version buys spirit items, so the shocks stay strong.",
    },
    {
      mistake: "Joining every small skirmish in the mid game.",
      why: "Seven scales with items. Trading your farm for a fight you didn't need slows your whole build.",
      instead: "Farm camps and side lanes between objective fights, and group when there's a Guardian, Walker or Mid-Boss to take.",
    },
    {
      mistake: "Buying only damage.",
      why: "Every team focuses the hero channeling Storm Cloud. With no defensive item you die before it finishes.",
      instead: "By 25 minutes, own one answer: Unstoppable, Spirit Resilience or Reactive Barrier.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Kelvin",
        why: "Frozen Shelter is an impenetrable dome that heals his team, so your cloud loses its target. Wait it out, then cloud as it drops.",
      },
      {
        hero: "Dynamo",
        why: "Kinetic Pulse and Singularity can both stop your channel, and Rejuvenating Aurora heals through your damage. Cloud only after Singularity is used.",
      },
      {
        hero: "Baba",
        why: "Threadsap steals your spirit power and Baba's Brew can silence you mid-cloud. Stay out of her brew and buy Debuff Reducer early.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "He shoots from open high ground, right where your cloud can see him. Storm Cloud's bullet resist blunts his gun. Wait for Guided Owl, then cloud.",
      },
      {
        hero: "Wraith",
        why: "Her damage is mostly gun, which your channel's bullet resist cuts down. Telekinesis is her main way to stop your cloud: bait it first.",
      },
    ],
  },
  farming: [
    "Power Surge shocks bounce through a whole camp, so one cast clears a camp in a few bursts.",
    "Lightning Ball slows down on every trooper it touches: send it down the lane to clear a wave while you walk to the next camp.",
  ],
};
