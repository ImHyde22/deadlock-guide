import type { HeroGuide } from "./types";

// Reference guide: every other hero guide follows this shape and tone.
// Stats, item paths and build win rates on the page come from live data; this file is the advice layer.
export const rem: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Ride your best teammate, keep them alive, and let your Helpers farm and push the map for you.",
  tldr: [
    "Lane: poke with Pillow Toss and send Helpers to your troopers to win the wave.",
    "After lane: Tag Along on whoever is fighting, and keep Helpers busy on boxes, Sinner's and empty lanes.",
    "Naptime sees through walls. Cast it on a grouped team from cover, then call it.",
  ],
  abilities: {
    1: [
      "Your laning poke. Every hit cuts your other cooldowns, so throw it whenever it's up.",
      "The knockback is a peel tool: shove a diver off your carry or an enemy off a ledge.",
      "Extra Charge gives you a second pillow. Almost every high-rank Rem buys it in lane.",
    ],
    2: [
      "Jump on whoever is fighting. The burst heal scales with their missing health, so it's biggest when they're low.",
      "While attached, your items and self-casts land on your ally: your Guardian Ward or Divine Barrier is now theirs.",
      "Hop between allies to heal each one once. A stunning ultimate knocks you off, so hop away before it lands.",
      "It also drops the Soul Urn if you're carrying it. Walk the Urn, don't Tag Along with it.",
    ],
    3: [
      "Helpers can break boxes, hit Sinner's Sacrifice, grab soul bags and buy from shops while you're somewhere else.",
      "On a trooper, a Helper heals it and boosts its damage and resists. A boosted wave pushes a lane on its own.",
      "If no hero is near that wave, the souls from those kills are split with your whole team.",
      "On an ally: a short burst of spirit resist and move speed, for an escape or an engage.",
    ],
    4: [
      "A channel: you stare forward for about 2 seconds, then everyone in the gaze falls asleep.",
      "The gaze goes through walls and floors. Cast from cover, where they can't shoot you.",
      "During the gaze they can't dash or use movement abilities. Damage wakes them, so line up one big hit, not chip damage.",
    ],
  },
  phases: {
    laning: {
      where: "In your lane, behind your own troopers, close enough to your partner to Tag Along.",
      goal: "Secure your orbs, keep your partner healthy, and win the wave with Helpers.",
      do: [
        "Shoot your own floating orbs first, deny theirs when it's free.",
        "Throw Pillow Toss at whoever steps up. Each hit refunds your other cooldowns.",
        "Keep one Helper on a trooper and send the others to nearby crates from 3:00.",
      ],
      spike: "Extra Charge (two pillows) and your first point in Tag Along.",
    },
    mid: {
      where: "Next to your strongest teammate, moving with them.",
      goal: "Win small fights, take Guardians and Walkers, and keep your Helpers earning.",
      do: [
        "Tag Along on whoever is fighting and use your defensive items through them.",
        "From 8:00, send Helpers to Sinner's Sacrifice: they always hit the jackpot and take no damage.",
        "Push an empty lane with a Helper on its troopers before you group for the Urn or Mid-Boss.",
      ],
      spike: "Naptime unlocked plus Guardian Ward or Healing Booster to share through Tag Along.",
    },
    late: {
      where: "Glued to your carry in every fight, behind a wall when you can.",
      goal: "Keep your carry alive and put the enemy team to sleep before they engage.",
      do: [
        "Stay attached in fights. Save Divine Barrier for the moment your carry gets focused.",
        "Look for Naptime on two or more enemies from behind cover, then call the follow-up.",
        "After a won fight, Helpers on the troopers turn your push into Super Trooper pressure.",
      ],
      spike: "Divine Barrier, and a cooldown item so Tag Along and Naptime come back mid-fight.",
    },
  },
  playstyles: [
    {
      id: "support",
      name: "Lockdown support",
      idea: "Stay on your carry, keep them alive, and shut down the enemy who dives them.",
      why: [
        "Tag Along already delivers your items to an ally, so every barrier and heal you buy is a second life for your carry.",
        "Rem is small and fragile alone. This build never asks you to fight alone.",
        "Slowing Hex and Cursed Relic answer the divers who would otherwise kill your carry in one rotation.",
      ],
      howToPlay: [
        "Pick your carry before the fight starts and stay on them.",
        "Watch the enemy assassin, not the enemy tank. Your Hex and Relic are for whoever jumps your ally.",
        "Your damage doesn't matter. A saved carry is worth more than any kill.",
      ],
      skillOrder: ["Tag Along", "Lil Helpers", "Naptime", "Pillow Toss"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Rem's bubble gun is slow. Faster bullets make orbs and pokes land." },
          { item: "Extra Charge", why: "A second pillow means twice the poke and twice the cooldown refunds." },
          { item: "Grit", why: "Cheap durability so the enemy lane can't bully you off your partner." },
        ],
        mid: [
          { item: "Healing Booster", why: "Tag Along's heal is your main job, and this makes all of it bigger." },
          { item: "Guardian Ward", why: "A barrier you cast on your ally while riding them. Buy it before your first big fight." },
          { item: "Slowing Hex", why: "Stops a diver from reaching your carry, or from escaping your team." },
        ],
        late: [
          { item: "Divine Barrier", why: "Cleanses debuffs and shields your carry. Your most important button late." },
          { item: "Cursed Relic", why: "Silences, disarms and blocks items on the enemy carry for a whole fight window." },
          { item: "Echo Shard", why: "Resets Tag Along, so you can heal again right away in a long fight." },
        ],
      },
      situational: [
        { item: "Healbane", why: "If the enemy has a healer, your pillow damage cuts their healing." },
        { item: "Dispel Magic", why: "Against heavy crowd control: cleanses and heals, and works through Tag Along." },
      ],
      weakAgainst: [
        "Burst that kills your carry before your heal lands.",
        "Teams that ignore your carry and dive you while you're unattached.",
      ],
      coreItems: ["Slowing Hex", "Cursed Relic", "Echo Shard", "Divine Barrier", "Healing Booster"],
    },
    {
      id: "cooldowns",
      name: "Cooldown engine",
      idea: "Shrink every cooldown so Tag Along, Naptime and your items come back again and again.",
      why: [
        "Rem's value is in how often he can heal, sleep and peel. Cooldown reduction multiplies all three.",
        "Superior Duration makes Tag Along, Helpers and Naptime last longer for the same cast.",
        "Trophy Collector rewards assists, and Rem gets a lot of them by riding the team's damage dealer.",
      ],
      howToPlay: [
        "Play for long fights. Your second and third Tag Along are where this build wins.",
        "Use abilities early and often. Holding them wastes the cooldown you paid for.",
        "Rotate between allies instead of staying on one when everyone is taking damage.",
      ],
      skillOrder: ["Tag Along", "Lil Helpers", "Naptime", "Pillow Toss"],
      items: {
        laning: [
          { item: "Extra Charge", why: "Two pillows in lane, still the standard first buy." },
          { item: "Sprint Boots", why: "Rem walks a lot between lanes and allies. This gets you there." },
          { item: "Trophy Collector", why: "Every assist adds souls and stats. Rem assists in almost every kill." },
        ],
        mid: [
          { item: "Guardian Ward", why: "A barrier to pass through Tag Along, cheap and on a short cooldown." },
          { item: "Compress Cooldown", why: "Imbue it on Tag Along so your main heal comes back much sooner." },
          { item: "Healing Booster", why: "More healing from every Tag Along you cast." },
        ],
        late: [
          { item: "Superior Cooldown", why: "The core of the build: every ability back faster." },
          { item: "Superior Duration", why: "Tag Along, Helpers and Naptime all last longer." },
          { item: "Transcendent Cooldown", why: "The late upgrade once you have souls to spare: items come back faster too." },
        ],
      },
      situational: [
        { item: "Cursed Relic", why: "When one enemy carry decides fights, lock them out." },
        { item: "Divine Barrier", why: "When your carry keeps dying to crowd control." },
      ],
      weakAgainst: [
        "Short, explosive fights that end before your cooldowns matter.",
        "Being caught alone: this build has no extra survivability of its own.",
      ],
      coreItems: ["Superior Cooldown", "Compress Cooldown", "Superior Duration", "Trophy Collector", "Transcendent Cooldown"],
    },
    {
      id: "pillow",
      name: "Pillow fighter",
      idea: "Turn Pillow Toss into real damage: more charges, faster recharge, and burst on every hit.",
      why: [
        "Pillow Toss hits hard, knocks back and refunds your other cooldowns, so more pillows means more of everything.",
        "Rapid Recharge and Extra Charge stack charges, so you can throw several pillows in one fight.",
        "Mystic Burst and Tankbuster add bonus damage to a big hit, which a pillow is.",
      ],
      howToPlay: [
        "You still ride allies, but you hop off to throw pillows when an enemy is low or isolated.",
        "Aim for the backline carry. Knocking them out of position is as good as the damage.",
        "Keep Tag Along for emergencies. Your damage is the point of this build.",
      ],
      skillOrder: ["Tag Along", "Lil Helpers", "Naptime", "Pillow Toss"],
      items: {
        laning: [
          { item: "Extra Charge", why: "The first step of the build: two pillows." },
          { item: "Mystic Burst", why: "Bonus damage on your next big hit, and a pillow is a big hit." },
          { item: "Extra Spirit", why: "Pillow damage scales with spirit power, and this upgrades into Improved Spirit." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "More charges, faster. Three in four high-rank pillow Rems buy it." },
          { item: "Improved Spirit", why: "Raw spirit power for every pillow." },
          { item: "Tankbuster", why: "Bonus damage based on the target's health, so tanks can't ignore you." },
        ],
        late: [
          { item: "Mystic Reverb", why: "Imbue it on Pillow Toss: lifesteal, a slow and an extra hit." },
          { item: "Boundless Spirit", why: "A large spirit power boost once the build is complete." },
          { item: "Divine Barrier", why: "Still your best save for the carry you ride." },
        ],
      },
      situational: [
        { item: "Spirit Burn", why: "Against healers and tanks: your pillow hits trigger an extra burn." },
        { item: "Greater Expansion", why: "Bigger pillow and Naptime areas if you keep missing." },
      ],
      weakAgainst: [
        "High spirit resist on the enemy carry.",
        "Teams that dive your carry while you're off throwing pillows.",
      ],
      coreItems: ["Rapid Recharge", "Mystic Reverb", "Tankbuster", "Boundless Spirit", "Mystic Burst"],
    },
  ],
  mistakes: [
    {
      mistake: "Fighting on your own.",
      why: "Without an ally to ride, Rem is a small, slow target with low health.",
      instead: "Move with a teammate and only leave them to throw a pillow or send Helpers.",
    },
    {
      mistake: "Leaving Helpers idle.",
      why: "They're free souls and free lane pressure every minute of the match.",
      instead: "Always have every Helper on a job: a trooper, a box route, a Sinner's or a soul bag.",
    },
    {
      mistake: "Casting Naptime in the open.",
      why: "You're channeling for about 2 seconds and easy to shoot, and the gaze goes through walls anyway.",
      instead: "Find cover first, then cast through the wall.",
    },
    {
      mistake: "Waking up Naptime targets with chip damage.",
      why: "Damage ends the sleep, so one stray bullet wastes your ultimate.",
      instead: "Call the sleep out loud and have one teammate open with their biggest hit.",
    },
    {
      mistake: "Hitting Sinner's Sacrifice yourself.",
      why: "Each hit costs you health, and the machine can be dangerous at low health.",
      instead: "Send a Helper: they always hit the jackpot and take no retaliation.",
    },
    {
      mistake: "Riding the tank instead of the carry.",
      why: "The tank is built to survive without you. Your heal does more on the hero dealing the damage.",
      instead: "Attach to the teammate the enemy is trying to kill, usually your gun or spirit carry.",
    },
    {
      mistake: "Using Tag Along while carrying the Soul Urn.",
      why: "Tag Along makes you drop the Urn.",
      instead: "Walk the Urn to the pad, or pass the job to a sturdier teammate.",
    },
  ],
  farming: [
    "Helpers can break boxes, hit Sinner's Sacrifice for guaranteed jackpots, grab soul bags and buy items from non-base shops.",
    "Rem can travel through tunnel vents, which makes cross-map box routes quick.",
  ],
};
