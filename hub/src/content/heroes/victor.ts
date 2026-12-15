import type { HeroGuide } from "../types";

export const victor: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Walk into the middle of the enemy team, hurt everyone near you, and refuse to die: your ultimate brings you back once per fight.",
  tldr: [
    "Lane: take a few hits on purpose, then answer with a full Pain Battery and win the trade back with Jumpstart regen.",
    "After lane: stand inside the enemy team with Aura of Suffering on. Healing and cooldown items keep you there.",
    "Your trick: with Shocking Reanimation ready, you can't die in one fight. Dive when it's up, play safe when it's down.",
  ],
  abilities: {
    1: [
      "It fills from any damage you take, including your own Aura and Jumpstart. Turn both on before a fight to arrive with it charged.",
      "The bolts fan out in a cone. Fire it from close range so most bolts land on one hero, or aim at a group to hit several.",
      "Each target is hit only once per cast, so a crowd is worth more than a lone hero.",
      "Max it first. The last upgrade heals you for part of your missing health on every hero hit, best when you're low.",
    ],
    2: [
      "The self-damage is a share of your current health. Cast it when you're low and it costs you almost nothing.",
      "It's your only burst of speed. Save one charge to escape, or to catch a hero who tries to walk out of your aura.",
      "The damage it deals to you charges Pain Battery, so Jumpstart then Battery is a free combo.",
      "The last upgrade adds a second charge and debuff resist, which shortens slows, stuns and anti-heal on you.",
    ],
    3: [
      "The damage keeps climbing the longer it stays on. Turn it on as you walk in and leave it on; toggling resets the ramp.",
      "It hurts you too. Without healing items it drains you faster than you'd like, so get Spirit Lifesteal early.",
      "The first upgrade slows enemies inside it, which is what stops heroes walking away from you.",
    ],
    4: [
      "It triggers on its own when you take lethal damage. Your job is to die in the right place: in the middle of the enemy team.",
      "The revive stun covers a big radius. Enemies who stay to finish you get stunned when you stand back up.",
      "You come back at half health. Fire Pain Battery and Jumpstart right after the stun, while they're still locked down.",
      "Refresher resets it, so a Refresher build can come back twice in one fight.",
    ],
  },
  phases: {
    laning: {
      where: "Close to your troopers and the enemy duo. Victor trades at short range and wins long fights.",
      goal: "Trade often, charge Pain Battery from their poke, and buy Torment Pulse.",
      do: [
        "Let the enemy poke you a little, then step in and fire Pain Battery at both heroes.",
        "Put early points into Pain Battery. The slow from its first upgrade sets up follow-up shots.",
        "Don't run Aura of Suffering in lane for long. Early on it hurts you nearly as much as them.",
      ],
      spike: "Torment Pulse: now you damage two heroes just by standing near them.",
    },
    mid: {
      where: "With your team at the objective, or walking into the closest side lane fight.",
      goal: "Be the hero they must deal with: stand on top of them while your team shoots.",
      do: [
        "Walk into their team with Aura on and stay there. Each second inside it deals more damage.",
        "Walk in through cover. Victor is slow, and open ground lets them shoot you long before you reach them.",
        "Push towers and Walkers with your team: you soak the shots so your carries don't have to.",
      ],
      spike: "Infuser: activate it inside a fight for a burst of spirit lifesteal on top of your aura.",
    },
    late: {
      where: "The very front, between the enemy carries and your own.",
      goal: "Make them spend everything on you, then revive and stun them while your team cleans up.",
      do: [
        "Dive the backline when your ultimate is up. Dying there means a big stun on their carries.",
        "Stand between their divers and your carry when your revive is down. Body-blocking still helps.",
        "Walk in first so their stuns and ultimates land on you, not on your carries.",
      ],
      spike: "Superior Cooldown: Jumpstart and your ultimate come back much faster.",
    },
  },
  playstyles: [
    {
      id: "cooldown-sustain-brawler",
      name: "Cooldown sustain brawler",
      idea: "Stand in the enemy team with your aura on, and stack cooldown and range so your heals and your revive come back faster.",
      why: [
        "Superior Cooldown and Compress Cooldown shorten Shocking Reanimation, so you have a second life in more fights.",
        "Greater Expansion widens Aura of Suffering and Torment Pulse, so more enemies take damage while you stand still.",
        "Ethereal Shift gives you a few seconds of invulnerability when the revive is down and they've focused you.",
      ],
      howToPlay: [
        "Play every fight around your revive timer. Every cooldown item makes that timer shorter.",
        "Fight in tight spaces where they can't step out of your wider aura.",
        "Late, use Ethereal Shift the moment they commit burst on you, then come out and keep pulsing.",
      ],
      skillOrder: ["Pain Battery", "Aura of Suffering", "Jumpstart", "Shocking Reanimation"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Cheap spirit power for Pain Battery and Aura. Almost every Victor starts with it." },
          { item: "Improved Spirit", why: "More spirit power right away, so your Battery bolts win trades." },
          { item: "Torment Pulse", why: "Free damage on the two closest enemies, plus health and melee resist for a brawler." },
        ],
        mid: [
          { item: "Enduring Speed", why: "Victor is slow on foot. This lets you keep up with heroes and shrug off slows." },
          { item: "Mystic Expansion", why: "Imbue it on Aura of Suffering to make the damage zone bigger." },
          { item: "Mystic Vulnerability", why: "Your aura ticks all the time, so enemies near you always have lower spirit resist." },
        ],
        late: [
          { item: "Superior Cooldown", why: "The signature item: faster Jumpstart and faster revive." },
          { item: "Greater Expansion", why: "Bigger aura and bigger Torment Pulse radius, so you hit the whole team." },
          { item: "Escalating Exposure", why: "Constant aura ticks stack its spirit amp quickly on everyone near you." },
          { item: "Ethereal Shift", why: "A few seconds of invulnerability when the revive is on cooldown." },
        ],
      },
      situational: [
        { item: "Compress Cooldown", why: "Imbue it on Shocking Reanimation when you want the revive for every big fight." },
        { item: "Warp Stone", why: "Against teams that kite you: teleport back into the middle of them." },
        { item: "Refresher", why: "Very late, when you have souls to spare: a second revive in the same fight." },
      ],
      weakAgainst: [
        "Teams that stack anti-heal: your sustain shrinks and the aura's self-damage starts to hurt.",
        "Long-range heroes who kite you and never stand inside your aura.",
      ],
      coreItems: ["Superior Cooldown", "Ethereal Shift", "Compress Cooldown", "Greater Expansion", "Warp Stone"],
    },
    {
      id: "early-sustain-brawler",
      name: "Early sustain brawler",
      idea: "The same opening, but souls go into lifesteal and healing to win fights before the cooldown items arrive.",
      why: [
        "Spirit Lifesteal heals you off every aura tick and every Battery bolt, which pays for the aura's self-damage.",
        "Healing Booster makes Jumpstart, lifesteal and Battery's heal all bigger.",
        "Infuser's active gives a big burst of spirit lifesteal and spirit power: you heal more than they can hurt you for a few seconds.",
      ],
      howToPlay: [
        "Force fights in the mid game, when enemies don't have the anti-heal or burst to kill you yet.",
        "Hit Infuser once you're in the middle of them with Aura already ramped up.",
        "This version has fewer late items, so turn early wins into towers fast. If the game drags on, move into the cooldown build.",
      ],
      skillOrder: ["Pain Battery", "Aura of Suffering", "Jumpstart", "Shocking Reanimation"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Spirit power for Battery trades in lane." },
          { item: "Improved Spirit", why: "The second spirit item that makes every bolt and tick hurt." },
          { item: "Torment Pulse", why: "This build's first big spike. Buy it before going back to lane after a few trades." },
        ],
        mid: [
          { item: "Spirit Lifesteal", why: "Pays back the health your aura and Jumpstart cost you." },
          { item: "Healing Booster", why: "Bigger regen from Jumpstart and every lifesteal tick." },
          { item: "Mystic Vulnerability", why: "Your constant aura damage keeps it applied, so all your spirit damage lands harder." },
          { item: "Infuser", why: "Its active turns a close fight: huge lifesteal for a few seconds while your aura is at full damage." },
        ],
        late: [
          { item: "Escalating Exposure", why: "Stacks fast from your aura, so the longer you stay on a hero the harder you hit them." },
          { item: "Greater Expansion", why: "Wider aura and pulse once the early items are done." },
        ],
      },
      situational: [
        { item: "Debuff Reducer", why: "Against Healbane, Toxic Bullets or Spirit Burn: anti-heal wears off sooner." },
        { item: "Spirit Resilience", why: "Against spirit burst heroes, who are what usually kill a Victor." },
        { item: "Dispel Magic", why: "Against stuns and silences that stop you walking in." },
      ],
      weakAgainst: [
        "Early anti-heal: this build is built on healing, so Healbane hits it hardest.",
        "Teams that stall and wait for their late game, since this version spikes early.",
      ],
      coreItems: ["Torment Pulse", "Infuser", "Mystic Vulnerability", "Improved Spirit", "Spirit Lifesteal"],
    },
    {
      id: "tanky-gun",
      name: "Tanky gun brawler",
      idea: "Skip most spirit items, shoot with fire-rate and magazine items, and let your revive and health keep you in the fight.",
      why: [
        "Pain Battery still charges from every hit you take, so you get free spirit damage on top of your gun.",
        "The ultimate's first upgrade gives fire rate and spirit damage per bullet while it's on cooldown: you shoot harder after you revive.",
        "Battle Vest and Spirit Resilience make you hard to kill while you trade at mid range.",
      ],
      howToPlay: [
        "Fight at mid range instead of in the middle of their team. Shoot, take hits, then fire Battery.",
        "Keep Aura of Suffering for finishing fights. Its self-damage drops you below Battle Vest's health threshold.",
        "Use Jumpstart to stay above that threshold, and Fleetfoot to keep shooting while you move.",
      ],
      skillOrder: ["Pain Battery", "Aura of Suffering", "Jumpstart", "Shocking Reanimation"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "The usual gun start: faster bullets and more weapon damage in lane." },
          { item: "Opening Rounds", why: "Extra damage against healthy enemies, which is when your trades start." },
          { item: "Battle Vest", why: "Bullet resist plus weapon damage and fire rate while you stay healthy." },
          { item: "Titanic Magazine", why: "Double magazine, so you rarely reload mid-trade." },
        ],
        mid: [
          { item: "Swift Striker", why: "Big fire-rate boost for a hero with no other gun scaling." },
          { item: "Fleetfoot", why: "Shoot while moving at full speed. Fixes Victor's slow walk speed." },
          { item: "Quicksilver Reload", why: "Your imbued ability reloads your gun and adds damage when cast." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "The upgrade of Quicksilver Reload: after each cast, bullets deal bonus spirit damage until you reload." },
          { item: "Spirit Resilience", why: "Extra spirit resist when you drop low, the most common late defensive buy here." },
          { item: "Juggernaut", why: "From the popular gun Victor build: slows the fire rate of anyone shooting you." },
        ],
      },
      situational: [
        { item: "Spirit Shielding", why: "Mid game against spirit poke: a barrier when you take a burst of spirit damage." },
        { item: "Bullet Lifesteal", why: "When you need more sustain and have no Spirit Lifesteal in this build." },
      ],
      weakAgainst: [
        "Gun carries with more fire rate: you trade evenly but they scale harder.",
        "Spirit burst, since this build buys little spirit resist until late.",
      ],
      coreItems: ["Mercurial Magnum", "Quicksilver Reload", "Titanic Magazine", "Swift Striker", "Battle Vest"],
    },
  ],
  mistakes: [
    {
      mistake: "Diving in while Shocking Reanimation is on cooldown.",
      why: "Without the revive you're a slow hero with no escape, deep in their team.",
      instead: "Check the ultimate timer before each fight. Without it, fight from the front of your team, not inside theirs.",
    },
    {
      mistake: "Dying at the edge of the fight or alone.",
      why: "The revive stun only hits enemies near you. Alone, they just walk away and kill you again.",
      instead: "Be in the middle of the enemy team when you go down, so the stun lands on several of them.",
    },
    {
      mistake: "Toggling Aura of Suffering on and off.",
      why: "The damage ramps up the longer it stays on. Each restart begins at the lowest damage.",
      instead: "Turn it on as you walk in and keep it on until the fight is over.",
    },
    {
      mistake: "Running Aura of Suffering in lane with no healing items.",
      why: "It hurts you too. Early on it costs you as much health as it costs them.",
      instead: "Use it in short bursts in lane. Keep it on for whole fights once you have Spirit Lifesteal.",
    },
    {
      mistake: "Casting Jumpstart at full health.",
      why: "The self-damage is a share of your current health, so at full health it costs the most.",
      instead: "Cast it when you're already low, or right before a fight to charge Pain Battery.",
    },
    {
      mistake: "Firing Pain Battery at a single target from far away.",
      why: "The bolts spread out, so at range most of them miss.",
      instead: "Fire it up close, or into a group where each bolt finds a different hero.",
    },
    {
      mistake: "Chasing a hero who has left your aura.",
      why: "Victor is slow. Once they're out, you walk through their whole team's fire for nothing.",
      instead: "Let them go and stand on whoever is still close. Use Jumpstart's speed only for a sure kill.",
    },
    {
      mistake: "Ignoring enemy anti-heal.",
      why: "Your whole kit leans on regen and lifesteal. Healbane or Spirit Burn cut it, and your aura keeps hurting you.",
      instead: "Buy Debuff Reducer or Jumpstart's last upgrade, and fight in shorter bursts.",
    },
    {
      mistake: "Mixing gun and spirit items.",
      why: "Victor's spirit kit and his gun scale from different stats. Half of each does neither well.",
      instead: "Pick the spirit brawler or the tanky gun build in lane and stay with it.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Kelvin",
        why: "His slows let his team kite you, and Frozen Shelter blocks your walk-in and heals them. Wait for the dome to end, then go.",
      },
      {
        hero: "Mo & Krill",
        why: "Scorn heals him while he stands in your aura, and Combo holds you in place. Buy debuff resist and fight him next to your team.",
      },
      {
        hero: "Vindicta",
        why: "She shoots you from the air where your aura can't reach. Stay near cover and walk in only on heroes on the ground.",
      },
    ],
    easy: [
      {
        hero: "Bebop",
        why: "If he hooks you, he drags your aura into his own team. Let him, as long as your ultimate is ready.",
      },
      {
        hero: "Wraith",
        why: "A fragile gun hero at mid range. Her bullets charge your Battery, and she can't outlast your regen up close.",
      },
    ],
  },
};
