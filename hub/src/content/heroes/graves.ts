import type { HeroGuide } from "../types";

export const graves: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Control space with walls, summons and ghouls, then win long fights by stealing the enemy's damage and resist while you shoot.",
  tldr: [
    "Lane: keep your Jar full by standing near dying troopers, and poke with Deadheads plus your gun.",
    "After lane: group up and play around Grasping Hands. A wall in the right spot decides who can fight and who can run.",
    "Your trick: Essence Theft grows the longer you shoot one target. Pick a target and keep firing on them.",
  ],
  abilities: {
    1: [
      "The Jar only refills from deaths near you: troopers, neutral camps and heroes. Stay close to the wave so every kill counts.",
      "Deadheads chase whoever you shoot. Shoot the hero you want them on, not the troopers.",
      "The first upgrade turns every nearby death into healing. It's most of your lane sustain, which is why it's the second point.",
      "Deadheads have very little health. Throw them when the enemy is busy, not into a hero who is already shooting at you.",
    ],
    2: [
      "Enemies are rooted when they walk through the hands, so place the line across the path they need: their escape route or the gap they want to dive through.",
      "Alt-cast turns the wall sideways. Use it in corridors and on lane edges, where a sideways wall blocks the whole path.",
      "Every cast also raises a Ghoul that walks toward the enemy base. Cast it on a wave before you leave a lane and the Ghoul keeps pushing.",
      "Max it first: the last upgrade cuts a big part of the cooldown, adds a second Ghoul and roots for longer.",
    ],
    3: [
      "Passive. It ramps over about 4 seconds of shooting the same hero, and drains away quickly once you stop. Don't swap targets mid-trade.",
      "You take spirit resist from the target, so your own spirit damage hits them harder and theirs hurts you less.",
      "Melee also builds it, so a heavy melee on a rooted enemy is never wasted.",
      "The last upgrade lets all your summons apply it. Deadheads and exploding Ghouls then ramp it for you while you reposition.",
    ],
    4: [
      "The gravestone keeps raising Ghouls that walk at the enemy and explode near heroes and objectives. Place it where the fight or the push will be.",
      "Enemies can break it with two heavy melees. Put it behind your team or up on high ground where reaching it costs them.",
      "Drop it next to a Guardian or Walker you are sieging. Defenders have to choose between fighting you and clearing Ghouls.",
      "It's a 0.66 second channel. Cast it before the fight, not while you're the one being focused.",
    ],
  },
  phases: {
    laning: {
      where: "Close to your troopers, inside range of the trooper deaths that fill your Jar.",
      goal: "Win the long trade: more sustain than the enemy duo, and a steady push from Ghouls.",
      do: [
        "Take Jar of Dead first and its heal second. From then on, last-hitting also heals you.",
        "Hold Grasping Hands until an enemy is low and walking back. Root them, then shoot.",
        "Shoot the same enemy hero in each trade so Essence Theft reaches its full steal.",
      ],
      spike: "Grasping Hands plus Restorative Shot and Extra Spirit: your trades now heal you and root them.",
    },
    mid: {
      where: "With your team, on the lane or objective the team is pushing.",
      goal: "Turn your zone into objectives: Guardians, Walkers and the Mid-Boss.",
      do: [
        "Walk in front of your carry. Graves has the health and walls to stand where they can't.",
        "Before a fight, look for a choke the enemy must cross and keep Grasping Hands for it.",
        "Leave a Ghoul in each side lane you pass through. It's free pressure while you group.",
      ],
      spike: "Tesla Bullets around 10 minutes. Your shots start hitting several targets, and fights begin to favour you.",
    },
    late: {
      where: "Front line of your team, at the edge of the enemy's reach.",
      goal: "Split the enemy team with walls, then grind down whoever is on your side of them.",
      do: [
        "Wall off half their team, then turn on the half that's stuck with you.",
        "Drop the gravestone before you take a base objective, so Ghouls arrive with you.",
        "Stay grouped. Your damage is slow and steady, so you need allies to finish the fights you start.",
      ],
      spike: "Escalating Exposure or Boundless Spirit, when every Deadhead tick and Ghoul explosion lands hard.",
    },
  },
  playstyles: [
    {
      id: "tank-hybrid",
      name: "Tanky hybrid zoner",
      idea: "Stand in the middle of the fight with resist and Torment Pulse, while summons and spirit amp grind everyone down.",
      why: [
        "Graves already does damage over time from Deadheads, Ghouls and walls. Torment Pulse adds more without needing to aim.",
        "Weapon Shielding and Essence Theft's stolen spirit resist cover both damage types, so you can stand in front longer.",
        "Mystic Vulnerability and Escalating Exposure stack fast because your summons hit many times per second.",
      ],
      howToPlay: [
        "Walk up close and stay there. Torment Pulse only hits enemies near you.",
        "Use Grasping Hands to keep enemies inside your pulse range instead of letting them back off.",
        "You're the anchor, not the finisher. Soak attention while your carry picks off the targets you weakened.",
      ],
      skillOrder: ["Grasping Hands", "Essence Theft", "Jar of Dead", "Borrowed Decree"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you on hero hits. Almost every high-rank Graves buys it first." },
          { item: "Grit", why: "Cheap bullet resist so you can stand near the wave and keep collecting death." },
          { item: "Extra Spirit", why: "Deadheads and Grasping Hands scale with spirit power, and it builds into Improved Spirit." },
        ],
        mid: [
          { item: "Torment Pulse", why: "Constant spirit damage to the two closest enemies. Perfect for a hero who stands in the middle." },
          { item: "Weapon Shielding", why: "A barrier when gun carries focus you, plus bullet resist. The tank half of this build." },
          { item: "Improved Spirit", why: "Raw spirit power for every summon, wall and pulse." },
        ],
        late: [
          { item: "Mystic Vulnerability", why: "Your summons apply spirit damage constantly, so the resist cut never drops off." },
          { item: "Escalating Exposure", why: "Deadheads and Torment Pulse stack it quickly. Your spirit damage keeps rising during the fight." },
          { item: "Spirit Lifesteal", why: "All that damage over time now heals you, so you can stay in front." },
        ],
      },
      situational: [
        { item: "Enchanter's Emblem", why: "Mid game, if you're rarely low: spirit power and cooldowns while above 65% health." },
        { item: "Toxic Bullets", why: "Against healers and lifesteal: your steady fire keeps the anti-heal up." },
        { item: "Spirit Resilience", why: "If spirit burst heroes kill you before Essence Theft steals enough resist." },
      ],
      weakAgainst: [
        "Teams that kite at long range and never walk into your pulse or walls.",
        "Heavy anti-heal on you: Restorative Shot, Jar heals and lifesteal all shrink.",
      ],
      coreItems: ["Torment Pulse", "Weapon Shielding", "Escalating Exposure", "Mystic Vulnerability", "Enchanter's Emblem"],
    },
    {
      id: "gun-hybrid",
      name: "Gun hybrid",
      idea: "Lean on your gun: more bullets, more procs and Split Shot, with summons and walls as support.",
      why: [
        "Essence Theft steals weapon damage, so the more you shoot, the stronger your gun gets.",
        "Split Shot and Tesla Bullets hit several heroes at once, and grouped enemies are what your walls create.",
        "Titanic Magazine keeps you firing long enough to reach the full steal without reloading.",
      ],
      howToPlay: [
        "Fight from mid range, behind your front line, and keep shooting.",
        "Root a group with Grasping Hands, then fire Split Shot into all of them.",
        "You're squishier than the tank build. Let someone else take the first hits.",
      ],
      skillOrder: ["Grasping Hands", "Essence Theft", "Jar of Dead", "Borrowed Decree"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you on every trade, as in every Graves build." },
          { item: "Extra Spirit", why: "Your summons still do part of the damage, so spirit power stays useful." },
          { item: "Split Shot", why: "Turns each shot into several. Strong when two enemy heroes stand together in lane." },
        ],
        mid: [
          { item: "Tesla Bullets", why: "Shocks jump between enemies. The first real spike of every Graves build." },
          { item: "Titanic Magazine", why: "A huge magazine and more weapon damage, so you rarely stop shooting." },
          { item: "Spirit Shielding", why: "A barrier against spirit burst, which is what kills a gun Graves." },
        ],
        late: [
          { item: "Toxic Bullets", why: "Your bullets bleed and cut healing. Long fights are where Graves wins." },
          { item: "Capacitor", why: "Slows and stops enemy movement items, so nobody escapes your walls." },
          { item: "Boundless Spirit", why: "Late spirit power so Deadheads and Ghouls stay relevant." },
        ],
      },
      situational: [
        { item: "Extended Magazine", why: "A cheap early ammo boost if you keep reloading in trades." },
        { item: "Stamina Mastery", why: "Against divers: more dashes to step out of their engage." },
      ],
      weakAgainst: [
        "Bullet resist and Metal Skin on the enemy front line.",
        "Divers who reach you before your walls are up.",
      ],
      coreItems: ["Titanic Magazine", "Split Shot", "Spirit Shielding", "Capacitor", "Boundless Spirit"],
    },
    {
      id: "summoner",
      name: "Summoner support",
      idea: "Stretch every summon and wall with duration and spirit power, and buff your team with Heroic Aura.",
      why: [
        "Deadheads, Grasping Hands and the gravestone all last for a set time. Duration items make each cast do more.",
        "Arcane Surge after a dash-jump gives your next wall or gravestone more range, duration and power.",
        "Heroic Aura gives bullet resist to your team and a fire-rate burst on cast, so you help even when you're not hitting.",
      ],
      howToPlay: [
        "Play at the back of the front line. Your job is the wall, the gravestone and the aura, not trading shots.",
        "Dash-jump, then cast Grasping Hands or Borrowed Decree to get the Arcane Surge bonus.",
        "Pop Heroic Aura when your team commits, not before.",
      ],
      skillOrder: ["Grasping Hands", "Essence Theft", "Jar of Dead", "Borrowed Decree"],
      items: {
        laning: [
          { item: "Mystic Shot", why: "Cheap bonus spirit damage on your next bullet, for quick pokes in lane." },
          { item: "Extra Stamina", why: "More dashes for dash-jumps, which this build needs for Arcane Surge." },
          { item: "Arcane Surge", why: "Your next ability after a dash-jump gets longer, bigger and stronger." },
        ],
        mid: [
          { item: "Duration Extender", why: "Imbue it on Borrowed Decree: the gravestone stays up longer and raises more Ghouls." },
          { item: "Heroic Aura", why: "Bullet resist for your team and an active fire-rate boost for the push." },
          { item: "Improved Spirit", why: "Spirit power for every summon and wall." },
        ],
        late: [
          { item: "Superior Duration", why: "The signature item: walls, summons and the gravestone all last longer." },
          { item: "Echo Shard", why: "Recast Grasping Hands right away: two walls in one fight." },
          { item: "Boundless Spirit", why: "A big spirit power boost once the duration items are done." },
        ],
      },
      situational: [
        { item: "Toxic Bullets", why: "If the enemy heals, add anti-heal to your shots." },
        { item: "Spirit Shielding", why: "Against spirit burst heroes who focus you." },
      ],
      weakAgainst: [
        "Fast, explosive fights that end before your summons do anything.",
        "Being caught alone: this build has the least personal damage and resist.",
      ],
      coreItems: ["Arcane Surge", "Heroic Aura", "Duration Extender", "Superior Duration", "Mystic Shot"],
    },
  ],
  mistakes: [
    {
      mistake: "Throwing Grasping Hands straight at an enemy.",
      why: "They only get rooted if they walk through the line. A wall on top of them is easy to step out of.",
      instead: "Place it in the path they're about to take: behind a retreating enemy or in front of a diver.",
    },
    {
      mistake: "Swapping targets every second.",
      why: "Essence Theft needs about 4 seconds on one target and drains fast when you stop.",
      instead: "Pick one hero per trade and keep shooting them.",
    },
    {
      mistake: "Farming far away from the wave.",
      why: "The Jar only fills from deaths near you, so you end up with no Deadheads for the fight.",
      instead: "Stay close to dying troopers and camps, and throw the Jar when it's full.",
    },
    {
      mistake: "Shooting troopers while Deadheads are out.",
      why: "Deadheads go after your weapon target, so they end up on troopers instead of the enemy hero.",
      instead: "Once the Jar is thrown, shoot the hero you want them to hit.",
    },
    {
      mistake: "Placing the gravestone in the open.",
      why: "Two heavy melees break it, and an enemy standing next to it ends your Ghouls early.",
      instead: "Put it behind your team, on high ground, or next to an objective you're defending.",
    },
    {
      mistake: "Using Grasping Hands only for damage.",
      why: "The root and the wall are worth far more than the damage, and the cooldown is long until it's maxed.",
      instead: "Keep it for a catch, a save or to split their team.",
    },
    {
      mistake: "Pushing alone after lane.",
      why: "Graves's damage is slow. Alone, a burst hero kills you before your summons get going.",
      instead: "Let Ghouls push the side lanes for you and stay with the team.",
    },
    {
      mistake: "Leaving lanes without a Ghoul.",
      why: "Every Grasping Hands raises a Ghoul that pushes on its own. A wasted cast is wasted pressure.",
      instead: "When the cooldown is up and you're leaving, cast it on the wave first.",
    },
    {
      mistake: "Channeling Borrowed Decree while focused.",
      why: "You stand still for a moment, which is often all a burst hero needs.",
      instead: "Cast it from behind your team before the enemy commits.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "Lightning Ball and Storm Cloud hit you from range, and Static Charge stuns you before you can wall. Buy Spirit Shielding and fight him inside cover.",
      },
      {
        hero: "Paige",
        why: "Plot Armor shields her team from your damage over time, and Bookwyrm hits from far away. Wait for Plot Armor to be spent before your big wall.",
      },
    ],
    easy: [
      {
        hero: "Abrams",
        why: "He has to walk through your walls to reach you, and Essence Theft steals his damage while he stands in your summons.",
      },
      {
        hero: "Billy",
        why: "A melee brawler who must stay close. Put a wall between you so he has to cross it, then back off while your summons hit him.",
      },
    ],
  },
  farming: [
    "Neutral camps fill the Jar faster than troopers, so clearing a camp between waves gives you a ready Jar for the next fight.",
    "Each Grasping Hands Ghoul walks down the lane on its own. Leave one in a side lane before rotating.",
  ],
};
