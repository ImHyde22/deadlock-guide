import type { HeroGuide } from "../types";

export const pocket: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Farm fast, then flank into grouped enemies with a burst of area spells and slip out before they can hit back.",
  tldr: [
    "Lane: farm the wave with Barrage and Flying Cloak, and Satchel to dodge the enemy's trades.",
    "After lane: farm side lanes and Haunts, then join fights from a flank, never from the front.",
    "Your trick: Barrage first. Each hit stacks a damage amp on you, so everything after it hits harder.",
  ],
  abilities: {
    1: [
      "Cast it after a jump to float. Air dashes and Flying Cloak don't cancel it, so keep moving while it fires.",
      "The amp lasts 15 seconds. Land Barrage, then follow with Cloak, Satchel and Affliction inside that window.",
      "Its slow keeps enemies near you, so they can't walk out of your Satchel blast.",
    ],
    2: [
      "Send it through the enemy group, then teleport behind them and Barrage from there.",
      "Max it first: the last upgrade cuts 10 seconds off the cooldown and makes it fly farther.",
    ],
    3: [
      "Hop in to dodge a big hit, a stun or an ultimate, then pop out when the danger has passed.",
      "Short cooldown: use it in every trade, not only to save yourself.",
      "The last upgrade adds a long slow to their move speed and fire rate, so they can't run or shoot back well.",
    ],
    4: [
      "It hits every enemy near you. Cast it as a fight starts, on as many heroes as you can reach.",
      "The last upgrade stops all healing for its duration. Against healers and lifesteal it wins fights on its own.",
      "It doesn't trigger item effects, so items like Tankbuster and Spirit Burn need your other spells to go off.",
    ],
  },
  phases: {
    laning: {
      where: "Near your troopers, where Barrage and Cloak can reach both the wave and the enemy heroes.",
      goal: "Out-farm your opponent and punish enemies who stand close together.",
      do: [
        "Throw Flying Cloak through troopers and heroes in one line: it damages both.",
        "When an enemy commits to a trade, Satchel, then pop out on top of them.",
        "Clear the Haunt camps next to your lane between waves.",
      ],
      spike: "Cultist Sacrifice around 10 minutes: faster farm and a long buff.",
    },
    mid: {
      where: "Side lanes and Haunt camps, joining fights from the side.",
      goal: "Keep farming between fights, and arrive at each fight from an angle the enemy isn't watching.",
      do: [
        "Use Cultist Sacrifice on a big Haunt every time it's ready, so its long cooldown keeps cycling.",
        "Push a side lane with Barrage before each objective, so the enemy has to answer it.",
        "Look for a Satchel blast on grouped enemies at the Soul Urn or in the Mid-Boss pit.",
      ],
      spike: "Tankbuster and Superior Cooldown: every spell hits hard and comes back fast.",
    },
    late: {
      where: "Flanks and high ground, never in front of your team.",
      goal: "Hit the whole enemy team with Affliction early, then burst the backline hero your team can't reach.",
      do: [
        "Wait for the enemy to engage your front line, then come in behind them.",
        "Keep Satchel or Ethereal Shift for the enemy's biggest ultimate.",
        "After a won fight, push a Walker or base with Barrage. It clears troopers fast.",
      ],
      spike: "Superior Duration and Greater Expansion: Affliction lasts longer and covers the whole team.",
    },
  },
  playstyles: [
    {
      id: "farm-burst",
      name: "Farming spirit burst",
      idea: "Farm hard with Monster Rounds and Cultist Sacrifice, then turn the souls into short cooldowns and long-lasting spells, with escape items to get out.",
      why: [
        "Barrage and Flying Cloak clear waves and camps, and the farm items speed that up, so you reach your big items first.",
        "Superior Duration and Duration Extender stretch Affliction, so one cast deals more of its damage-over-time.",
        "Slowing Hex is Pocket's main counter. Dispel Magic removes it, and Warp Stone gives you a second way out.",
      ],
      howToPlay: [
        "Farm until Tankbuster and Superior Cooldown are done. Fight only when a fight comes to you before that.",
        "Join fights late, from a flank, after the enemy has used their slows and stuns on your front line.",
        "Dive with the Cloak teleport, leave with Warp Stone. Never use both to go in.",
      ],
      skillOrder: ["Flying Cloak", "Barrage", "Enchanter's Satchel", "Affliction"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Nine in ten Pocket buy it first: bonus damage on a big hit like a full Cloak." },
          { item: "Monster Rounds", why: "Faster farm and less damage taken from troopers and Haunts." },
          { item: "Cultist Sacrifice", why: "Extra souls and a long buff every few minutes. MetaBot's power spike for Pocket." },
        ],
        mid: [
          { item: "Swift Striker", why: "Fire rate for farming camps between spell cooldowns, bought by seven in ten." },
          { item: "Compress Cooldown", why: "Imbue it on Barrage, your amp source, so every fight starts with it." },
          { item: "Tankbuster", why: "Eight in ten buy it: bonus damage on big spell hits that ignores spirit resist." },
          { item: "Warp Stone", why: "A short-cooldown teleport out after you dive." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Barrage, Cloak and Satchel come back faster." },
          { item: "Spirit Burn", why: "Your burst sets it off: extra damage and a big cut to enemy healing." },
          { item: "Duration Extender", why: "Imbue it on Affliction: more total damage per cast." },
          { item: "Superior Duration", why: "Longer Affliction, longer slows, longer item effects." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "When Slowing Hex, silences or damage-over-time keep killing you mid-dive." },
        { item: "Ethereal Shift", why: "Late, when you are the first target of every fight." },
      ],
      weakAgainst: [
        "Early fights before your farm items pay off.",
        "Teams that group tightly and punish you for arriving alone.",
      ],
      coreItems: ["Warp Stone", "Swift Striker", "Duration Extender", "Dispel Magic", "Compress Cooldown"],
    },
    {
      id: "early-dive",
      name: "Early dive bruiser",
      idea: "The same farm start, but souls go into close-range fighting tools early, so you dive and win fights before the late game.",
      why: [
        "Majestic Leap launches you high with a barrier, and Barrage cast in the air floats you above the fight.",
        "Cold Front slows everyone around you as you land, so they can't escape your Satchel blast.",
        "Battle Vest and Close Quarters make your gun hit harder up close, where you end up after a Cloak teleport.",
      ],
      howToPlay: [
        "Fight early and often. Turn each kill into a Guardian or Walker straight away.",
        "Leap, Barrage from above, drop in with Cold Front, then Satchel when they turn on you.",
        "If the game drags on, finish into Superior Duration and Superior Cooldown like the farming build.",
      ],
      skillOrder: ["Flying Cloak", "Barrage", "Enchanter's Satchel", "Affliction"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Eight in ten buy it: heals you during close trades." },
          { item: "Close Quarters", why: "More gun damage at short range, where you fight after each dive." },
          { item: "Battle Vest", why: "Bullet resist plus gun damage while you stay healthy." },
        ],
        mid: [
          { item: "Cold Front", why: "An ice blast around you: damage and a big slow right after you land." },
          { item: "Cultist Sacrifice", why: "Keeps your farm going between fights." },
          { item: "Majestic Leap", why: "Bought by eight in ten here: a barrier, an engage from above, and an escape." },
          { item: "Tankbuster", why: "Makes your spell hits dangerous to tanks too." },
        ],
        late: [
          { item: "Spirit Burn", why: "Your quick spell combo sets it off and stops enemy healing." },
          { item: "Superior Cooldown", why: "More dives per fight." },
          { item: "Superior Duration", why: "Longer Affliction and longer Cold Front slow." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "When Slowing Hex or a silence stops your Cloak escape." },
        { item: "Arctic Blast", why: "Late upgrade of Cold Front: it freezes enemies first, then slows them." },
      ],
      weakAgainst: [
        "Stalling teams that defend and wait for their late game.",
        "Burst that kills you while Majestic Leap is locked by damage.",
      ],
      coreItems: ["Cold Front", "Cultist Sacrifice", "Majestic Leap", "Battle Vest", "Close Quarters"],
    },
    {
      id: "pure-spirit",
      name: "Pure spirit caster",
      idea: "Skip the farm and gun items, and put nearly every soul into spirit power and cooldowns for the biggest spell damage.",
      why: [
        "Every Pocket ability deals spirit damage, so raw spirit power makes all four hit harder.",
        "Enchanter's Emblem adds spirit power, shorter cooldowns and spirit resist, which also helps against enemy casters.",
        "Transcendent Cooldown speeds up items too, so Cold Front and Majestic Leap come back as often as your spells.",
      ],
      howToPlay: [
        "Poke with spells from a little farther back than other Pocket builds.",
        "Stay above 65% health so Emblem stays on. Cloak out before you take a big hit, not after.",
        "With no farm items, souls come from fights. Join every skirmish for kills and assists.",
      ],
      skillOrder: ["Flying Cloak", "Barrage", "Enchanter's Satchel", "Affliction"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Bonus damage on your first big spell hit in each trade." },
          { item: "Cold Front", why: "Almost nine in ten buy it in lane: poke and a slow for your Barrage." },
          { item: "Improved Spirit", why: "Raw spirit power for every ability." },
        ],
        mid: [
          { item: "Mystic Shot", why: "A spirit damage bullet every few seconds to finish trades." },
          { item: "Enchanter's Emblem", why: "Spirit power, cooldown reduction and spirit resist in one item." },
          { item: "Majestic Leap", why: "An escape and an aerial Barrage platform." },
          { item: "Compress Cooldown", why: "Imbue it on Barrage so your damage amp is always ready." },
        ],
        late: [
          { item: "Superior Duration", why: "Affliction and your slows last longer." },
          { item: "Greater Expansion", why: "Bigger Barrage, Satchel and Affliction areas catch the whole team." },
          { item: "Transcendent Cooldown", why: "The late finish: spells and actives back much sooner." },
        ],
      },
      situational: [
        { item: "Mystic Vulnerability", why: "When enemies stack spirit resist. It upgrades into Escalating Exposure." },
        { item: "Spirit Burn", why: "Against healers. Barrage and Satchel set it off, since Affliction can't." },
      ],
      weakAgainst: [
        "Spirit resist stacking, since you have no gun damage to fall back on.",
        "Poke that keeps you under 65% health and turns off Emblem.",
      ],
      coreItems: ["Mystic Shot", "Improved Spirit", "Enchanter's Emblem", "Transcendent Cooldown", "Extra Spirit"],
    },
  ],
  mistakes: [
    {
      mistake: "Trying to finish kills with Affliction.",
      why: "Its damage can't kill. It leaves enemies at a sliver of health.",
      instead: "Finish low enemies with your gun, Barrage or the Satchel blast.",
    },
    {
      mistake: "Casting Affliction on one hero.",
      why: "It's on a very long cooldown and its value comes from hitting many heroes at once.",
      instead: "Wait until three or more enemies are close together, early in a fight.",
    },
    {
      mistake: "Channelling Barrage while standing still on the ground.",
      why: "You're an easy target for two seconds.",
      instead: "Jump first, then keep moving with air dashes or Flying Cloak during the channel.",
    },
    {
      mistake: "Teleporting in with no way out.",
      why: "The Cloak teleport is also your escape. Once spent, you're stuck in the enemy team.",
      instead: "Dive only with Satchel ready, or keep Warp Stone or Majestic Leap for the exit.",
    },
    {
      mistake: "Diving while the enemy's Slowing Hex is ready.",
      why: "It blocks your movement abilities, so the Cloak teleport can't save you.",
      instead: "Bait the Hex onto someone else first, or buy Dispel Magic to remove it.",
    },
    {
      mistake: "Pressing buttons inside the Satchel.",
      why: "Any action ends it early, so you pop out before the danger has passed.",
      instead: "Wait inside until the ultimate or burst you dodged is over.",
    },
    {
      mistake: "Using Satchel far from enemies.",
      why: "The blast only hits enemies near you when you come out.",
      instead: "Satchel in the middle of them, after a Cloak teleport or a slow.",
    },
    {
      mistake: "Using Satchel on the first damage you take in a team fight.",
      why: "It's a short dodge. Spend it on chip damage and the real burst or stun finds you right after.",
      instead: "Keep it for the enemy's big stun, ultimate or burst combo.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Paige",
        why: "Her barriers soak Affliction and Rallying Charge heals it back. Get the last Affliction upgrade to block the heal, and burst through barriers with Barrage first.",
      },
      {
        hero: "Nurse Harrow",
        why: "Looking at her during Lurking Terrors locks your stamina and movement abilities, so no Cloak escape. Turn away or Satchel through it.",
      },
    ],
    easy: [
    ],
  },
  farming: [
    "Barrage and the Satchel blast clear a full trooper wave or a small Haunt camp in one go.",
    "The Cloak teleport crosses gaps between camps quickly, so you can farm two lanes in the time others farm one.",
  ],
};
