import type { HeroGuide } from "../types";

export const yamato: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Dive the enemy who is alone or out of position, cut them down with a burst of slashes, and heal through the fight.",
  tldr: [
    "Lane: trade up close with melee and Crimson Slash, which heals you every time it hits a hero.",
    "After lane: hunt lone heroes with Flying Slash, then rotate to the next fight.",
    "Your trick: Shadow Transformation refreshes all your abilities. Spend your whole combo first, then transform and do it again.",
  ],
  abilities: {
    1: [
      "It's a long line, about 22m, not a melee swing. Line it up through several enemies or poke from range.",
      "You take much less bullet damage while charging, so you can charge it while being shot.",
      "Press it again to release early. A half-charged slash that hits beats a full charge they walked away from.",
      "Max it first. The last upgrade adds a lot of damage and range, and it's the hit Tankbuster and Mystic Burst love.",
    ],
    2: [
      "It only pulls you to an enemy, so it's an engage, not an escape. Before the last upgrade it can't take you to an ally.",
      "You slow the target when you land, so follow up right away with Crimson Slash and heavy melee.",
      "High-rank Yamatos take its first two upgrades early: a much shorter cooldown and a spirit power buff when you land.",
    ],
    3: [
      "Only hitting a hero heals you. Save it for a trade, not for troopers.",
      "It cuts enemy fire rate, so cast it as soon as a gun carry turns on you.",
      "Its first upgrade boosts your melee damage after a hit. Slash first, then heavy melee.",
    ],
    4: [
      "The first 1.5 seconds you're invincible. Use them to dodge a big ultimate or burst.",
      "All your abilities refresh and cast 60% faster. Use your whole combo before you transform, so you get a second one.",
      "Each kill during it heals you and makes it last longer. Go for the lowest enemy first.",
      "When it ends, your resist goes back to normal. Plan your exit before the timer runs out.",
    ],
  },
  phases: {
    laning: {
      where: "Close to the enemy, at the front edge of your troopers.",
      goal: "Win short trades and take a kill when the enemy is low.",
      do: [
        "Shoot an enemy hero whenever Restorative Shot is up. Healing from heroes is much bigger than from troopers.",
        "Hit the wave and a hero in one Power Slash line when they stand together.",
        "Trade when Crimson Slash is ready, then back off while it's on cooldown.",
      ],
      spike: "Flying Slash's cooldown upgrade plus Spirit Strike: you can dive every few seconds with a melee hit that strips spirit resist.",
    },
    mid: {
      where: "Flanks and side lanes, next to where the enemy farms alone.",
      goal: "Pick off isolated heroes, then push the lane they left.",
      do: [
        "Watch the minimap for a lone enemy, then come from an angle they don't see.",
        "Open with Power Slash from range, then Flying Slash in to finish.",
        "Join teamfights late, after the enemy has used their stuns on someone else.",
      ],
      spike: "Shadow Transformation unlocked plus Spirit Snatch: two full combos in every fight.",
    },
    late: {
      where: "On the side of a fight, near the enemy backline.",
      goal: "Kill the enemy carry or support before they can react.",
      do: [
        "Wait for your frontline to start. Dive the backline once their eyes are on your tank.",
        "Transform during the fight, not before it, so your refreshed abilities hit fresh targets.",
        "Don't fight 1v3. Back off and wait for the next fight if your dive didn't get a kill.",
      ],
      spike: "Boundless Spirit or Berserker, depending on your build. Shadow Transformation's last upgrade also adds duration and resist.",
    },
  },
  playstyles: [
    {
      id: "melee-spirit",
      name: "Melee spirit brawler",
      idea: "Stay in melee range and let melee procs, Torment Pulse and spirit lifesteal kill and heal you at the same time.",
      why: [
        "Spirit Strike and Spirit Snatch add spirit damage to your melee, and Crimson Slash already boosts melee damage.",
        "Torment Pulse damages the two closest enemies all the time, and Yamato is always closest.",
        "Tankbuster adds damage to any big hit, and a charged Power Slash is a big hit.",
      ],
      howToPlay: [
        "Stick to one target. Every second in melee range is damage from Torment Pulse and healing from lifesteal.",
        "Weave heavy melee between abilities. Your items reward melee hits, not shooting.",
        "Fight through the enemy instead of hit-and-run. This build heals as long as it deals damage.",
      ],
      skillOrder: ["Power Slash", "Crimson Slash", "Shadow Transformation", "Flying Slash"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Heals you on the melee hit that follows every Flying Slash." },
          { item: "Spirit Strike", why: "Extra spirit damage on melee and lower spirit resist before your slashes." },
          { item: "Stalker", why: "Close-range wounds and speed to chase whoever runs from your melee." },
        ],
        mid: [
          { item: "Spirit Snatch", why: "Melee steals spirit power and spirit resist, so every brawl makes you stronger." },
          { item: "Healbane", why: "Your slashes cut enemy healing, and you heal when they die under it." },
          { item: "Torment Pulse", why: "Constant damage to the two closest enemies, plus melee resist for brawls." },
        ],
        late: [
          { item: "Tankbuster", why: "Bonus damage on your charged slash, based on the target's current health." },
          { item: "Boundless Spirit", why: "Raw spirit power for every slash and pulse." },
          { item: "Mystic Reverb", why: "Imbue it on Power Slash: lifesteal, a slow and a second hit on nearby enemies." },
        ],
      },
      situational: [
        { item: "Spirit Lifesteal", why: "Mid game, when trades still leave you low: all that spirit damage heals you." },
        { item: "Improved Spirit", why: "A cheap spirit power step before Boundless Spirit." },
        { item: "Bullet Resilience", why: "Against gun carries who melt you when your ultimate is down." },
      ],
      weakAgainst: [
        "Kiting heroes who never let you stay in melee range.",
        "Knockbacks and stuns that push you out of Torment Pulse range.",
      ],
      coreItems: ["Torment Pulse", "Tankbuster", "Improved Spirit", "Mystic Reverb", "Spirit Lifesteal"],
    },
    {
      id: "spirit-burst",
      name: "Spirit slash burst",
      idea: "Burst from mid range with Power Slash and ice blasts, and heal off your spirit damage.",
      why: [
        "Power Slash reaches 22m, so with enough spirit power you can kill without walking into melee.",
        "Cold Front and later Arctic Blast slow and freeze, so your next slash can't miss.",
        "Spirit Lifesteal and Healing Booster turn Crimson Slash and every spirit hit into a large heal.",
      ],
      howToPlay: [
        "Start fights at range: ice blast, then Power Slash on the slowed target.",
        "Use Flying Slash only to finish. You don't need to be in melee for most of your damage.",
        "Spirit Shredder lets your gun lower their spirit resist. Shoot them before you slash.",
      ],
      skillOrder: ["Power Slash", "Crimson Slash", "Shadow Transformation", "Flying Slash"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you off one bullet on a hero, so you can stay in lane." },
          { item: "Spirit Strike", why: "Your first melee lowers spirit resist before the slashes land." },
          { item: "Cold Front", why: "Slows everyone near you, so the charged Power Slash can't be dodged." },
        ],
        mid: [
          { item: "Spirit Lifesteal", why: "Every slash and ice blast heals you." },
          { item: "Healing Booster", why: "Bigger heals from Crimson Slash, lifesteal and Restorative Shot." },
          { item: "Healbane", why: "Cuts enemy healing with every slash. Nine in ten of these Yamatos buy it." },
          { item: "Spirit Shredder", why: "Your bullets lower their spirit resist before you slash." },
        ],
        late: [
          { item: "Boundless Spirit", why: "Raw spirit power. Your whole damage scales with it." },
          { item: "Arctic Blast", why: "The upgrade of Cold Front: more damage, a short freeze, and a bigger area." },
          { item: "Tankbuster", why: "Extra damage on every charged slash, even into tanks." },
        ],
      },
      situational: [
        { item: "Mystic Burst", why: "A cheap bonus hit on your big slashes if you're short on souls." },
        { item: "Superior Cooldown", why: "Late, when you want more slashes per fight." },
        { item: "Refresher", why: "Late luxury: a full reset for a third round of slashes." },
      ],
      weakAgainst: [
        "Spirit resist and Spellbreaker-style items on the enemy frontline.",
        "Divers who reach you before your ice blast is ready.",
      ],
      coreItems: ["Spirit Shredder", "Healing Booster", "Arctic Blast", "Boundless Spirit", "Cold Front"],
    },
    {
      id: "gun-bruiser",
      name: "Gun and melee bruiser",
      idea: "Build close-range gun damage and melee healing, and use your slashes to set up shots.",
      why: [
        "Your slashes deal spirit damage, which keeps Bullet Resist Shredder active on everyone you hit.",
        "Hunter's Aura cuts nearby enemies' bullet resist and fire rate, doubled against a lone hero, who is exactly who Yamato hunts.",
        "Berserker grows as you take damage, and Yamato is always in the middle of the fight.",
      ],
      howToPlay: [
        "Slash first, then shoot. The spirit hit turns on the bullet resist shred for your gun.",
        "Fight inside 15m, where Close Quarters and Hunter's Aura work.",
        "Use Express Shot as your opening gun hit after Flying Slash lands.",
      ],
      skillOrder: ["Power Slash", "Crimson Slash", "Shadow Transformation", "Flying Slash"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Almost every Yamato on this build buys it by minute 2." },
          { item: "Close Quarters", why: "More gun damage at the range you fight at anyway." },
          { item: "Stalker", why: "Wounds and reveals the hero you dive, and speeds up your chase." },
        ],
        mid: [
          { item: "Lifestrike", why: "Each melee slows and heals you. Your dives end in melee anyway." },
          { item: "Bullet Resist Shredder", why: "Your slashes strip bullet resist, so your gun hits harder." },
          { item: "Recharging Rush", why: "More ammo and gun damage. Once Flying Slash has its extra charge, big gun hits refill it." },
        ],
        late: [
          { item: "Hunter's Aura", why: "Lower bullet resist and fire rate on everyone near you." },
          { item: "Berserker", why: "More weapon damage the longer you're in the fight." },
          { item: "Express Shot", why: "A double shot with big bonus damage to open every gun burst." },
        ],
      },
      situational: [
        { item: "Spirit Resilience", why: "Against casters who burst you once your ultimate ends." },
        { item: "Spirit Snatch", why: "If you still trade lots of melee: steals spirit resist and power." },
        { item: "Refresher", why: "Very late: a second Shadow Transformation in the same fight." },
      ],
      weakAgainst: [
        "Bullet armor like Metal Skin and Plated Armor on the hero you dive.",
        "Long-range heroes who never let you reach Close Quarters range.",
      ],
      coreItems: ["Bullet Resist Shredder", "Berserker", "Express Shot", "Recharging Rush", "Hunter's Aura"],
    },
  ],
  mistakes: [
    {
      mistake: "Transforming with all your abilities still up.",
      why: "The refresh is wasted, and you lose your second combo.",
      instead: "Use your whole combo first, then transform to reset it.",
    },
    {
      mistake: "Expecting Flying Slash to save you.",
      why: "It only pulls you toward enemies until its last upgrade.",
      instead: "Plan your exit before you dive, and leave while you still have health.",
    },
    {
      mistake: "Staying in after Shadow Transformation ends.",
      why: "Your big resists vanish, and you're a melee hero deep in their team.",
      instead: "Leave just before it ends, unless a kill is about to extend it.",
    },
    {
      mistake: "Always waiting for a full Power Slash.",
      why: "Targets walk out of the line while you charge.",
      instead: "Release early when they're about to escape. Partial damage is better than none.",
    },
    {
      mistake: "Only using Power Slash in melee range.",
      why: "It reaches about 22m, so you're giving up free damage before you dive.",
      instead: "Poke with it from range, or line it up through two enemies.",
    },
    {
      mistake: "Wasting Crimson Slash on troopers.",
      why: "It only heals you when it hits a hero, and you need it for the next trade.",
      instead: "Save it for heroes, especially a gun carry shooting at you.",
    },
    {
      mistake: "Shooting from range instead of meleeing.",
      why: "Spirit Strike, Spirit Snatch, Melee Lifesteal and Lifestrike all need melee hits.",
      instead: "After Flying Slash lands, heavy melee before anything else.",
    },
    {
      mistake: "Heavy melee into an enemy waiting to parry.",
      why: "A parried heavy melee stuns you, right in their team.",
      instead: "Light melee to bait the parry, or wait until they've used it.",
    },
    {
      mistake: "Diving into a full enemy team.",
      why: "Yamato kills one hero at a time. Five enemies stun her before the combo ends.",
      instead: "Dive the hero at the edge, or wait for their crowd control to be used.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Dynamo",
        why: "Singularity stuns and pulls you, and Kinetic Pulse knocks you up out of a charge. Bait Singularity first, or transform: its status immunity stops the stun.",
      },
      {
        hero: "Lady Geist",
        why: "Soul Exchange swaps her low health for your full health after you dive. Healbane cuts her Life Drain. Finish her from range with Power Slash.",
      },
      {
        hero: "Viscous",
        why: "The Cube saves whoever you dive, and Goo Ball stuns you on landing. Don't waste Power Slash into a cube: wait for it to end.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "Fragile, and Flying Slash reaches him on ledges. Dive him once Rain of Arrows is used.",
      },
      {
        hero: "Pocket",
        why: "Fragile up close. When he hides in his suitcase, charge Power Slash next to it and hit him as he comes out.",
      },
      {
        hero: "Wraith",
        why: "Fragile gun hero. Crimson Slash cuts her fire rate right when Full Auto starts. Dive her after Project Mind is used.",
      },
    ],
  },
};
