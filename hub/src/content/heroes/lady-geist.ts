import type { HeroGuide } from "../types";

export const ladyGeist: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Spend your own health to burst enemies with bombs and blood shards, drain it back, and swap your low health for an enemy's full health when it matters.",
  tldr: [
    "Lane: trade with Essence Bomb, then refill with Life Drain. Your health bar is your mana bar.",
    "After lane: fight from mid range, bomb groups, and drain whoever stands in the open.",
    "Your trick: Soul Exchange swaps health with an enemy. Get low on purpose, then swap with their healthiest carry.",
  ],
  abilities: {
    1: [
      "It arms after a short delay. Throw it where the enemy will be, or on someone Malice has slowed.",
      "It costs health, and spirit resist lowers that cost. That's one reason Enchanter's Emblem is core.",
      "Max it first. The second upgrade adds a lot of radius and damage, and the last one leaves a damaging puddle that zones the area.",
      "Use it to clear troopers too. Most Lady Geists push waves with bombs from the start.",
    ],
    2: [
      "You can keep shooting and casting while the tether is on. Drain, then throw a bomb while the heal ticks.",
      "It needs line of sight. If the target steps behind a wall, the drain stops.",
      "It's your answer to your own self-damage. Hold it after a big bomb trade so you can refill.",
    ],
    3: [
      "Each stack slows the target and makes them take more damage from you. Throw Malice first, then bomb.",
      "Stacks add up. Throw it at the one hero your team is about to focus.",
      "The last upgrade adds more damage amp, which is why it's maxed last but still worth finishing.",
    ],
    4: [
      "The swap is instant, so it can't be dodged once you're in range. It's also your save when you're focused.",
      "There's a minimum the enemy can be brought down to, so swapping with an already low enemy gains little.",
      "The second upgrade silences every enemy within 25m on cast, so it can also stop their ultimates for a moment.",
      "The last upgrade gives a big burst of spirit power, fire rate and spirit resist after the swap. Follow it with a bomb right away.",
    ],
  },
  phases: {
    laning: {
      where: "Mid range behind your troopers, in bomb range of the enemy heroes.",
      goal: "Win trades by bombing the enemy, then out-heal them with Life Drain.",
      do: [
        "Bomb the enemy hero when they stand near their troopers: you hit both and take lane control.",
        "Drain only when your health is low enough to need it. A full drain on full health wastes the cooldown.",
        "Play near cover. Your self-damage leaves you lower than the enemy expects, so ganks hit you hard.",
      ],
      spike: "Mystic Burst plus Mystic Expansion on Essence Bomb: each bomb hits wider and harder.",
    },
    mid: {
      where: "With your team at mid range, near the lane your team is pushing.",
      goal: "Burst down groups in skirmishes and make the enemy tank's health your own.",
      do: [
        "Drain the enemy tank. They have the most health to give and rarely kill you fast.",
        "Bomb grouped enemies at Guardians, the Soul Urn and the Mid-Boss pit, where they stand still.",
        "Use Warp Stone to get into Soul Exchange range when a full-health carry is just out of reach.",
      ],
      spike: "Tankbuster around 15 to 17 minutes: your bombs now carve through tanks too.",
    },
    late: {
      where: "Second line, close enough to Soul Exchange the enemy's frontline carry.",
      goal: "Win the fight in the first seconds with one big bomb and a well-timed swap.",
      do: [
        "Open with Malice and a bomb on the group, then hold Soul Exchange for when they focus you.",
        "Track their burst heroes. One big combo on you is the only reliable way they beat your swap.",
        "After a swap, push your advantage at once. Your health is high now and theirs is low.",
      ],
      spike: "Escalating Exposure: every bomb, shard and drain tick adds damage to the next.",
    },
  },
  playstyles: [
    {
      id: "spirit-bomb",
      name: "Spirit bomb carry",
      idea: "Stack spirit power and lifesteal so every bomb is a big hit and every hit heals back the health it cost.",
      why: [
        "Essence Bomb and Malice cost your health, and Spirit Lifesteal, Extra Regen and Enchanter's Emblem pay that cost back.",
        "Mystic Burst and Tankbuster add bonus damage to big hits, and a bomb is one of the biggest in the game.",
        "Healbane cuts enemy healing with every bomb, so your burst sticks even against healers and lifesteal.",
      ],
      howToPlay: [
        "Throw a bomb whenever it's up and you have health to spare. It's a short cooldown, so don't hoard it.",
        "Stay close enough for Soul Exchange, but behind your frontline until it's time to swap.",
        "Buy Warp Stone once the core is done: it closes the short Soul Exchange range or gets you out after it.",
      ],
      skillOrder: ["Essence Bomb", "Life Drain", "Soul Exchange", "Malice"],
      items: {
        laning: [
          { item: "Extra Regen", why: "Cheap regen that pays back bomb self-damage between trades." },
          { item: "Mystic Burst", why: "A free bonus hit on your next bomb. Nine in ten high-rank Geists buy it." },
          { item: "Mystic Expansion", why: "Imbue it on Essence Bomb for a much bigger blast radius." },
        ],
        mid: [
          { item: "Enchanter's Emblem", why: "Spirit power, cooldown reduction and spirit resist, which also cuts your bomb's self-damage." },
          { item: "Spirit Lifesteal", why: "Your bombs and shards heal you. The most-bought mid item on Lady Geist." },
          { item: "Healbane", why: "Your spirit damage cuts enemy healing, and you heal big when they die under it." },
          { item: "Tankbuster", why: "Bonus damage based on the target's health, so tanks can't ignore you." },
        ],
        late: [
          { item: "Mystic Reverb", why: "Imbue it on Essence Bomb: splash damage, a slow and extra lifesteal on every bomb." },
          { item: "Warp Stone", why: "A short teleport to reach Soul Exchange range or to escape after a swap." },
          { item: "Escalating Exposure", why: "Buy Mystic Vulnerability mid game and upgrade it into this. Every spirit hit amps the next." },
          { item: "Spirit Burn", why: "A single bomb passes its damage threshold, so it adds a burn and heavy anti-heal." },
        ],
      },
      situational: [
        { item: "Compress Cooldown", why: "Imbue it on Essence Bomb for even more bombs. Half of high-rank Geists buy it mid game." },
        { item: "Counterspell", why: "Against one big stun or silence aimed at you: parry it and stay in the fight." },
        { item: "Cheat Death", why: "Late, when burst keeps killing you while you're low by choice." },
      ],
      weakAgainst: [
        "Anti-heal like Toxic Bullets and Healbane, which shrink the lifesteal that pays for your bombs.",
        "Burst heroes who kill you in one combo while your health is low from your own abilities.",
      ],
      coreItems: ["Enchanter's Emblem", "Mystic Vulnerability", "Spirit Lifesteal", "Healbane", "Escalating Exposure"],
    },
  ],
  mistakes: [
    {
      mistake: "Bombing when you're already low with no drain ready.",
      why: "The self-damage leaves you in kill range for anyone nearby.",
      instead: "Check that Life Drain or Soul Exchange is ready before you spend health.",
    },
    {
      mistake: "Using Soul Exchange on a low enemy.",
      why: "There's a minimum they can be brought down to, so you gain little and burn a very long cooldown.",
      instead: "Swap with the enemy who has the most health left, ideally their carry or tank.",
    },
    {
      mistake: "Swapping when you're healthy.",
      why: "You give the enemy your health and get back less than you had.",
      instead: "Wait until you're low. The bigger the gap, the bigger the swing.",
    },
    {
      mistake: "Throwing bombs at moving targets from far away.",
      why: "The bomb takes time to arm, so they simply walk out of it.",
      instead: "Land Malice first for the slow, or bomb enemies who are standing still at an objective.",
    },
    {
      mistake: "Draining while standing in the open.",
      why: "You move slowly while draining, which makes you easy to shoot.",
      instead: "Drain from behind a corner, so you can step back into cover if needed.",
    },
    {
      mistake: "Spamming Malice on troopers in lane.",
      why: "Each cast costs health and you lose trades you didn't need to take.",
      instead: "Keep Malice for heroes, right before a bomb.",
    },
    {
      mistake: "Walking up to Soul Exchange through the whole enemy team.",
      why: "The range is short. You get killed on the way in before you can cast.",
      instead: "Use Warp Stone or wait for the target to come to you, then swap.",
    },
    {
      mistake: "Ignoring enemy anti-heal.",
      why: "Your whole kit runs on healing back what you spend. Toxic Bullets and Healbane break that loop.",
      instead: "Buy spirit resist and trade in shorter bursts, and kill the anti-heal carrier first.",
    },
    {
      mistake: "Skipping spirit resist against casters.",
      why: "Your health is often low by choice, so a single spirit combo finishes you.",
      instead: "Add Spirit Resilience or Counterspell when the enemy has two or more burst casters.",
    },
  ],
  matchups: {
    hard: [
    ],
    easy: [
      {
        hero: "Abrams",
        why: "He has a big health pool to swap and drain, and he has to walk into your bombs. Save Soul Exchange for after his charge.",
      },
      {
        hero: "Yamato",
        why: "She has to come close to you, right into bomb and Soul Exchange range. Swap with her when she dives in at full health.",
      },
    ],
  },
};
