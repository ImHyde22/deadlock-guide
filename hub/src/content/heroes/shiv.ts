import type { HeroGuide } from "../types";

export const shiv: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Bleed a target down from range, dash in to finish the fight up close, and execute whoever drops low.",
  tldr: [
    "Lane: poke with Serrated Knives, then trade with your shotgun only when the bleed is already stacked.",
    "After lane: gank side lanes and hunt low heroes. Every kill can reset Killing Blow.",
    "Your trick: rage only fills from damage to heroes. Hit a hero first, so you start the fight at full rage.",
  ],
  abilities: {
    1: [
      "Land several knives on the same hero. Each hit adds a stack and resets the timer, so spread-out throws waste the ramp.",
      "Throw them before you go in, from 15 to 20 meters, then follow up while the target is slowed and bleeding.",
      "At full rage each knife also deals part of the target's current health. That's how Shiv hurts tanks.",
      "Max it first: the second upgrade doubles your charges, and the third makes the bleed scale with spirit.",
    ],
    2: [
      "Your gap closer and your only escape. Use it to start a fight only when Killing Blow or a second dash can cover the retreat.",
      "Dash through the target, not into them. You end up behind them, and they have to turn around to shoot back.",
      "Each hit lowers spirit resist and stacks, so knives, Killing Blow and spirit items all hit harder after it.",
      "The last upgrade refunds 2 seconds of cooldown per hero hit. Dash through a group to get it back much sooner.",
    ],
    3: [
      "It makes you hard to burst, not hard to kill. Use the delay to finish your combo before the damage lands.",
      "Press it right after a big hit lands. It erases part of the damage still queued up, and the second upgrade erases much more.",
      "Healing, lifesteal and Restorative Shot outpace the delayed damage. Anti-heal on you is what makes it lethal.",
    ],
    4: [
      "Only cast on a target already under the threshold. Above it, the leap only deals damage and the cooldown is longer.",
      "A kill lets you recast for 12 seconds. In a fight, chain it onto the next low hero.",
      "Rage builds from bullets, spirit damage and especially melee on heroes. A heavy melee fills a big chunk at once.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, close enough to throw knives at the enemy who steps up.",
      goal: "Keep the enemy low with bleed, then turn their low health into a kill once your dash is up.",
      do: [
        "Throw knives when the enemy goes for a last hit. They either take the bleed or give up the souls.",
        "Melee the last hit on troopers when you're close: it gives souls at once and can't be denied.",
        "Fight near your Guardian when you're low: the delayed damage keeps ticking after you back off.",
      ],
      spike: "Cold Front or Battle Vest plus two points in Serrated Knives: your bleed trades now win lane.",
    },
    mid: {
      where: "Side lanes and the jungle paths between them, looking for heroes alone.",
      goal: "Catch lone heroes, kill them, and take the Guardian or Walker they were protecting.",
      do: [
        "Open from behind with knives, then dash through and shotgun at point-blank range.",
        "Track whose health bar is low across the map. A Killing Blow on a fleeing hero is a free kill.",
        "Contest the Soul Urn from the side: knives on the carrier, then dash in when the escort looks away.",
      ],
      spike: "Decay at about 14 minutes, or Escalating Exposure on the spirit build: now one target melts without help.",
    },
    late: {
      where: "Flanking the enemy team, off to the side of your frontline.",
      goal: "Enter after the first stuns are used, chop through the backline and chain Killing Blows.",
      do: [
        "Wait for your frontline to land the first engage. Then dash in behind the enemy carry.",
        "Throw knives on every enemy you can reach before you commit, so every low hero becomes a target.",
        "Keep Killing Blow for the cleanup. Using it first wastes the reset and leaves you no way out.",
      ],
      spike: "Arctic Blast or Superior Cooldown: one more freeze or one more dash per fight.",
    },
  },
  playstyles: [
    {
      id: "shotgun-brawler",
      name: "Shotgun brawler",
      idea: "Fight up close with your shotgun, slow enemies with ice, and keep them from healing until the execute.",
      why: [
        "Close Quarters and Hunter's Aura fit a shotgun that loses damage past 20 meters, and Slice and Dice puts you right on top of the target.",
        "Cold Front, then Arctic Blast, stop a target running away after your dash, which is when Shiv loses kills.",
        "Decay and the knife bleed both shave health over time, so the target drifts under the Killing Blow threshold even while fleeing.",
      ],
      howToPlay: [
        "Knives, dash in, Cold Front point-blank, then empty your clip. That's your full rotation.",
        "Fight duels and small fights in the mid game. Hunter's Aura is doubled against one enemy.",
        "Late, hold Arctic Blast for the moment two or more enemies stand together near your frontline.",
      ],
      skillOrder: ["Serrated Knives", "Killing Blow", "Bloodletting", "Slice and Dice"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you off hero hits, which offsets the damage Bloodletting delays." },
          { item: "Close Quarters", why: "Your shotgun lives at point-blank range anyway. Almost every high-rank Shiv buys it." },
          { item: "Cold Front", why: "A slow right after your dash, so the target can't walk out of shotgun range." },
          { item: "Battle Vest", why: "More gun damage and bullet resist while you're healthy, which trading with knives keeps you." },
        ],
        mid: [
          { item: "Decay", why: "Bleeds current health and halves enemy healing. Your knives keep the target from recovering." },
          { item: "Dispel Magic", why: "Cleanses the slows and anti-heal that enemies use to stop a diving Shiv." },
          { item: "Hunter's Aura", why: "Strips bullet resist from everyone near you. Shiv is always near them." },
        ],
        late: [
          { item: "Express Shot", why: "A double shot every few seconds. At shotgun range that's a huge burst before the execute." },
          { item: "Arctic Blast", why: "Freezes everyone around you after your dash, so the whole backline is stuck in range." },
          { item: "Spirit Resilience", why: "Extra spirit resist when you drop low, where casters usually finish a diving Shiv." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers early: your knife bleed applies it constantly, before you can afford Decay." },
        { item: "High-Velocity Rounds", why: "Cheap gun damage that later builds into Express Shot." },
        { item: "Berserker", why: "Very late, when you're full on items: you soak damage anyway, so it stacks fast." },
      ],
      weakAgainst: [
        "Teams that kite backwards and poke you while your dash is on cooldown.",
        "Stuns that catch you mid-dash, when Bloodletting can't save you from a full burst.",
      ],
      coreItems: ["Express Shot", "Hunter's Aura", "Arctic Blast", "Cold Front", "Decay"],
    },
    {
      id: "knife-bleed",
      name: "Knife bleed caster",
      idea: "Turn Serrated Knives into your main damage: stack bleed from range, shred spirit resist and dash far more often.",
      why: [
        "The last knife upgrade adds spirit scaling to the bleed, so every point of spirit makes each stack hurt more.",
        "Slice and Dice, Mystic Vulnerability and Escalating Exposure all cut spirit resist, so the bleed and Killing Blow ramp together.",
        "Cooldown items mean more knife charges and more dashes, and the dash refund on hero hits stacks with them.",
      ],
      howToPlay: [
        "Play a bit further back than the gun build. Stack knives on the closest enemy, then dash in when they're bleeding hard.",
        "Use Extra Charge and the second knife upgrade to keep several knives ready for every fight.",
        "Torment Pulse damages the two nearest enemies all the time, so stand close after the dash and let it tick.",
      ],
      skillOrder: ["Serrated Knives", "Killing Blow", "Bloodletting", "Slice and Dice"],
      items: {
        laning: [
          { item: "Extra Charge", why: "One more knife per cycle, which means one more bleed stack in every trade." },
          { item: "Mystic Burst", why: "Killing Blow and the upgraded dash hit hard enough to trigger its bonus damage." },
          { item: "Restorative Shot", why: "Cheap sustain to cover the health Bloodletting drains after trades." },
        ],
        mid: [
          { item: "Healbane", why: "The bleed ticks constantly, so the anti-heal never falls off your target." },
          { item: "Enchanter's Emblem", why: "Spirit and cooldown while you're healthy: you stay healthy by poking from range." },
          { item: "Mystic Vulnerability", why: "Each bleed tick strips more spirit resist on top of your dash debuff." },
          { item: "Spirit Lifesteal", why: "Every bleed tick heals you, which pays off the damage you defer." },
        ],
        late: [
          { item: "Compress Cooldown", why: "Imbue it on Slice and Dice or Serrated Knives to get the next one back sooner." },
          { item: "Tankbuster", why: "Bonus damage based on current health on your big hits, against frontliners who outlast the bleed." },
          { item: "Superior Cooldown", why: "More knife charges and more dashes in every fight." },
          { item: "Escalating Exposure", why: "Bleed ticks build stacks fast, so the target takes more spirit damage every second." },
        ],
      },
      situational: [
        { item: "Torment Pulse", why: "When you fight up close often: steady spirit damage on two enemies and melee resist." },
        { item: "Decay", why: "Against heavy healers. Its anti-heal is stronger than Healbane's." },
        { item: "Dispel Magic", why: "Against slows and silences that stop your dash." },
      ],
      weakAgainst: [
        "Spirit resist and cleanses: Dispel Magic wipes your stacked bleed, Debuff Reducer shortens it.",
        "Burst teams that kill you before the bleed has time to work.",
      ],
      coreItems: ["Escalating Exposure", "Superior Cooldown", "Mystic Vulnerability", "Compress Cooldown", "Torment Pulse"],
    },
    {
      id: "armor-shred-bruiser",
      name: "Armor-shred bruiser",
      idea: "The shotgun build with Bullet Resist Shredder and Berserker: you take damage on purpose and hit harder the longer you brawl.",
      why: [
        "Your knives and dash deal spirit damage, so Bullet Resist Shredder lowers the target's bullet resist before you start shooting.",
        "Bloodletting spreads damage out instead of stopping it, so you take a lot of hits. Berserker turns those hits into gun damage.",
        "Debuff Reducer shortens the slows and stuns that end a Shiv dive, so you stay on target.",
      ],
      howToPlay: [
        "Open every trade with a knife, then shoot. The shred only starts after spirit damage.",
        "Stay in the middle of long fights. This build gets stronger in the tenth second, not the first.",
        "Compared with the shotgun brawler, it buys gun damage earlier and less ice. Pick it when the enemy has few slows to kite you.",
      ],
      skillOrder: ["Serrated Knives", "Killing Blow", "Bloodletting", "Slice and Dice"],
      items: {
        laning: [
          { item: "Close Quarters", why: "Point-blank damage for a hero who always ends up in melee range." },
          { item: "Battle Vest", why: "Gun damage and bullet resist early, bought sooner here than in the brawler build." },
          { item: "Bullet Resist Shredder", why: "Knife and dash hits turn into lower bullet resist, so every shotgun blast hits harder." },
        ],
        mid: [
          { item: "Healbane", why: "Your bleed keeps healing low on whoever you're shooting." },
          { item: "Decay", why: "A second bleed from range that eats current health, and stronger anti-heal." },
          { item: "Hunter's Aura", why: "Stacks with the shredder: their bullet resist drops twice." },
        ],
        late: [
          { item: "Berserker", why: "Bloodletting keeps you alive while you take hits, so its stacks max out in every fight." },
          { item: "Spirit Resilience", why: "Covers your weak side: this build has almost no spirit resist." },
          { item: "Express Shot", why: "A burst shot to drop a target under the execute threshold." },
        ],
      },
      situational: [
        { item: "Debuff Reducer", why: "Against slows, roots and stuns: you stay on your target and your dash comes out." },
        { item: "Arctic Blast", why: "When enemies kite you: freezes them in shotgun range." },
      ],
      weakAgainst: [
        "Spirit burst casters: this build is all bullet resist and health.",
        "Teams that disengage and reset before Berserker stacks up.",
      ],
      coreItems: ["Bullet Resist Shredder", "Berserker", "Debuff Reducer", "Battle Vest"],
    },
  ],
  mistakes: [
    {
      mistake: "Casting Killing Blow on a target above the threshold.",
      why: "It only does a bit of damage, the cooldown gets longer, and you land next to a healthy enemy.",
      instead: "Wait until their health bar drops under the threshold. Bleed and shoot them there first.",
    },
    {
      mistake: "Opening a fight with Slice and Dice.",
      why: "It's your only escape. Once used, you're stuck in the fight until it comes back.",
      instead: "Poke with knives first. Dash in when the target is low or when your team is already fighting.",
    },
    {
      mistake: "Walking away at low health and assuming you're safe.",
      why: "Bloodletting keeps ticking the delayed damage. Many Shivs die alone after the fight.",
      instead: "Press Bloodletting as you leave, and heal with Restorative Shot or lifesteal before you walk off.",
    },
    {
      mistake: "Pressing Bloodletting at the start of a fight.",
      why: "There's no delayed damage to clear yet, so the cast does nothing and goes on cooldown.",
      instead: "Wait until you've taken a big burst, then press it.",
    },
    {
      mistake: "Shooting from long range.",
      why: "Your shotgun loses damage past about 20 meters. You do little and give the enemy free trades.",
      instead: "Throw knives from range. Only start shooting once you're close.",
    },
    {
      mistake: "Throwing knives at troopers or different heroes.",
      why: "Troopers don't fill rage, and bleed stacks only build on one target.",
      instead: "Put every knife on the same hero.",
    },
    {
      mistake: "Starting the fight with empty rage.",
      why: "Full rage boosts your damage and gives the knives current-health damage. Without it you lose the duel.",
      instead: "Fill rage first with knives and a melee, then commit. Rage stays for a while after combat.",
    },
    {
      mistake: "Diving the enemy tank.",
      why: "Your execute only works on low health, and the tank doesn't get low.",
      instead: "Dive the carry or the support, who drop under the threshold quickly.",
    },
    {
      mistake: "Ignoring anti-heal on you.",
      why: "Healbane, Decay or Toxic Bullets stop you healing the delayed damage, so it kills you.",
      instead: "Buy Dispel Magic or Debuff Reducer, and fight in shorter bursts.",
    },
    {
      mistake: "Using a Killing Blow reset to dive deeper.",
      why: "The recast leaps at the next hero, often into their whole team.",
      instead: "Only recast on another low hero. Otherwise let the window expire and back off.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Dynamo",
        why: "Kinetic Pulse knocks you up mid-dash, and Rejuvenating Aurora heals his team out of execute range. Bait the pulse, and buy Decay against the healing.",
      },
      {
        hero: "McGinnis",
        why: "Spectral Wall cuts you off, turrets punish you for staying near her, and Medicinal Specter undoes your bleed. Kill the specter first, then dive.",
      },
      {
        hero: "Haze",
        why: "Sleep Dagger stops your dive, and Bullet Dance shreds anyone standing as close as Shiv must. Wait for Bullet Dance to be used, or dash away from it.",
      },
    ],
    easy: [
      {
        hero: "Mo & Krill",
        why: "He has to fight at your range. His big health pool fills your rage and takes extra from full-rage knives.",
      },
      {
        hero: "Grey Talon",
        why: "Fragile once you reach him. Dash in when Rain of Arrows is down, and he drops under the threshold quickly.",
      },
    ],
  },
};
