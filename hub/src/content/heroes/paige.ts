import type { HeroGuide } from "../types";

export const paige: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Shield and power up your gun carries from the back line, pin enemies in place, and swing fights anywhere on the map with your ultimate.",
  tldr: [
    "Lane: Plot Armor your partner as they trade, and push the wave with Bookwyrm.",
    "After lane: stay behind your team. Captivating Read pins the enemy, Bookwyrm and your team finish them.",
    "Your trick: Rallying Charge gets stronger the farther the knights run. Cast it from far behind, never from inside the fight.",
  ],
  abilities: {
    1: [
      "Aim it along the line enemies stand in, like a lane, bridge or corridor, so the whole flight path crosses them.",
      "It counts as a charged ability, so Extra Charge and Rapid Recharge give you more dragons.",
      "It hits troopers too. Use it to push a wave when no hero trade is on.",
    ],
    2: [
      "The first upgrade adds fire rate while the barrier holds. That's why your first two points go here.",
      "Long cast range: you can shield a carry from well behind them, where divers can't reach you.",
      "The last upgrade copies the barrier onto two more allies near your target. Late, one cast covers most of a grouped team.",
    ],
    3: [
      "Immobilized enemies can still shoot and cast. It holds them in place for your team; it doesn't disable them.",
      "The second upgrade doubles the hold to 2 seconds. That's why high-rank Paiges max it first.",
      "The last upgrade cuts spirit resist for 6 seconds, so follow with Bookwyrm and your team's spells.",
    ],
    4: [
      "The knights reach full strength after about 250 m of running. The back of your team or a nearby lane is usually far enough.",
      "It stuns the enemies it hits. Cast it as your team engages so their front line stops for a second.",
      "It's a short channel. Cast from behind cover so nobody interrupts you.",
      "The second upgrade cuts 45 seconds off the cooldown and adds more steeds. Get it as soon as you can.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, close enough to Plot Armor your lane partner.",
      goal: "Make your partner win every trade and keep the wave on the enemy side.",
      do: [
        "Wait for your partner to start shooting, then Plot Armor them. A shielded partner with bonus damage wins the trade.",
        "When an enemy steps into your partner's range, Captivating Read them, then Bookwyrm the spot.",
        "Secure your own orbs first, then deny theirs when it's safe.",
      ],
      spike: "Rallying Charge unlocked: you can now help any lane and start ganks with a map-wide stun.",
    },
    mid: {
      where: "Behind your team's front line, near the objective your team is taking.",
      goal: "Keep the team grouped and turn each fight with holds and barriers.",
      do: [
        "Group for every Guardian, Urn and Mid-Boss fight. Your barriers do nothing for allies out of range.",
        "Contest the Soul Urn with Rallying Charge: any stun knocks it out of the carrier's hands.",
        "Push an empty side lane with Bookwyrm, then rejoin before the next fight.",
      ],
      spike: "Captivating Read fully upgraded: a 2-second hold plus a spirit resist cut.",
    },
    late: {
      where: "Back line, behind cover, in cast range of your carries.",
      goal: "Keep your carries shooting and punish the enemy who over-extends.",
      do: [
        "Decide before the fight which carry you protect. Barrier them first in every fight.",
        "Hold Captivating Read for the diver who jumps your carry instead of opening with it.",
        "Cast Rallying Charge as your team engages, so it heals your side and stuns theirs at once.",
      ],
      spike: "Plot Armor's last upgrade plus Divine Barrier: you can shield three allies and cleanse a fourth.",
    },
  },
  playstyles: [
    {
      id: "cooldown-support",
      name: "Cooldown support",
      idea: "Stack cooldown reduction so barriers, holds and Rallying Charge come back again and again.",
      why: [
        "Paige's value is in how often she shields and pins, so every second of cooldown cut is more of both.",
        "Rallying Charge has a very long cooldown. Cooldown items turn it from once per fight into almost every fight.",
        "Transcendent Cooldown also speeds up items, so Guardian Ward, Knockdown and Divine Barrier come back faster too.",
      ],
      howToPlay: [
        "Use abilities early and often. Holding them wastes the cooldown you paid for.",
        "Play for long fights and back-to-back objectives, where your second round of spells wins.",
        "Knockdown is your answer to channelled ultimates and flying heroes. Watch for them, not for kills.",
      ],
      skillOrder: ["Captivating Read", "Plot Armor", "Rallying Charge", "Bookwyrm"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Paige's book shots are slow. Faster bullets make orbs and pokes land." },
          { item: "Opening Rounds", why: "Most lane trades start at full health, and this hits hard above half." },
          { item: "Guardian Ward", why: "A second barrier for your partner, on half cooldown when cast on them." },
        ],
        mid: [
          { item: "Mystic Expansion", why: "Imbue it on Captivating Read: a bigger hold catches the whole group." },
          { item: "Knockdown", why: "A delayed stun from long range that stops channelled ultimates and flyers." },
          { item: "Slowing Hex", why: "Stops a diver from dashing onto your carry, or an enemy from escaping your hold." },
        ],
        late: [
          { item: "Compress Cooldown", why: "Imbue it on Rallying Charge so your ultimate is ready for more fights." },
          { item: "Superior Cooldown", why: "The core of the build: every ability back sooner. Over half of this group buys it." },
          { item: "Divine Barrier", why: "A big barrier and cleanse, on half cooldown when cast on an ally." },
          { item: "Transcendent Cooldown", why: "The final step: abilities and all those active items come back faster." },
        ],
      },
      situational: [
        { item: "Arcane Surge", why: "Mid game, if you like to dash-jump to a safe spot before casting a longer-range Captivating Read." },
        { item: "Cursed Relic", why: "When one enemy carry or ultimate decides every fight, lock them out." },
      ],
      weakAgainst: [
        "Short, explosive fights that end before your cooldowns matter.",
        "Divers who reach you: this build has little health of its own.",
      ],
      coreItems: ["Superior Cooldown", "Compress Cooldown", "Transcendent Cooldown", "Knockdown", "Arcane Surge"],
    },
    {
      id: "aura-support",
      name: "Team buffer",
      idea: "Turn your team's gunfire into the win condition: barriers, bullet resist and fire rate on everyone near you.",
      why: [
        "Plot Armor already gives weapon damage and fire rate. Heroic Aura adds more fire rate and bullet resist on top.",
        "Duration Extender and Superior Duration keep Plot Armor's bonus up longer and stretch your item buffs.",
        "Divine Barrier cleanses the debuff that would kill your carry, and its cooldown halves on allies.",
      ],
      howToPlay: [
        "Stand right behind your gun carries. Both auras and the Heroic Aura active only reach allies near you.",
        "Press Heroic Aura as your team commits, then Plot Armor whoever is shooting.",
        "This build spends less on cooldowns, so pick your moment. One perfect barrier beats three early ones.",
      ],
      skillOrder: ["Captivating Read", "Plot Armor", "Rallying Charge", "Bookwyrm"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Nearly every Paige starts with it: her projectiles need the speed." },
          { item: "Grit", why: "A self-barrier so a lane bully can't chase you off your partner." },
          { item: "Opening Rounds", why: "Nine in ten buy it in this build: more damage on full-health trades." },
        ],
        mid: [
          { item: "Heroic Aura", why: "Bullet resist for your team, and an active that speeds up their guns." },
          { item: "Guardian Ward", why: "One more barrier to hand out before Divine Barrier." },
          { item: "Slowing Hex", why: "Keeps a diver off your carry long enough for your team to turn on them." },
        ],
        late: [
          { item: "Duration Extender", why: "Imbue it on Plot Armor: the barrier and its damage bonus last longer." },
          { item: "Divine Barrier", why: "The signature save of this build. Bought by almost half the group." },
          { item: "Superior Duration", why: "Longer Plot Armor, longer immobilize, longer Heroic Aura active." },
        ],
      },
      situational: [
        { item: "Mystic Expansion", why: "If your Captivating Read keeps catching only one enemy." },
        { item: "Rescue Beam", why: "When your carry keeps getting caught out of position: the pull drags them back." },
        { item: "Disarming Hex", why: "When one enemy gun carry is winning fights for their team." },
      ],
      weakAgainst: [
        "Spirit-damage teams: Heroic Aura only resists bullets.",
        "Split-up teams, where nobody stands in your aura.",
      ],
      coreItems: ["Heroic Aura", "Divine Barrier", "Duration Extender", "Superior Duration"],
    },
    {
      id: "dragon-control",
      name: "Dragon control",
      idea: "Pile charges onto Bookwyrm and pull enemies together, so every hold ends in several dragons.",
      why: [
        "Extra Charge and Rapid Recharge give Bookwyrm more charges and more spirit power, so your damage becomes real.",
        "Vortex Web pulls a group into one spot. Captivating Read then pins all of them inside your dragon trails.",
        "Healbane rides on your spirit damage, so constant dragons cut the enemy healers' and lifestealers' sustain.",
      ],
      howToPlay: [
        "You're still the support, but you deal damage from range between barriers.",
        "Combo: Vortex Web, Captivating Read, then every Bookwyrm charge into the pinned group.",
        "Trophy Collector rewards assists. Tag as many enemies as you can with dragons in each fight.",
      ],
      skillOrder: ["Captivating Read", "Plot Armor", "Rallying Charge", "Bookwyrm"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "The standard first buy: your shots need the speed." },
          { item: "Mystic Expansion", why: "Imbue it on Captivating Read so the hold catches more heroes for your dragons." },
          { item: "Trophy Collector", why: "Every assist adds souls and range, and Paige assists in almost every kill." },
        ],
        mid: [
          { item: "Extra Charge", why: "A second Bookwyrm. Over half of this group buys it." },
          { item: "Slowing Hex", why: "Six in ten buy it: slows and grounds a target so your dragon and hold land." },
          { item: "Healbane", why: "Your dragon damage cuts enemy healing and heals you when they die." },
        ],
        late: [
          { item: "Rapid Recharge", why: "More Bookwyrm charges, faster recharge and bonus spirit power on them." },
          { item: "Vortex Web", why: "Pulls a team together for your hold and trails. It upgrades from Slowing Hex." },
          { item: "Greater Expansion", why: "Wider dragons, wider hold, longer-range barriers." },
        ],
      },
      situational: [
        { item: "Spirit Burn", why: "Against heavy healing: a few dragon hits set it off." },
        { item: "Divine Barrier", why: "When your carry keeps dying to debuffs you could have cleared." },
      ],
      weakAgainst: [
        "High spirit resist on the enemy front line.",
        "Divers who catch you while you're forward throwing dragons.",
      ],
      coreItems: ["Rapid Recharge", "Vortex Web", "Healbane", "Greater Expansion", "Trophy Collector"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Rallying Charge only in your own fight.",
      why: "It crosses the whole city. A teammate losing a fight in another lane can be healed and saved.",
      instead: "Check the minimap before casting. Aim it down the lane where an ally is about to die or an enemy is fleeing.",
    },
    {
      mistake: "Shielding allies before the fight starts.",
      why: "The barrier lasts a few seconds and the damage bonus ends with it.",
      instead: "Cast Plot Armor the moment your ally starts shooting or gets focused.",
    },
    {
      mistake: "Giving Plot Armor to whoever is closest.",
      why: "The bonus is weapon damage. On a spirit caster or a tank who isn't shooting, half the value is wasted.",
      instead: "Shield the gun carry who is firing. Shield others only to save their life.",
    },
    {
      mistake: "Throwing Captivating Read at an enemy running free.",
      why: "The delay gives them time to walk out of the circle.",
      instead: "Cast it on an enemy who is slowed, stunned, or locked in a fight, or where they are heading.",
    },
    {
      mistake: "Throwing Bookwyrm before the hold lands.",
      why: "Enemies walk out of the trail and you wait a full cooldown for the next one.",
      instead: "Captivating Read first, then Bookwyrm into the pinned group.",
    },
    {
      mistake: "Opening every fight with Captivating Read.",
      why: "It's your only way to stop a diver reaching you or your carry.",
      instead: "When an enemy assassin is alive, hold it until they jump in.",
    },
    {
      mistake: "Standing with your front line.",
      why: "Paige has no escape ability and dies fast, and all her spells work from range.",
      instead: "Stay behind cover at long cast range, and let the tank take the front.",
    },
    {
      mistake: "Self-casting Guardian Ward and Divine Barrier.",
      why: "Both come back twice as fast when cast on an ally.",
      instead: "Use them on allies. Keep a self-cast for when you are the one about to die.",
    },
    {
      mistake: "Aiming for headshots or buying headshot items.",
      why: "Paige can't land critical headshots, so that damage never happens.",
      instead: "Aim at the body and spend souls on spirit and support items.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Rat King",
        why: "His banner makes his team immune to slows and cuts the damage they take. Fight away from the banner, or use Vortex Web to pull them off it.",
      },
      {
        hero: "Haze",
        why: "She goes invisible, reaches the back line and kills a fragile Paige fast. Stay inside your team and keep Captivating Read and a barrier for when she appears.",
      },
    ],
    easy: [
      {
        hero: "Abrams",
        why: "He has to walk up to your team. Slowing Hex blocks Shoulder Charge, and Captivating Read pins him before he reaches your carry.",
      },
      {
        hero: "Pocket",
        why: "Affliction's damage over time is soaked by Plot Armor barriers and healed back by Rallying Charge. Cast Captivating Read on his suitcase so he is pinned when he pops out.",
      },
    ],
  },
};
