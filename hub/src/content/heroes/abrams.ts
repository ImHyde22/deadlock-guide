import type { HeroGuide } from "../types";

export const abrams: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Start fights up close, pin the key enemy in place, and soak damage that your regen turns back into health.",
  tldr: [
    "Lane: trade up close with your shotgun and melee, then win the long fight with Infernal Resilience regen.",
    "After lane: lead the fights. Charge in first, drain everyone near you, and stay on top of one target.",
    "Your trick: Shoulder Charge only stuns when it slams someone into a wall. Look at the walls before you press it.",
  ],
  abilities: {
    1: [
      "Cast it once you're already in melee range, usually right after a charge lands. Cast early and the drain runs out while you're still walking in.",
      "It hits every enemy hero near you, so it's your heal in a crowd, not just in a duel.",
      "It's spirit damage, so it triggers Bullet Resist Shredder: your whole team's bullets hit harder for a few seconds.",
      "Superior Duration and Duration Extender make one cast drain longer: more damage and more healing for the same cooldown.",
    ],
    2: [
      "You carry everyone you hit. Aim to drag an enemy into your team, or drag a diver away from your carry.",
      "Charge, then heavy melee. The slow from the first upgrade makes the heavy hit almost free.",
      "It's also your escape. If you charge in to start a fight, your way out is gone for a while.",
      "Max it first: the last upgrade cuts the cooldown a lot, so you get to charge twice as often.",
    ],
    3: [
      "Passive. Part of every hit you take comes back as regen, so you win long trades and lose to short bursts.",
      "Trade, take a few steps back while the regen ticks, then go again. Enemies who stop to reload are your window.",
      "Anti-heal (Healbane, Toxic Bullets, Spirit Burn) cuts this regen. The last upgrade's debuff resist makes those debuffs end sooner.",
    ],
    4: [
      "You can steer the leap in the air. Pick the spot where two or more enemies stand close together.",
      "Land, then Siphon Life and heavy melee while they're stunned. The stun is your free damage window.",
      "The last upgrade makes you Unstoppable on cast, so enemy stuns can't stop your engage. That's why it's maxed second.",
      "The cooldown is very long. Use it to start a fight your team can follow, not to finish one low enemy.",
    ],
  },
  phases: {
    laning: {
      where: "Close to your troopers, near the side of the lane where the walls are.",
      goal: "Out-sustain the enemy duo and take your first kill when they get low.",
      do: [
        "Shoot an enemy hero whenever Restorative Shot is ready. The heal is bigger on heroes than on troopers.",
        "Melee last-hit troopers when you're close: melee last hits give the souls at once and can't be denied.",
        "Put early points into Shoulder Charge and play for a charge plus heavy melee when an enemy walks too close.",
      ],
      spike: "Seismic Impact unlocked plus Close Quarters: now an all-in at any wall can kill.",
    },
    mid: {
      where: "In the lane next to the objective your team wants, then rotating to gank the closest side lane.",
      goal: "Catch lone heroes, then turn each pick into a Guardian or Walker.",
      do: [
        "Gank from behind the enemy, so your charge carries them toward your own teammates.",
        "Contest the Soul Urn: any stun knocks it out of the carrier's hands, and you have two.",
        "Fight one hero at a time when you can. Hunter's Aura doubles its effect when only one enemy is near you.",
      ],
      spike: "Hunter's Aura, then Warp Stone to reach heroes who were out of charge range.",
    },
    late: {
      where: "Front of the team, between the enemy carry and your own backline.",
      goal: "Start the fight on the enemy carry, or stop their divers reaching yours.",
      do: [
        "Wait for the enemy's big stun or knockback to be used on someone else, then go.",
        "Reach their backline with Warp Stone or Phantom Strike, then charge them back into your team.",
        "If you're the only one who can peel, stay home: charge the diver off your carry instead of diving yourself.",
      ],
      spike: "Superior Duration plus one big defensive item such as Spirit Resilience.",
    },
  },
  playstyles: [
    {
      id: "duration-brawler",
      name: "Frontline duration brawler",
      idea: "Brawl up close all game, then add duration and resist so every drain and every stun lasts longer than the enemy can.",
      why: [
        "Superior Duration lengthens Siphon Life and your item effects, so one engage drains for longer and heals more.",
        "Warp Stone and Phantom Strike give you two more ways in after Shoulder Charge, so kiting heroes can't escape you.",
        "Spirit Resilience covers your weak side: casters are what usually kill an Abrams.",
      ],
      howToPlay: [
        "Be first into every fight after 20 minutes. You're the one who chooses when it starts.",
        "Chain your gap closers: charge, then Warp Stone or Phantom Strike on whoever escaped.",
        "Stay in the fight while the drain ticks. This build wins the second half of a fight, not the first second.",
      ],
      skillOrder: ["Shoulder Charge", "Seismic Impact", "Infernal Resilience", "Siphon Life"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you every few seconds off one bullet, perfect for a hero who trades all lane." },
          { item: "Close Quarters", why: "Abrams fights at shotgun range anyway. Nine in ten high-rank Abrams buy it." },
          { item: "Melee Charge", why: "A stronger heavy melee to follow every charge and every Seismic stun." },
        ],
        mid: [
          { item: "Hunter's Aura", why: "Cuts the bullet resist and fire rate of everyone near you, and you're always near them." },
          { item: "Warp Stone", why: "A second gap closer after Shoulder Charge, with bullet resist as you arrive." },
          { item: "Bullet Resist Shredder", why: "Siphon Life's spirit damage applies it, so the whole team shoots through their armor." },
        ],
        late: [
          { item: "Superior Duration", why: "Longer drain and longer item effects. The signature item of this build." },
          { item: "Phantom Strike", why: "Teleport onto a backline carry from far away and disarm them." },
          { item: "Spirit Resilience", why: "Extra spirit resist when you drop low, right when spirit burst would finish you." },
        ],
      },
      situational: [
        { item: "Duration Extender", why: "Imbue it on Siphon Life in the mid game if you want a longer drain before Superior Duration." },
        { item: "Spellbreaker", why: "Against spirit burst heroes: it blunts the next big spell hit on a short cooldown." },
        { item: "Crushing Fists", why: "Late luxury when you have souls to spare: melee hits stack bullet resist loss and end in a stun." },
      ],
      weakAgainst: [
        "Teams with lots of anti-heal: your drain and regen both shrink.",
        "Ranged heroes who keep their distance until your gap closers are on cooldown.",
      ],
      coreItems: ["Superior Duration", "Duration Extender", "Spirit Resilience", "Phantom Strike", "Warp Stone"],
    },
    {
      id: "early-bruiser",
      name: "Early melee bruiser",
      idea: "The same opening, but every soul goes into close-range gun and melee damage to win fights before 20 minutes.",
      why: [
        "Battle Vest, Stalker and Melee Charge give the most damage per soul early, so your first charges already kill.",
        "Stalker's wound deals spirit damage, which keeps Bullet Resist Shredder active even when Siphon Life is down.",
        "Hunter's Aura makes you a 1v1 monster in the mid game, when fights are small and scattered.",
      ],
      howToPlay: [
        "Fight early and often. This version has no late scaling of its own, so its job is to end the game fast.",
        "Turn every kill into a Guardian, Walker or Mid-Boss straight away.",
        "If the game drags on, finish into Spirit Resilience and Phantom Strike. It then becomes the build above, just later.",
      ],
      skillOrder: ["Shoulder Charge", "Seismic Impact", "Infernal Resilience", "Siphon Life"],
      items: {
        laning: [
          { item: "Close Quarters", why: "Your core damage item: almost every high-rank Abrams buys it by minute 3." },
          { item: "Melee Lifesteal", why: "Every heavy melee after a charge also heals you." },
          { item: "Battle Vest", why: "More gun damage and fire rate while you stay healthy, which your regen helps with." },
        ],
        mid: [
          { item: "Stalker", why: "Wounds enemies you shoot up close, speeds you up to chase, and reveals them through walls." },
          { item: "Bullet Resist Shredder", why: "Your spirit damage strips their bullet resist, so the shotgun and melee hit harder." },
          { item: "Hunter's Aura", why: "The mid-game power spike: doubled against a lone hero, which is who you gank." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Once your damage items are done, this keeps you alive against casters." },
          { item: "Phantom Strike", why: "Lets your early lead reach the enemy carry in the back." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers and lifesteal heroes: your Siphon Life applies it to everyone it touches." },
        { item: "Plated Armor", why: "Late, against gun carries: deflects some bullets and blocks many on-hit effects." },
      ],
      weakAgainst: [
        "Stalling teams that defend and wait for their late game.",
        "Spirit damage, since this version buys little spirit resist.",
      ],
      coreItems: ["Battle Vest", "Melee Charge", "Stalker", "Hunter's Aura", "Bullet Resist Shredder"],
    },
  ],
  mistakes: [
    {
      mistake: "Charging into the middle of the enemy team.",
      why: "You end up surrounded, and you just spent your main escape.",
      instead: "Charge the hero at the edge of their team, then drag them toward yours.",
    },
    {
      mistake: "Casting Siphon Life before you reach anyone.",
      why: "Most of the drain ticks on nobody, and it has a long cooldown.",
      instead: "Close the distance first, then cast it once enemies are around you.",
    },
    {
      mistake: "Using Seismic Impact to finish one low enemy.",
      why: "It's your teamfight opener and it takes minutes to come back.",
      instead: "Finish with shotgun and melee. Keep the ultimate for two or more enemies.",
    },
    {
      mistake: "Shooting from range instead of meleeing.",
      why: "Your items boost heavy melee and close-range damage. At range you do half your damage.",
      instead: "After every stun or slow, step in and heavy melee.",
    },
    {
      mistake: "Throwing a heavy melee into someone waiting to parry.",
      why: "A parried heavy melee stuns you and makes you take extra damage.",
      instead: "Wait until they waste their parry or are stunned, or use a light melee to bait it.",
    },
    {
      mistake: "Chasing a kiting hero across open ground.",
      why: "Once your charge and teleport are on cooldown, they shoot you while you walk.",
      instead: "Give up the chase, or wait at a corner where they have to come close.",
    },
    {
      mistake: "Buying only lifesteal against heavy anti-heal.",
      why: "Healbane, Toxic Bullets or Pocket's Affliction cut the healing you paid for.",
      instead: "Buy resist and Debuff Reducer instead, and trade in shorter bursts.",
    },
    {
      mistake: "Going home with half health.",
      why: "Your regen and Restorative Shot can refill you in lane. Walking back costs a wave.",
      instead: "Step back behind your troopers for a few seconds and shoot troopers to heal.",
    },
    {
      mistake: "Diving the enemy tank.",
      why: "The tank survives your combo and their carry keeps shooting you.",
      instead: "Pick the carry or the support. Stun time on them decides the fight.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "He hits you from range with Lightning Ball and stuns your charge with Static Charge. Break line of sight during Storm Cloud: it can't hurt you behind a wall.",
      },
      {
        hero: "Lady Geist",
        why: "Soul Exchange swaps her low health for your full health. Fight her only after she spends it, and buy spirit resist early.",
      },
      {
        hero: "Kelvin",
        why: "Frozen Shelter blocks your charge and heals his team inside. Wait it out and engage after it drops.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "Fragile once you reach him. Charge him when Rain of Arrows is on cooldown and he can't fly away.",
      },
      {
        hero: "Mo & Krill",
        why: "He has to fight at your range, where your drain and regen work best. Your stuns break his Combo channel on an ally.",
      },
    ],
  },
};
