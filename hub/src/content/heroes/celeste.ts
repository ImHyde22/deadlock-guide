import type { HeroGuide } from "../types";

export const celeste: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Fight from mid range: mark enemies with light so every shot burns and heals you, rain down beams, and bounce your ultimate through the whole enemy team.",
  tldr: [
    "Lane: hit both enemies with Light Eater, then shoot them. Each marked hit deals extra spirit damage and heals you.",
    "After lane: land Radiant Daggers on heroes to stack its damage buff, then take fights while the stacks last.",
    "Your trick: cast Dazzling Trick when a diver lands on you. If they break the prism, they get silenced right next to you.",
  ],
  abilities: {
    1: [
      "Cast it, then shoot or melee for the full 8 seconds. The mark is wasted if you stop attacking.",
      "Melee hits trigger the bonus damage too. A heavy melee on a marked enemy is a big hit.",
      "Aim the cone at two enemies at once: twice the lifesteal for one cast.",
      "You stall in the air while casting, so jumping before you cast makes you harder to hit.",
    ],
    2: [
      "The prism blocks all damage, not just bullets. Pop it as the enemy burst starts.",
      "It lasts only a few seconds. Cast it at the moment of contact, not while you walk in.",
      "With the last upgrade your ultimate can bounce off it, which refreshes the prism. Cast both together in a big fight.",
    ],
    3: [
      "The beam lands after a short delay. Aim where the target will be, or on someone already slowed.",
      "Each hero hit adds a spirit damage stack that lasts 30 seconds, up to six. Keep landing it to keep the stacks.",
      "The first upgrade adds two more charges: three beams in a row is your burst.",
      "It reaches the whole height of the map. Cast it on a building to hit enemies on every floor.",
    ],
    4: [
      "You can hold it as long as you like and it fires on release. Wait for the enemies to bunch up.",
      "It bounces between enemies and picks heroes first. Throw it into a group, not at a lone target.",
      "The slow and shorter dashes stop the enemy team from escaping. Follow up with Radiant Daggers on the slowed group.",
    ],
  },
  phases: {
    laning: {
      where: "Mid range behind your troopers, just inside Light Eater range of the enemy duo.",
      goal: "Win the poke war and stay full health through lifesteal.",
      do: [
        "Shoot your own orbs first. High-Velocity Rounds makes them easy to hit.",
        "Throw Radiant Daggers on an enemy who stands still to shoot an orb.",
        "Keep the prism up your sleeve for their all-in, not for poke.",
      ],
      spike: "Radiant Daggers with its first upgrade: three beams for one burst.",
    },
    mid: {
      where: "With your team, one step behind the frontline.",
      goal: "Win small fights with poke and lifesteal, then push objectives.",
      do: [
        "Start fights by landing a beam on a hero, so you fight with a fresh stack.",
        "Mark the enemy frontline with Light Eater and heal off them while your team does the damage.",
        "Watch for divers. Save Dazzling Trick for whoever jumps on you.",
      ],
      spike: "Torment Pulse around 12 to 15 minutes: damage on anyone who gets close to you.",
    },
    late: {
      where: "Behind your frontline, at the edge of the fight.",
      goal: "Hit the whole enemy team with Shining Wonder and keep yourself alive.",
      do: [
        "Hold Shining Wonder until their team groups around an objective or a choke.",
        "Keep three Radiant Daggers charges for the moment your ultimate lands.",
        "Don't stand in front. You're the damage, and losing you loses the fight.",
      ],
      spike: "Greater Expansion: bigger cone, bigger beams, more bounces in range.",
    },
  },
  playstyles: [
    {
      id: "hybrid-gunner",
      name: "Light-marked gunner",
      idea: "Use Light Eater to turn your gun into a spirit weapon, then shoot more often and faster with every ability you cast.",
      why: [
        "A marked enemy takes extra spirit damage from every bullet, so gun items count twice for Celeste.",
        "Spellslinger stacks fire rate each time you cast, and Celeste casts a lot: beams, cone, prism.",
        "Opening Rounds adds weapon damage against healthy targets, which is when your poke starts.",
      ],
      howToPlay: [
        "Mark, shoot, cast, shoot. Keep your gun firing between every ability.",
        "Take long trades from mid range. Lifesteal on marked targets lets you outlast them.",
        "Late, cast an ability before every engagement so your Spellslinger stacks are up.",
      ],
      skillOrder: ["Light Eater", "Radiant Daggers", "Shining Wonder", "Dazzling Trick"],
      items: {
        laning: [
          { item: "Extra Regen", why: "Nearly every Celeste starts with it: steady healing through lane poke." },
          { item: "High-Velocity Rounds", why: "Faster bullets for orbs and for hitting marked targets at range." },
          { item: "Mystic Expansion", why: "Imbue on Light Eater: a bigger cone marks both lane enemies." },
        ],
        mid: [
          { item: "Opening Rounds", why: "Extra weapon damage while the target is above half health, and more bullet speed." },
          { item: "Weapon Shielding", why: "A barrier when a gun carry focuses you." },
          { item: "Healbane", why: "Cuts enemy healing with your spirit damage, bought in most games." },
          { item: "Torment Pulse", why: "Damage to anyone who walks up to you, plus health." },
        ],
        late: [
          { item: "Spellslinger", why: "Fire rate and reload speed that stack with every cast." },
          { item: "Witchmail", why: "Spirit resist, and enemy spirit hits shorten your cooldowns." },
        ],
      },
      situational: [
        { item: "Suppressor", why: "Against gun carries: your spirit damage lowers their fire rate." },
        { item: "Greater Expansion", why: "When you need a wider cone to mark more enemies." },
      ],
      weakAgainst: [
        "Bullet resist and evasion stacks on the enemy carry.",
        "Divers who reach you once your prism is used.",
      ],
      coreItems: ["Spellslinger", "Witchmail", "Suppressor", "Opening Rounds"],
    },
    {
      id: "frost-control",
      name: "Frost control brawler",
      idea: "Slow and freeze enemies near you, then burn them with Torment Pulse and marked shots while they can't leave.",
      why: [
        "Light Eater, Torment Pulse and your gun all work best up close. Cold Front and Arctic Blast keep enemies there.",
        "Frozen and slowed enemies can't dodge Radiant Daggers' delayed beam.",
        "Weapon and spirit shielding give you the health to stand at short range.",
      ],
      howToPlay: [
        "Stand a little closer than the other builds. Your damage is a short-range area around you.",
        "Open with Cold Front or Arctic Blast, then drop Radiant Daggers on the frozen enemies.",
        "Peel for your carry: freeze whoever dives them.",
      ],
      skillOrder: ["Light Eater", "Radiant Daggers", "Shining Wonder", "Dazzling Trick"],
      items: {
        laning: [
          { item: "Extra Regen", why: "Lane sustain that adds up over minutes." },
          { item: "High-Velocity Rounds", why: "Easier orbs and easier poke." },
          { item: "Cold Front", why: "A slow on demand, so your beam and cone always land." },
        ],
        mid: [
          { item: "Arctic Blast", why: "Upgrades Cold Front: freezes, then slows, a whole group." },
          { item: "Torment Pulse", why: "Constant damage to the two closest enemies. The spike of this build." },
          { item: "Healbane", why: "Your spirit damage cuts their healing, bought by most of these Celestes." },
        ],
        late: [
          { item: "Greater Expansion", why: "Bigger freeze, bigger cone, bigger beams." },
          { item: "Spirit Lifesteal", why: "Heal from all your spirit damage, not just on marked targets." },
        ],
      },
      situational: [
        { item: "Alchemical Fire", why: "A damage zone that also lowers bullet resist, for teams that fight in one spot." },
        { item: "Spirit Shielding", why: "A barrier against spirit burst heroes who dive you." },
      ],
      weakAgainst: [
        "Long-range poke heroes who never come close.",
        "Debuff cleanses that remove your slows.",
      ],
      coreItems: ["Arctic Blast", "Alchemical Fire", "Cold Front", "Torment Pulse", "Weapon Shielding"],
    },
    {
      id: "dagger-caster",
      name: "Dagger burst caster",
      idea: "Stack charges and cooldown reduction so Radiant Daggers rains down again and again.",
      why: [
        "Radiant Daggers uses charges, so Extra Charge and Rapid Recharge add more beams per fight.",
        "More beams means more hero hits, which keeps all six damage stacks up all fight.",
        "Superior Cooldown and Tankbuster make each beam come back faster and hit harder.",
      ],
      howToPlay: [
        "Stay at the back and cast beams onto whoever stands still.",
        "Dump several beams on one spot for a burst, then reposition while they recharge.",
        "Use Warp Stone or the prism to escape divers: you have little health in this version.",
      ],
      skillOrder: ["Light Eater", "Radiant Daggers", "Shining Wonder", "Dazzling Trick"],
      items: {
        laning: [
          { item: "Extra Regen", why: "Lane healing you keep all game." },
          { item: "Mystic Expansion", why: "More range and radius on your main ability." },
          { item: "Mystic Burst", why: "Bonus damage on every beam that lands." },
        ],
        mid: [
          { item: "Extra Charge", why: "One more Radiant Daggers charge." },
          { item: "Rapid Recharge", why: "More charges, recharged faster: the core of the build." },
          { item: "Spirit Lifesteal", why: "Heal from your beams, bought in nine of ten of these games." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Every ability back faster, the ultimate included." },
          { item: "Tankbuster", why: "Bonus damage based on the target's current health." },
          { item: "Greater Expansion", why: "Wider beams and more range." },
        ],
      },
      situational: [
        { item: "Warp Stone", why: "Against divers: a quick teleport out." },
        { item: "Compress Cooldown", why: "Imbue on Light Eater if you want your lifesteal mark up more often." },
      ],
      weakAgainst: [
        "Fast divers who reach you before your beams land.",
        "Spirit resist stacking teams.",
      ],
      coreItems: ["Rapid Recharge", "Compress Cooldown", "Superior Cooldown", "Tankbuster", "Warp Stone"],
    },
  ],
  mistakes: [
    {
      mistake: "Casting Light Eater and then not shooting.",
      why: "The cone itself barely hurts. The damage and healing come from your attacks on marked enemies.",
      instead: "Follow every cast with a full magazine or a melee.",
    },
    {
      mistake: "Firing Shining Wonder at one hero.",
      why: "Its value is the bounces. On a lone target most of it is wasted.",
      instead: "Hold it until three or more enemies stand close together.",
    },
    {
      mistake: "Throwing Radiant Daggers at a moving hero.",
      why: "The beam lands after a delay, so a moving target walks out.",
      instead: "Aim ahead of them, or wait for a slow, a stun or an enemy channeling.",
    },
    {
      mistake: "Poking from the edge of your gun range.",
      why: "Light Eater only reaches mid range. Out there you lose the bonus damage and all your lifesteal.",
      instead: "Step in just close enough to mark them, then trade.",
    },
    {
      mistake: "Letting Radiant Daggers stacks expire.",
      why: "Each stack is extra spirit damage. Losing them before a fight costs a lot of damage.",
      instead: "Land a beam on a hero right before you take a fight.",
    },
    {
      mistake: "Standing at the front of your team.",
      why: "You have no escape except the prism, and you're the main damage.",
      instead: "Fight one step behind your tank, at the edge of the Light Eater range.",
    },
    {
      mistake: "Buying only damage against a dive team.",
      why: "Celeste dies fast once someone reaches her.",
      instead: "Add Weapon Shielding or Spirit Shielding early, depending on what kills you.",
    },
    {
      mistake: "Casting all your beams on troopers.",
      why: "Only hero hits give you stacks, and the charges are gone when a hero shows up.",
      instead: "Keep at least one charge for a hero.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Nurse Harrow",
        why: "Her leeches eat away the duration of your buffs, including your Radiant Daggers stacks. Dodge Leech Therapy and fight her from further away.",
      },
      {
        hero: "Lash",
        why: "He drops on you from the air and Death Slam lifts you out of your team. Keep the prism for his landing, and break line of sight during Death Slam: he can't grab what he can't see.",
      },
    ],
    easy: [
      {
        hero: "Vindicta",
        why: "Radiant Daggers reaches the full height of the map, so it hits her while she flies.",
      },
      {
        hero: "Venator",
        why: "His burst is close-range gunfire. Your prism blocks all of it, and breaking it silences him.",
      },
    ],
  },
};
