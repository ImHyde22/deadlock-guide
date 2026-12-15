import type { HeroGuide } from "../types";

export const kelvin: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Slow and freeze the enemy, heal your team with grenades, and drop Frozen Shelter to save a fight or an objective at the last moment.",
  tldr: [
    "Lane: throw Frost Grenade on the enemy and your partner at once, and beam the enemy when they step up.",
    "After lane: lead rotations with Ice Path and fight next to your team, never ahead of it.",
    "Your trick: Frozen Shelter also makes objectives invulnerable. Drop it on your Guardian, Walker or Patron to stop a push cold.",
  ],
  abilities: {
    1: [
      "One grenade can heal your ally and slow the enemy at the same time. Aim it at the spot between them.",
      "The second upgrade freezes stamina regen, so enemies in the cloud can't dash out. Throw it before a chase, not after.",
      "Charge items (Extra Charge, Rapid Recharge) give you more grenades. That's why nearly every Kelvin buys them.",
    ],
    2: [
      "Your team can ride it too. Draw it toward the fight so everyone arrives faster, or away from it to escape.",
      "Dash or crouch moves you up and down while on it. Go high to cross buildings and come down behind enemies.",
      "With its upgrades you get bullet resist and spirit power while on the path, so fight from it when you can.",
    ],
    3: [
      "Start it on a target already slowed by a grenade, so they can't walk out of range before it ramps up.",
      "The first upgrade also cuts their fire rate. Beam the gun carry who is shooting your team.",
      "The last upgrade fires two extra beams at enemies near your target, so it gets much stronger in teamfights.",
    ],
    4: [
      "Bullets and abilities can't cross the dome wall. Cast it on yourself or an ally who's about to die.",
      "Enemies who follow you inside are slowed while your team regenerates. Punish them for it.",
      "The second upgrade makes it last longer and cuts the fire rate of enemies caught inside.",
      "The last upgrade purges debuffs from your team. Save it for burns, bleeds and anti-heal.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, next to your lane partner.",
      goal: "Keep your partner topped up and make every enemy trade cost them more than you.",
      do: [
        "Last-hit with Arctic Beam when it won't cost you a trade. It claims the souls for you.",
        "Shoot the enemy duo between grenade cooldowns. Your gun is weak, but the chip damage adds up.",
        "Back off when your grenades are both on cooldown. You have no escape until Ice Path is up.",
      ],
      spike: "Extra Charge in the first minute: two grenades plus one, so you out-heal any early trade.",
    },
    mid: {
      where: "With your team, on Ice Path toward whatever objective you're taking next.",
      goal: "Win team fights by slowing the enemy and out-healing them, then take Guardians and the Mid-Boss.",
      do: [
        "Lead your team to fights on Ice Path, so you arrive together and first.",
        "Throw grenades on the Mid-Boss fight from the side: they heal your team and slow enemies trying to steal it.",
        "Grenade your frontline as they take the first hits, so they can stay in the fight longer.",
      ],
      spike: "Rapid Recharge around 12 to 17 minutes: three or four grenades per fight.",
    },
    late: {
      where: "Behind your frontline, where you can see both your carry and the enemy divers.",
      goal: "Keep your team alive through the enemy engage, then win the fight with slows and beams.",
      do: [
        "Hold Frozen Shelter until the enemy commits their ultimates. A dome cast too early gets waited out.",
        "Spread grenades across your whole team instead of healing only one hero.",
        "Stay out of the enemy's first dive. A dead Kelvin heals nobody.",
      ],
      spike: "Superior Cooldown: grenades and beam come back fast enough for every fight to have two waves.",
    },
  },
  playstyles: [
    {
      id: "spirit-damage",
      name: "Spirit damage support",
      idea: "Turn your grenades and beam into real damage, so Kelvin heals the team and also kills the heroes in his zone.",
      why: [
        "Arctic Beam ramps up the longer you hold it, so Mystic Vulnerability and Escalating Exposure stack fast on one target.",
        "Torment Pulse hits the two closest enemies all the time. Kelvin is often close because his beam and grenades are short range.",
        "Trophy Collector rewards assists, and a support who slows everyone gets an assist on almost every kill.",
      ],
      howToPlay: [
        "Fight close with the team. Beam the most dangerous enemy and keep it on them.",
        "Use grenades on enemies first and allies second. Your damage is part of the plan here.",
        "Spirit Burn and Healbane cut enemy healing, so focus their healer or lifesteal hero.",
      ],
      skillOrder: ["Frost Grenade", "Arctic Beam", "Ice Path", "Frozen Shelter"],
      items: {
        laning: [
          { item: "Extra Charge", why: "A third grenade. Nine in ten of these players buy it first." },
          { item: "Extra Spirit", why: "More grenade damage and healing at the same time." },
          { item: "Trophy Collector", why: "Assists give you souls, sprint and range for the rest of the game." },
        ],
        mid: [
          { item: "Healbane", why: "Your grenades and beam cut healing on everyone they touch. Three in four buy it." },
          { item: "Torment Pulse", why: "Constant damage on the two closest enemies while you beam them." },
          { item: "Mystic Vulnerability", why: "Your spirit damage lowers spirit resist, so your beam ramps even harder." },
        ],
        late: [
          { item: "Escalating Exposure", why: "Every beam tick stacks more spirit damage on the target." },
          { item: "Boundless Spirit", why: "A big spirit power boost for grenades, beam and dome healing." },
          { item: "Spirit Burn", why: "Your beam passes the damage needed quickly, so it triggers burn and heavy anti-heal." },
        ],
      },
      situational: [
        { item: "Rapid Recharge", why: "Half of these players still add it mid game for more grenades." },
        { item: "Superior Cooldown", why: "Late, when you want the beam and dome back sooner." },
        { item: "Divine Barrier", why: "When your carry keeps dying to burst or debuffs: barrier and cleanse on a short cooldown." },
      ],
      weakAgainst: [
        "Long-range heroes who stay out of beam and grenade range.",
        "Spirit resist stacking, which hits both your damage and your slows.",
      ],
      coreItems: ["Torment Pulse", "Trophy Collector", "Mystic Vulnerability", "Escalating Exposure", "Spirit Burn"],
    },
    {
      id: "grenade-bruiser",
      name: "Sturdy grenade spammer",
      idea: "Take the two vests early so you can stand in the fight, then stack charges and cooldowns for an endless stream of grenades.",
      why: [
        "Battle Vest and Enchanter's Emblem give resist and power while you stay above 65% health, and your own grenades keep you there.",
        "Rapid Recharge turns Frost Grenade into three or four casts per fight, which is both your healing and your slow.",
        "Tankbuster adds bonus damage to big hits, so the grenades still hurt tanks late.",
      ],
      howToPlay: [
        "Stand with your frontline and throw grenades on cooldown. Never sit on a full set of charges.",
        "Heal yourself with your own grenades to stay above 65% and keep both vests active.",
        "Imbue Compress Cooldown on Frozen Shelter, so you have it for most fights instead of one in three.",
      ],
      skillOrder: ["Frost Grenade", "Arctic Beam", "Ice Path", "Frozen Shelter"],
      items: {
        laning: [
          { item: "Extra Charge", why: "The extra grenade, bought in the first minute." },
          { item: "Battle Vest", why: "Bullet resist and weapon damage while healthy, so gun lanes can't bully you." },
          { item: "Enchanter's Emblem", why: "Spirit resist, spirit power and cooldown reduction while above 65% health." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "The heart of this build: more grenades, faster. Seven in ten buy it." },
          { item: "Healbane", why: "Cuts enemy healing with every grenade that hits them." },
          { item: "Healing Booster", why: "Bigger grenade heals and a bigger dome regen." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Every ability back faster, so the grenade stream never stops." },
          { item: "Tankbuster", why: "Extra damage on big spirit hits, scaled by the target's health." },
          { item: "Compress Cooldown", why: "Imbue it on Frozen Shelter for a dome in almost every fight." },
        ],
      },
      situational: [
        { item: "Greater Expansion", why: "Wider grenades and a bigger dome when fights are spread out." },
        { item: "High-Velocity Rounds", why: "In lane if your gun keeps missing: faster bullets and a bit of damage." },
      ],
      weakAgainst: [
        "Burst damage that drops you under 65% at once and turns both vests off.",
        "Teams that stack anti-heal, since most of your value is healing.",
      ],
      coreItems: ["Battle Vest", "Enchanter's Emblem", "Rapid Recharge", "Tankbuster", "Compress Cooldown"],
    },
    {
      id: "healer",
      name: "Pure healer",
      idea: "Buy every item that saves an ally, so Kelvin is the reason your carry never dies.",
      why: [
        "Healing Booster boosts grenade heals and dome regen, the two things Kelvin does every fight.",
        "Guardian Ward, Rescue Beam and Divine Barrier add three more saves on top of Frozen Shelter.",
        "Refresher and Transcendent Cooldown bring your dome and items back for a second save in the same fight.",
      ],
      howToPlay: [
        "Pick your carry and watch their health bar more than the enemy.",
        "Use small saves first (grenade, Guardian Ward), then Rescue Beam, then Frozen Shelter as the last one.",
        "Rescue Beam pulls an ally to you. Use it to drag a diving carry back out of a bad fight.",
      ],
      skillOrder: ["Frost Grenade", "Arctic Beam", "Ice Path", "Frozen Shelter"],
      items: {
        laning: [
          { item: "Extra Charge", why: "More grenades means more healing, from minute 3." },
          { item: "Sprint Boots", why: "Kelvin rotates a lot between allies. This gets you there faster." },
          { item: "Trophy Collector", why: "Assists give you souls, range and speed for the whole game." },
        ],
        mid: [
          { item: "Healing Booster", why: "Every grenade and every dome heals more. Two in three buy it." },
          { item: "Guardian Ward", why: "A cheap barrier on your carry, with a short cooldown when cast on an ally." },
          { item: "Rescue Beam", why: "Heals your ally and you, and can pull them out of danger." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Your heals and your dome come back faster." },
          { item: "Divine Barrier", why: "A big barrier and debuff cleanse on your carry." },
          { item: "Transcendent Cooldown", why: "Cuts item cooldowns too, so your saves come back sooner." },
        ],
      },
      situational: [
        { item: "Arcane Surge", why: "If your grenades keep falling short: a dash-jump gives the next ability extra range and power." },
        { item: "Refresher", why: "Very late: a second Frozen Shelter in the same fight." },
      ],
      weakAgainst: [
        "Heavy anti-heal, which cuts almost everything you do.",
        "Divers who kill you first, since this build has very little damage to fight back.",
      ],
      coreItems: ["Guardian Ward", "Divine Barrier", "Rescue Beam", "Healing Booster", "Arcane Surge"],
    },
  ],
  mistakes: [
    {
      mistake: "Dropping Frozen Shelter at the first sign of a fight.",
      why: "Enemies wait outside until it ends, then fight anyway, and your ultimate is gone.",
      instead: "Hold it until enemy ultimates are used or a teammate is about to die.",
    },
    {
      mistake: "Sweeping Arctic Beam across several enemies.",
      why: "The damage and slow only grow while you hold it on one target.",
      instead: "Pick one hero and keep the beam on them until they die or escape.",
    },
    {
      mistake: "Beaming in the open.",
      why: "You walk slowly while beaming, so enemies can shoot you freely.",
      instead: "Beam from behind cover, from Ice Path, or from inside your own dome.",
    },
    {
      mistake: "Throwing both grenades at enemies right before a fight.",
      why: "Then you have nothing to heal with when your team takes damage.",
      instead: "Keep one charge for healing until the fight is clearly won or lost.",
    },
    {
      mistake: "Drawing Ice Path into the enemy team.",
      why: "Enemies can walk on it too. You've given them a ramp to chase you.",
      instead: "Draw it toward cover or toward your team, and only toward enemies when your team is following.",
    },
    {
      mistake: "Fighting in front of your team.",
      why: "Kelvin's damage is short range and his escape is slow. He dies fast when focused alone.",
      instead: "Stay one step behind your frontline and let them take the first hits.",
    },
    {
      mistake: "Using the dome when the whole team is already scattered.",
      why: "The dome only helps who is inside. One hero in a dome usually still dies after it ends.",
      instead: "Call the dome out loud, then cast it where most of your team can reach.",
    },
    {
      mistake: "Skipping charge items.",
      why: "Frost Grenade is your heal, your slow and your damage. Fewer grenades means less of everything.",
      instead: "Buy Extra Charge in lane and upgrade to Rapid Recharge mid game.",
    },
  ],
  matchups: {
    hard: [
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "His long-range poke barely matters against your grenade heals, and Ice Path reaches him when he sets up far away.",
      },
      {
        hero: "Deadman Danny",
        why: "Cold effects drain his jetpack heat, so grenades and beam cut his flights short. Beam him as soon as he takes off.",
      },
    ],
  },
  farming: [
    "Ice Path is one of the fastest ways across the map. Use it to reach far box routes and get back to lane before the next wave.",
  ],
};
