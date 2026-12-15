import type { HeroGuide } from "../types";

export const warden: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hold the front with your gun and barrier, cripple enemy damage with Alchemical Flask, and drain the whole enemy team with Last Stand.",
  tldr: [
    "Lane: throw Alchemical Flask before every trade. They deal less damage and move slower, so you win the exchange.",
    "After lane: lead fights from the front. Your gun scales well, and Last Stand wins any fight where enemies stand close together.",
    "Your trick: Binding Word only roots heroes who stay near. Flask them first, because slowed heroes with less stamina can't get away in time.",
  ],
  abilities: {
    1: [
      "Throw it before you start shooting. The weapon damage cut lasts 7s, so the whole trade goes your way.",
      "Aim at the enemy carry first, or at two heroes standing together.",
      "The first upgrade takes a stamina away: one less dash to escape Binding Word or Last Stand.",
      "Max it first: the last upgrade drops the cooldown from 12s to 5s and adds a fire rate cut.",
    ],
    2: [
      "Use it as you walk in or the moment you get focused. Waiting until you're nearly dead wastes the barrier.",
      "The speed boost is also your escape when a gank arrives.",
      "The second upgrade cuts the cooldown from 40s to 16s, so you can use it in almost every trade.",
      "The last upgrade adds debuff resist and makes the barrier grow with spirit power, which hybrid builds use.",
    ],
    3: [
      "Cast it on heroes who can't move away: slowed by Flask, reloading, or with their dash already used.",
      "Heroes with a ready dash or teleport escape it easily. Wait until they spend it.",
      "The first upgrade makes your bullets hit 20% harder on the rooted hero. Empty your magazine into them.",
      "The last upgrade silences them until they escape or get rooted, so they can't use an ability to get out.",
    ],
    4: [
      "Two seconds of charge-up before the pulses start. Until the last upgrade, a stun cancels it.",
      "Cast it in the middle of two or more enemies. The radius is 11m, and slowed heroes can't walk out of it.",
      "It heals you for most of the damage it deals to heroes, so a low-health Warden in the middle of their team can come out full.",
      "Max it second: the middle upgrade adds damage, lifesteal and takes 40s off the cooldown.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, in gun range of the enemy laner.",
      goal: "Win the trades with Flask and gun, then take the first kill with Binding Word.",
      do: [
        "Flask the enemy as they step up to last-hit, then shoot while their damage is cut.",
        "Look for Binding Word when an enemy is slowed or low, and shoot the rooted hero.",
        "Put your early points into Flask. A short-cooldown Flask means you can trade every few seconds.",
      ],
      spike: "Last Stand unlocked plus a third point in Flask.",
    },
    mid: {
      where: "At the front of your team, rotating between side lanes and objectives.",
      goal: "Win group fights with Last Stand and turn them into Guardians, Walkers and the Mid-Boss.",
      do: [
        "Gank side lanes: Flask, Binding Word, then shoot.",
        "Fight around objectives and in tight spaces, where enemies can't spread out of Last Stand.",
        "Farm camps between fights. Your gun items are expensive and you need them on time.",
      ],
      spike: "Mercurial Magnum, the item most Wardens build toward.",
    },
    late: {
      where: "Frontline, close enough to reach two or more enemies with Last Stand.",
      goal: "Take the enemy's focus and win the fight with one well-timed Last Stand.",
      do: [
        "Flask the enemy carry as the fight starts: their best shooter loses a big part of their damage.",
        "Wait for the enemy's stuns and knockdowns to be used before you cast Last Stand.",
        "After the fight, Binding Word the hero running away at low health.",
      ],
      spike: "Spiritual Overflow: fire rate, spirit power and lifesteal that charge up as you shoot.",
    },
  },
  playstyles: [
    {
      id: "gun-frontliner",
      name: "Gun frontliner",
      idea: "Build a strong gun with a big magazine, keep enough health and speed to stand in front, and win long fights.",
      why: [
        "Warden's abilities weaken and hold enemies in place, which is exactly what a gun needs to land long bursts.",
        "Titanic Magazine and Swift Striker mean you rarely reload, and Quicksilver Reload on Flask refills you each throw.",
        "Fleetfoot, Enduring Speed and Fortitude keep you mobile and healthy at the front without buying a full tank build.",
      ],
      howToPlay: [
        "Shoot all fight long. Abilities set up the damage, your gun deals it.",
        "Stand slightly in front of your team: Flask and Willpower let you win the trade that starts the fight.",
        "Use Last Stand to finish a fight that's already going your way, not to start one alone.",
      ],
      skillOrder: ["Alchemical Flask", "Last Stand", "Willpower", "Binding Word"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Nearly every Warden buys it first: faster bullets for lane trades." },
          { item: "Opening Rounds", why: "Extra damage on healthy enemies, so your first shots after a Flask hit harder." },
          { item: "Titanic Magazine", why: "Twice the ammo and more weapon damage. A signature item of this build." },
        ],
        mid: [
          { item: "Quicksilver Reload", why: "Imbue it on Alchemical Flask: every throw reloads you and adds fire rate." },
          { item: "Fleetfoot", why: "No slow while shooting, plus speed and slow resist on use. Eight in ten players of this build buy it." },
          { item: "Swift Striker", why: "A big fire rate boost for your main damage source." },
          { item: "Bullet Resist Shredder", why: "Flask's spirit damage triggers it, so your whole team shoots through their armor." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "The upgrade of Quicksilver Reload: more fire rate and bonus damage on every Flask." },
          { item: "Spiritual Overflow", why: "Charges up as you shoot: fire rate, spirit power and lifesteal for long fights." },
          { item: "Spirit Resilience", why: "Extra spirit resist when you drop low, against the casters who burst frontliners." },
        ],
      },
      situational: [
        { item: "Fortitude", why: "When you take poke between fights: lots of health and regen while you're not being hit." },
        { item: "Enduring Speed", why: "Against heavy slows: you keep your speed and can still reach your targets." },
        { item: "Toxic Bullets", why: "Against healers and lifesteal: your bullets cut their healing and bleed them." },
      ],
      weakAgainst: [
        "Bullet resist items and heroes who blunt sustained gunfire.",
        "Long-range heroes who poke you down before you reach Last Stand range.",
      ],
      coreItems: ["Bullet Resist Shredder", "Fortitude", "Titanic Magazine", "Swift Striker", "Enduring Speed"],
    },
    {
      id: "dive-hybrid",
      name: "Dash-in hybrid",
      idea: "Mix gun and spirit power with dash and teleport items, so you can jump into the enemy backline and Last Stand them there.",
      why: [
        "Kinetic Dash and Arcane Surge both trigger on a dash-jump: one move gives you fire rate and a stronger next ability.",
        "Arcane Surge before Last Stand or Willpower means a longer drain or a bigger barrier.",
        "Warp Stone carries Last Stand to heroes who stand far apart, and Healbane stops healers undoing your drain.",
      ],
      howToPlay: [
        "Look for enemies grouped in the back. Warp Stone in, dash-jump, then Last Stand.",
        "Play more aggressively than the gun build: you have the tools to go in and the drain to survive.",
        "When Last Stand is down, play like a normal gun hero until it's back.",
      ],
      skillOrder: ["Alchemical Flask", "Last Stand", "Willpower", "Binding Word"],
      items: {
        laning: [
          { item: "Battle Vest", why: "Almost every player of this build buys it: damage and fire rate while healthy." },
          { item: "Restorative Shot", why: "Heals you every few seconds in lane, so you can keep trading." },
          { item: "Quicksilver Reload", why: "Imbued on Flask, it reloads you mid-trade. Bought early here." },
          { item: "Kinetic Dash", why: "Fire rate and extra ammo after each dash-jump: the core of the build." },
        ],
        mid: [
          { item: "Warp Stone", why: "Teleport into the enemy team with bullet resist, right before Last Stand." },
          { item: "Improved Spirit", why: "More Last Stand and Flask damage, and a bigger Willpower barrier." },
          { item: "Arcane Surge", why: "Dash-jump, then cast Last Stand for extra duration and spirit power." },
          { item: "Healbane", why: "Your Flask and Last Stand apply it, so enemy healing can't outpace your drain." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "Upgrades Quicksilver Reload for more fire rate and damage." },
          { item: "Spiritual Overflow", why: "The most common late item here: fire rate, spirit power and lifesteal." },
          { item: "Spirit Lifesteal", why: "Heals you off Flask and Last Stand damage on top of the ult's own drain." },
        ],
      },
      situational: [
        { item: "Boundless Spirit", why: "Very late, if your Last Stand is winning fights and you want it to hit harder." },
        { item: "Spirit Resilience", why: "When casters burst you as you land in their backline." },
      ],
      weakAgainst: [
        "Teams with knockdowns and stuns saved for your dive.",
        "Losing games, where diving into five enemies has no follow-up.",
      ],
      coreItems: ["Kinetic Dash", "Arcane Surge", "Warp Stone", "Healbane", "Improved Spirit"],
    },
  ],
  mistakes: [
    {
      mistake: "Casting Last Stand far from the enemy.",
      why: "The radius is 11m. Enemies just walk out and you've spent a long cooldown.",
      instead: "Flask them first so they're slow, then cast it in the middle of them.",
    },
    {
      mistake: "Starting Last Stand while their stuns are still ready.",
      why: "Before the last upgrade, a stun during the 2s charge-up cancels the whole ultimate.",
      instead: "Wait until their stuns and knockdowns are used, or get the last upgrade first.",
    },
    {
      mistake: "Using Binding Word on a hero with a dash ready.",
      why: "They simply move away before the root triggers.",
      instead: "Cast it after they dash, or after Flask slows them and takes their stamina.",
    },
    {
      mistake: "Throwing Flask in the middle of the trade.",
      why: "Its value is the damage cut. Thrown late, they already dealt their burst.",
      instead: "Open every trade with Flask, then shoot.",
    },
    {
      mistake: "Saving Willpower until you're almost dead.",
      why: "The barrier is small against a full burst, and the cooldown is short anyway.",
      instead: "Use it at the start of a fight or the moment you're focused.",
    },
    {
      mistake: "Buying only tank items.",
      why: "Warden's damage comes from his gun. A Warden with no damage gets ignored.",
      instead: "Follow a gun build and add one or two defensive items when needed.",
    },
    {
      mistake: "Hanging behind your team.",
      why: "Last Stand needs enemies close, and your barrier and drain are built to take hits.",
      instead: "Stand at the front, next to your tank or as the tank.",
    },
    {
      mistake: "Using Last Stand to finish one low enemy.",
      why: "It has a very long cooldown and is your best teamfight button.",
      instead: "Finish single targets with Binding Word and gun. Save the ult for two or more enemies.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Apollo",
        why: "Itani Lo Sahn stops you from acting or healing, which shuts down Last Stand. Keep your ult until he has used his.",
      },
      {
        hero: "Lash",
        why: "Death Slam lifts and stuns you, cancelling Last Stand's charge-up, and Grapple escapes Binding Word. Bait Death Slam first, and Bind him after he grapples.",
      },
      {
        hero: "Seven",
        why: "Static Charge stuns you as you start Last Stand, and Storm Cloud hits you from range. Break line of sight during Storm Cloud and ult after Static Charge is spent.",
      },
    ],
    easy: [
      {
        hero: "Mo & Krill",
        why: "He has to fight close, inside your Last Stand, where your drain heals more than his Scorn. Flask him before he Burrows in.",
      },
      {
        hero: "Grey Talon",
        why: "He stands still to charge his shots, so Binding Word roots him easily. Wait until Rain of Arrows is used, then go.",
      },
      {
        hero: "Wraith",
        why: "Flask cuts her Full Auto damage right when she needs it. Bind her after she spends Project Mind.",
      },
    ],
  },
};
