import type { HeroGuide } from "../types";

export const ivy: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Tether yourself to your best teammate, share their power and healing, and fly them into fights where your landing turns into a kill.",
  tldr: [
    "Lane: Kudzu Connection on your lane partner, shoot freely, and keep Stone Form ready for the enemy all-in.",
    "After lane: move with your carry and use Air Drop to start ganks from above or rescue an ally from a bad fight.",
    "Your trick: Stone Form makes you immune to damage. Use it to eat an enemy ultimate, not just to stun.",
  ],
  abilities: {
    1: [
      "It deals damage over time in an area, so it doubles as wave clear in lane.",
      "Drop it under an enemy you or your ally are already shooting. The slow lets you both land more hits.",
      "With the last upgrade, anyone who stays in it for 2 seconds is rooted. Pair it with a stun so they can't walk out.",
      "Throw it on a doorway or ramp when you retreat. Chasers have to walk through it.",
    ],
    2: [
      "Heals on either of you are copied to the other, so one heal on your carry also heals you.",
      "You can shoot while walking at full speed while connected. Strafe and shoot in every trade.",
      "Max it first: the last upgrade makes it always active, so the bonus never drops.",
    ],
    3: [
      "Cast it in the air to slam down onto enemies, stunning everyone in the landing area.",
      "It also heals a share of your max health. A late Stone Form can turn a lost fight into a won one.",
      "Damage can't touch you while it lasts, so it also buys time for a teammate to come help.",
    ],
    4: [
      "Grab a brawler, fly over the enemy and drop them on the target. The landing explosion slows, and silences with the last upgrade.",
      "Used on an ally, it comes back 30% sooner, so carry a teammate whenever you can.",
      "It's also a rescue. Lift a low teammate out of a lost fight and fly them home.",
    ],
  },
  phases: {
    laning: {
      where: "Next to your lane partner, slightly behind them so the link holds.",
      goal: "Make your duo stronger than theirs and win the first all-in.",
      do: [
        "Shoot troopers and heroes freely: the link lets you strafe at full speed while you fire.",
        "Throw Entangling Thorns under the enemy who steps up to trade, then focus them with your partner.",
        "Back off when the enemy uses their big stun. Ivy is fragile without Stone Form ready.",
      ],
      spike: "Air Drop unlocked: your first two-person gank from above.",
    },
    mid: {
      where: "With your carry, rotating between lanes and objectives together.",
      goal: "Turn every Air Drop into a pick, then take the Guardian or Walker it opens.",
      do: [
        "Gank side lanes by flying in from behind the enemy, away from their escape route.",
        "Carry a teammate to the Soul Urn or Mid-Boss fight to arrive first and from an angle.",
        "Keep your link on whoever has the biggest damage item spike right now.",
      ],
      spike: "Tesla Bullets around 9 minutes for gun builds, Cold Front or Slowing Hex for spirit builds.",
    },
    late: {
      where: "Second line, linked to your carry and behind your tank.",
      goal: "Keep your carry alive and land one big Air Drop or Thorns that wins the fight.",
      do: [
        "Drop your tank or brawler behind the enemy backline so the fight starts on their carry, not their frontline.",
        "Stay in sight of your linked ally the whole fight. Losing the link mid-fight costs both of you.",
        "Keep Thorns for the enemy retreat, so a won fight turns into several kills.",
      ],
      spike: "Your last Kudzu Connection upgrade: the link stays on forever, so you stop timing it.",
    },
  },
  playstyles: [
    {
      id: "gun",
      name: "Gun support",
      idea: "Build your own gun into a real threat with shocks and bleed, so you're a second carry who also links and heals.",
      why: [
        "Kudzu Connection's second upgrade adds fire rate and bullet lifesteal, so your gun already scales with the link.",
        "Tesla Bullets and Capacitor shocks jump between enemies, which fits Ivy's fast-firing gun.",
        "Bullet Resist Shredder lowers enemy bullet resist whenever your Thorns or Air Drop hits, so your whole team shoots harder.",
      ],
      howToPlay: [
        "Shoot all game. Your abilities set up the target, your gun finishes it.",
        "Stay linked to your carry and shoot the same target they do. You double the focus fire.",
        "Use Capacitor's slow on whoever tries to escape your team's damage.",
      ],
      skillOrder: ["Kudzu Connection", "Air Drop", "Stone Form", "Entangling Thorns"],
      items: {
        laning: [
          { item: "Extended Magazine", why: "More ammo for long trades. Nine in ten gun Ivys buy it first." },
          { item: "Titanic Magazine", why: "The upgrade by minute 5: double ammo, so you rarely reload mid-trade." },
          { item: "Tesla Bullets", why: "The power spike. Shocks jump across the wave and the enemy heroes." },
        ],
        mid: [
          { item: "Capacitor", why: "Bigger shocks, plus an active that slows and stops the target's dashes." },
          { item: "Active Reload", why: "Fire rate, lifesteal and move speed after each well-timed reload." },
          { item: "Battle Vest", why: "Bullet resist and extra gun damage while healthy, so divers can't burst you." },
        ],
        late: [
          { item: "Bullet Resist Shredder", why: "Your spirit hits strip bullet resist for you and your linked carry." },
          { item: "Toxic Bullets", why: "Bleed and anti-heal on every target you and your team focus." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers: your spirit damage cuts their healing. Over a third of gun Ivys buy it." },
        { item: "Spirit Resilience", why: "When a spirit burst hero keeps killing you before Stone Form is up." },
        { item: "Siphon Bullets", why: "Very late against tanks: your bullets steal their max health." },
      ],
      weakAgainst: [
        "Bullet resist stacking, which shuts down both you and your linked carry.",
        "Divers who catch you when you're unlinked and Stone Form is on cooldown.",
      ],
      coreItems: ["Tesla Bullets", "Capacitor", "Active Reload", "Toxic Bullets", "Bullet Resist Shredder"],
    },
    {
      id: "spirit-cooldown",
      name: "Spirit cooldown caster",
      idea: "Skip the gun almost entirely and spam spirit actives and abilities, so every fight starts with slows and ice blasts.",
      why: [
        "Cold Front and Arctic Blast are big area slows that hit right where Thorns already holds enemies.",
        "Air Drop has a very long cooldown. Compress Cooldown and Superior Cooldown let you fly far more often.",
        "Enchanter's Emblem gives spirit power, cooldown reduction and spirit resist early, while you're still healthy.",
      ],
      howToPlay: [
        "Fight from the second line and lead with abilities and actives, not bullets.",
        "Line up Thorns, then Cold Front or Arctic Blast on the same spot to freeze a group in place.",
        "Air Drop as soon as it's up. Cooldown reduction only pays off if you use it.",
      ],
      skillOrder: ["Kudzu Connection", "Air Drop", "Stone Form", "Entangling Thorns"],
      items: {
        laning: [
          { item: "Extra Charge", why: "One more charge for your charge-based ability, and a bit of spirit power." },
          { item: "Enchanter's Emblem", why: "Spirit power, cooldown reduction and spirit resist while you stay above 65% health." },
          { item: "Cold Front", why: "An early ice blast that slows the enemy lane for your partner to finish." },
        ],
        mid: [
          { item: "Mystic Expansion", why: "Imbue it on Entangling Thorns for a much bigger zone." },
          { item: "Compress Cooldown", why: "Imbue it on Air Drop so your ultimate comes back much sooner." },
          { item: "Arctic Blast", why: "The upgrade to Cold Front: a bigger blast that freezes first, then slows." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Every ability and Stone Form back faster. Core of the build." },
          { item: "Greater Expansion", why: "Bigger Thorns and a bigger Air Drop explosion." },
          { item: "Superior Duration", why: "Longer Thorns and a longer link boost from the same casts." },
        ],
      },
      situational: [
        { item: "Rapid Recharge", why: "Late, for even more charges and faster recharge on your charge-based ability." },
        { item: "Arcane Surge", why: "If you like to dash-jump before casting: bonus range, duration and spirit power on the next ability." },
      ],
      weakAgainst: [
        "Spirit resist and cleanse items like Spirit Resilience and Dispel Magic.",
        "Fast games where gun damage wins before your cooldown items are done.",
      ],
      coreItems: ["Cold Front", "Arctic Blast", "Superior Cooldown", "Enchanter's Emblem", "Compress Cooldown"],
    },
    {
      id: "control",
      name: "Control hybrid",
      idea: "Open with the gun build's lane items, then turn into a crowd-control support who slows, roots and pulls the enemy team together.",
      why: [
        "Thorns roots with its last upgrade, and Expansion items make the zone big enough to catch a whole team.",
        "Slowing Hex and Vortex Web stop the escapes that let enemies walk out of Thorns.",
        "Healbane on your spirit damage stops enemy healers undoing your team's focus.",
      ],
      howToPlay: [
        "Lane like a gun Ivy, then start buying control items after Tesla Bullets.",
        "Your job is to hold enemies still for your carry. Pick the target your team can kill, then lock them down.",
        "Vortex Web first, Thorns on the pull point, then Air Drop a brawler into the pile.",
      ],
      skillOrder: ["Kudzu Connection", "Air Drop", "Stone Form", "Entangling Thorns"],
      items: {
        laning: [
          { item: "Extended Magazine", why: "The same opening as the gun build, for a strong lane." },
          { item: "Titanic Magazine", why: "Plenty of ammo while you're still the duo's second gun." },
          { item: "Tesla Bullets", why: "Clears waves fast and adds jumping shocks before you switch to control." },
        ],
        mid: [
          { item: "Healbane", why: "Two in three of these players buy it. Your Thorns tick cuts healing on everyone inside." },
          { item: "Mystic Expansion", why: "Imbue it on Entangling Thorns so the root zone covers more ground." },
          { item: "Slowing Hex", why: "Slows a target and blocks their dashes, so they can't leave your Thorns." },
        ],
        late: [
          { item: "Vortex Web", why: "Pulls a whole group together, right where you drop Thorns next." },
          { item: "Greater Expansion", why: "Every zone and explosion gets bigger. Half these players buy it." },
          { item: "Superior Duration", why: "Longer Thorns means longer roots and longer slows." },
        ],
      },
      situational: [
        { item: "Lightning Scroll", why: "Very late: your Air Drop landing also stuns and adds a delayed burst." },
        { item: "Mystic Slow", why: "When enemies keep walking out of Thorns: every spirit tick slows them more." },
      ],
      weakAgainst: [
        "Unstoppable and debuff cleanse, which ignore your roots and slows.",
        "Long-range teams that never walk into your zones.",
      ],
      coreItems: ["Vortex Web", "Slowing Hex", "Greater Expansion", "Superior Duration", "Mystic Expansion"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Stone Form to start a fight.",
      why: "It's your only answer to enemy burst. Spend it early and the enemy saves their ultimate for you.",
      instead: "Hold it until the enemy commits their big damage onto you, then turn to stone.",
    },
    {
      mistake: "Casting Air Drop while being shot.",
      why: "Taking damage briefly disables the ability, so you stall in place under fire.",
      instead: "Step behind cover first, then cast.",
    },
    {
      mistake: "Flying in front of the whole enemy team.",
      why: "Your lifted ally can't shoot, and both of you are easy targets in the air.",
      instead: "Fly around the side and land behind the target, away from their friends.",
    },
    {
      mistake: "Linking to the tank.",
      why: "The tank needs your bonuses least. The link does more on the hero who deals damage.",
      instead: "Link to your gun or spirit carry, and switch when someone else is carrying the fight.",
    },
    {
      mistake: "Losing line of sight with your linked ally.",
      why: "The link breaks and you both drop to half the bonus.",
      instead: "Stay behind your ally with a clear view of them, not around a corner.",
    },
    {
      mistake: "Placing Thorns right under an enemy who can dash.",
      why: "They step out in one move and the zone does almost nothing.",
      instead: "Throw it where they will retreat, or after a stun or Slowing Hex.",
    },
    {
      mistake: "Flying into a stun or Knockdown.",
      why: "Ivy and her passenger are easy targets in the air. A stun or Knockdown wastes the whole ultimate.",
      instead: "Wait for the enemy's stun items and abilities to be used before you take off.",
    },
    {
      mistake: "Picking up an ally with no plan.",
      why: "Your passenger can't attack while lifted, so a long flight takes a fighter out of the fight.",
      instead: "Agree on a target first, fly straight there and drop quickly.",
    },
    {
      mistake: "Ignoring your own gun in the gun build.",
      why: "Ivy's gun build is a second carry. Playing it like a pure healer throws away its damage.",
      instead: "Shoot the same target as your carry in every fight.",
    },
  ],
  matchups: {
    hard: [
    ],
    easy: [
      {
        hero: "Abrams",
        why: "He has to walk to you. Thorns slows and roots him, and Stone Form makes his charge combo deal nothing.",
      },
      {
        hero: "Mo & Krill",
        why: "His Combo channel is broken by your Stone Form stun, and Thorns punishes his short range.",
      },
    ],
  },
};
