import type { HeroGuide } from "../types";

export const haze: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Farm into a gun carry, then sneak in unseen and shred whoever you lock on to, or the whole team with Bullet Dance.",
  tldr: [
    "Lane: last-hit, poke with your gun and keep Sleep Dagger for a kill or an escape.",
    "After lane: farm hard, then join fights late from an angle nobody is watching, using Smoke Bomb.",
    "Your trick: Fixation stacks on one target, and headshots stack three times faster. Lock on and aim for the head.",
  ],
  abilities: {
    1: [
      "Use the sleep to walk into your best spot, behind the target or at their side, before you open fire.",
      "Throwing it doesn't break Smoke Bomb. Sleep the target from invisible, walk up, then start shooting.",
      "It's also your escape: sleep the diver who's on you and walk away.",
      "It doesn't interrupt channels. Don't count on it to stop an enemy ultimate.",
    ],
    2: [
      "Close enemies can still see you. Approach from far away and around corners, not straight down the lane.",
      "Shooting breaks it, but using items doesn't. Pop Slowing Hex or other actives while still hidden.",
      "The second upgrade gives two charges, so you can use one to get in and keep one to get out.",
      "The last upgrade dispels debuffs and gives bullet lifesteal, so recasting it mid-fight works as a cleanse and a heal.",
    ],
    3: [
      "Stacks only count on the target you're shooting. Switching targets restarts your damage, so finish one hero at a time.",
      "Stacks expire a few seconds after your last hit. Keep reloads short, which is one reason Active Reload is core.",
      "Sleep Dagger's second upgrade adds Fixation stacks, so the target wakes up already marked.",
      "The second upgrade doubles max stacks and makes them last longer, so you keep the damage between magazines.",
    ],
    4: [
      "You keep shooting nearby enemies with perfect accuracy. Get into the middle of their team before casting, not at the edge.",
      "You're vulnerable to stuns while dancing. Wait for the enemy's big stun to be used, or buy Unstoppable.",
      "Use it from Smoke Bomb: they don't see you coming, so their stuns aren't ready for you.",
      "The last upgrade cuts a big part of the cooldown and adds evasion. That's when Bullet Dance becomes an every-fight tool.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, at the range where your gun still hits.",
      goal: "Win last hits and orbs, then use your gun lead to farm faster.",
      do: [
        "Shoot the enemy hero in short bursts to build Fixation, then switch to last hits.",
        "Keep Sleep Dagger for when an enemy dives you or stands low near the wave.",
        "Shove the wave and clear nearby boxes and camps whenever the lane allows.",
      ],
      spike: "Active Reload and Swift Striker: your fire rate now wins most even trades.",
    },
    mid: {
      where: "Farming side lanes and camps, then arriving at fights from a flank.",
      goal: "Get to your big items fast and take picks on lone enemies.",
      do: [
        "Farm while your team holds, and join when they call a fight.",
        "Smoke into the side of a fight, sleep the carry, and kill them before the fight starts.",
        "Avoid being seen first. A Haze that gets spotted early is an easy target for stuns.",
      ],
      spike: "Bullet Dance unlocked plus Surge of Power or Fury Trance: you can now win a fight against two enemies.",
    },
    late: {
      where: "Behind or beside the enemy team, never in front of your own.",
      goal: "Delete the enemy carry, then turn the fight with Bullet Dance.",
      do: [
        "Wait for the enemy stuns to be used on your front line, then go.",
        "Smoke in, sleep the most dangerous enemy, then Bullet Dance into the group.",
        "Keep one Smoke charge to escape if the fight turns.",
      ],
      spike: "Ricochet, Spiritual Overflow or Unstoppable, depending on your build: Bullet Dance now kills a grouped team.",
    },
  },
  playstyles: [
    {
      id: "duelist",
      name: "Durable duelist",
      idea: "Buy health and anti-escape items so you can catch a single target and always win the 1v1.",
      why: [
        "Fixation makes Haze strongest against one target. Slowing Hex keeps that target from running away.",
        "Fortitude gives a lot of health and regen, so you can fight, step out, heal and fight again.",
        "Enduring Speed and Surge of Power keep you fast while shooting, so slows can't make you lose your target.",
      ],
      howToPlay: [
        "Look for heroes alone on side lanes and in the jungle.",
        "Hex them, then stay on them until they die. Don't switch targets.",
        "After a fight, back off out of combat for a few seconds so Fortitude regenerates you.",
      ],
      skillOrder: ["Sleep Dagger", "Fixation", "Smoke Bomb", "Bullet Dance"],
      items: {
        laning: [
          { item: "Rapid Rounds", why: "Fire rate, which means Fixation stacks faster." },
          { item: "Active Reload", why: "A perfect reload gives fire rate, lifesteal and speed. Almost every Haze buys it early." },
          { item: "Swift Striker", why: "More fire rate for the same reason." },
        ],
        mid: [
          { item: "Fortitude", why: "A big chunk of health and fast regen out of combat. The signature item of this build." },
          { item: "Slowing Hex", why: "Stops your target's dashes and movement abilities, so they can't escape your stacks." },
          { item: "Surge of Power", why: "Imbue it on Sleep Dagger: each throw gives you a burst of move speed to chase." },
          { item: "Enduring Speed", why: "Move speed and slow resist, so you stay on your target through their slows." },
        ],
        late: [
          { item: "Burst Fire", why: "Fire rate and move speed whenever you hit a hero, which you always do." },
          { item: "Unstoppable", why: "Bullet Dance can't be stopped by stuns while it's up." },
        ],
      },
      situational: [
        { item: "Weakening Headshot", why: "Headshots already build Fixation fast. This makes them strip bullet resist too." },
        { item: "Metal Skin", why: "Against gun carries who turn on you: a few seconds of bullet immunity." },
      ],
      weakAgainst: [
        "Teams that stay grouped and never give you a lone target.",
        "Bullet resist items like Metal Skin and Plated Armor.",
      ],
      coreItems: ["Fortitude", "Slowing Hex", "Weakening Headshot", "Active Reload", "Enduring Speed"],
    },
    {
      id: "teamfight-carry",
      name: "Teamfight gun carry",
      idea: "Build ammo, lifesteal and bounce damage, so Bullet Dance and your gun hit the whole team at once.",
      why: [
        "Ricochet carries your bullets and their effects to nearby enemies, which multiplies Bullet Dance damage.",
        "Titanic Magazine and Fury Trance keep you shooting longer before a reload.",
        "Bullet Lifesteal keeps you alive in the middle of their team.",
      ],
      howToPlay: [
        "Play for teamfights, not lone picks. Wait for enemies to group, then dance.",
        "Use your abilities first, then pop Fury Trance: it silences you while it's active.",
        "This build has less health than the duelist. Pick your entry carefully.",
      ],
      skillOrder: ["Sleep Dagger", "Fixation", "Smoke Bomb", "Bullet Dance"],
      items: {
        laning: [
          { item: "Rapid Rounds", why: "More fire rate, more Fixation stacks." },
          { item: "Active Reload", why: "Fire rate and lifesteal after every reload." },
          { item: "Extended Magazine", why: "More ammo to shoot through a whole trade." },
        ],
        mid: [
          { item: "Bullet Lifesteal", why: "Healing on every bullet, which you fire a lot of." },
          { item: "Fury Trance", why: "Fire rate, spirit resist and speed while shooting, on a short cooldown." },
          { item: "Titanic Magazine", why: "A huge magazine plus weapon damage." },
        ],
        late: [
          { item: "Ricochet", why: "Every bullet bounces to nearby enemies, so Bullet Dance hits even harder." },
          { item: "Lucky Shot", why: "Some bullets deal double damage, and you fire a lot of them." },
        ],
      },
      situational: [
        { item: "Bullet Resist Shredder", why: "Your spirit damage cuts their bullet resist, so your team's guns hit harder too." },
        { item: "Unstoppable", why: "If stuns keep stopping your Bullet Dance." },
      ],
      weakAgainst: [
        "Heavy anti-heal like Healbane and Toxic Bullets, which shuts off your lifesteal.",
        "Stuns and knockups that end Bullet Dance early.",
      ],
      coreItems: ["Fury Trance", "Titanic Magazine", "Bullet Lifesteal", "Ricochet", "Lucky Shot"],
    },
    {
      id: "tesla-hybrid",
      name: "Tesla hybrid",
      idea: "Add shocks, spirit damage and Capacitor to your gun, so every bullet does a bit of both.",
      why: [
        "Haze fires many bullets, so Tesla Bullets' chance to shock triggers constantly.",
        "Fixation's spirit damage, Tesla shocks and Sleep Dagger all trigger Bullet Resist Shredder.",
        "Spiritual Overflow charges up from shooting heroes, which Haze does all fight, and Capacitor stops runners.",
      ],
      howToPlay: [
        "Play like a normal Haze, but fights last longer and you sustain through them with spirit lifesteal.",
        "Open with Capacitor on the target who would escape, then shoot.",
        "Shocks jump between enemies, so groups are good targets, not just lone heroes.",
      ],
      skillOrder: ["Sleep Dagger", "Fixation", "Smoke Bomb", "Bullet Dance"],
      items: {
        laning: [
          { item: "Rapid Rounds", why: "Fire rate, the base of every Haze build." },
          { item: "Battle Vest", why: "Gun damage, fire rate and bullet resist while you stay healthy." },
          { item: "Enchanter's Emblem", why: "Spirit power and cooldowns while above 65% health, for a stronger Fixation proc and more daggers." },
        ],
        mid: [
          { item: "Tesla Bullets", why: "Your shots shock and jump. Nearly every hybrid Haze buys it." },
          { item: "Bullet Resist Shredder", why: "Your shocks and procs cut their bullet resist for your gun." },
          { item: "Capacitor", why: "A slowing shot that stops movement items, so your target stays in range." },
        ],
        late: [
          { item: "Spiritual Overflow", why: "Builds up while you shoot heroes: fire rate, spirit power and lifesteal." },
          { item: "Spirit Lifesteal", why: "Your shocks and procs heal you too." },
          { item: "Rapid Recharge", why: "More Smoke Bomb charges, so you can get in and out every fight." },
        ],
      },
      situational: [
        { item: "Surge of Power", why: "Almost every hybrid Haze adds it: imbue it on Sleep Dagger for spirit power and chase speed." },
        { item: "Spirit Resilience", why: "If spirit heroes burst you before Bullet Dance ends." },
      ],
      weakAgainst: [
        "Spirit resist on the enemy front line, which blunts half your damage.",
        "Short burst fights where your procs don't have time to add up.",
      ],
      coreItems: ["Enchanter's Emblem", "Spirit Lifesteal", "Spiritual Overflow", "Capacitor", "Tesla Bullets"],
    },
  ],
  mistakes: [
    {
      mistake: "Shooting a slept target with a single bullet.",
      why: "Damage wakes them, so one stray shot wastes the sleep.",
      instead: "Line up your burst first, then open with everything at once.",
    },
    {
      mistake: "Casting Bullet Dance at the edge of a fight.",
      why: "It only hits enemies near you, and the short duration is gone before you reach them.",
      instead: "Walk into the middle of their team, ideally from Smoke Bomb, then cast it.",
    },
    {
      mistake: "Dancing into an enemy with a stun ready.",
      why: "A stun ends your Bullet Dance and leaves you in the middle of their team.",
      instead: "Wait for their stuns to be used on someone else, or buy Unstoppable.",
    },
    {
      mistake: "Switching targets mid-fight.",
      why: "Fixation stacks are per target. A new target starts at zero.",
      instead: "Finish the hero you started on unless a much easier kill appears.",
    },
    {
      mistake: "Walking straight at enemies in Smoke Bomb.",
      why: "Close enemies see through it, so you lose the surprise.",
      instead: "Take a long route around corners and approach from behind.",
    },
    {
      mistake: "Shooting while still invisible far away.",
      why: "Attacking breaks the smoke and gives you away before you're in range.",
      instead: "Get close first, then open fire.",
    },
    {
      mistake: "Fighting with your team instead of after them.",
      why: "If you're the first target they see, their stuns and burst all land on you.",
      instead: "Let your front line start the fight, then arrive from a different angle.",
    },
    {
      mistake: "Grouping too early.",
      why: "Haze needs items more than most heroes, and standing with the team doesn't get you souls.",
      instead: "Farm side lanes and camps until your team needs you for an objective or fight.",
    },
    {
      mistake: "Spending both Smoke Bomb charges to get in.",
      why: "You have no way out when the fight turns.",
      instead: "Keep one charge to escape.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Dynamo",
        why: "Singularity pulls and holds you in place, ending your Bullet Dance. Wait for him to use it before you dance.",
      },
      {
        hero: "Bebop",
        why: "Grapple Arm pulls you out of smoke into his team, and Exploding Uppercut knocks you away. Stay out of his hook range until it's used.",
      },
    ],
    easy: [
      {
        hero: "Shiv",
        why: "He has to walk into your fire to use his knives and shotgun. Sleep him on the way in, then shoot from range while Fixation stacks.",
      },
      {
        hero: "Grey Talon",
        why: "Fragile and slow to escape. Smoke up to him, sleep him, and he dies before Rain of Arrows lifts him away.",
      },
    ],
  },
};
