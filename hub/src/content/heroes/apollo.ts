import type { HeroGuide } from "../types";

export const apollo: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Duel and dive with spirit-powered sword lunges, punish anyone who attacks you, and finish fights with a slow-motion execution.",
  tldr: [
    "Lane: poke with Disengaging Sigil and lunge in with Flawless Advance only when the enemy's main ability is on cooldown.",
    "After lane: skirmish. Hunt heroes who are alone, then leave before their team arrives.",
    "Your trick: release every Flawless Advance stab in the perfect window. Timed stabs are most of your damage.",
  ],
  abilities: {
    1: [
      "Face the enemy when you cast it: the sigil explodes in front of you and you leap away from them.",
      "Hit a hero and the second upgrade gives back stamina and resets your air jump and dash, so you escape even further.",
      "With the last upgrade you can recast it within a few seconds: one cast to poke, one to escape.",
    ],
    2: [
      "Cast it when you see an ability or a melee swing coming at you. A deflect makes you briefly invulnerable and lets you dash back at the attacker.",
      "Bullets only bounce back: they never trigger the counter-dash. Don't waste it on a gun carry who is just shooting.",
      "The counter-hit stops their stamina, so they can't dash away from your follow-up lunges.",
    ],
    3: [
      "Hold the key and release in the perfect window on each lunge. A rushed stab does a fraction of the damage.",
      "You can lunge in any direction, including back out. Save your last lunges to leave if the fight turns.",
      "Lunges pierce, so line up two enemies and hit both with one stab.",
      "The second upgrade gives bullet resist while lunging, so gun carries struggle to kill you mid-combo.",
    ],
    4: [
      "Struck enemies can't act or heal, and the end damage is bonus damage on targets below half health. Cast it on someone already hurt.",
      "While they're in slow motion they take less damage, so tell your team to burst right after it ends, not during.",
      "It's long range. You can hold the cast to wait for a target to line up, then slash a group from outside their reach.",
    ],
  },
  phases: {
    laning: {
      where: "Just behind your troopers, close enough to lunge onto an enemy who steps up.",
      goal: "Win short trades, reach your first spirit items fast, and stay healthy.",
      do: [
        "Put your first points into Flawless Advance. It's both your damage and your lane control.",
        "Hold Riposte for their melee or ability poke. A successful deflect wins the trade for you.",
        "After every trade, Sigil back behind your troopers before the enemy reloads.",
      ],
      spike: "The second Flawless Advance upgrade: a much shorter cooldown and bullet resist while lunging.",
    },
    mid: {
      where: "Side lanes and the jungle next to them, looking for lone heroes.",
      goal: "Pick off isolated heroes, then turn the pick into souls or an objective.",
      do: [
        "Come in from the side, so your piercing lunges cross two enemies at once.",
        "In a fight, Riposte the first stun or nuke thrown at you, then counter-dash onto the caster.",
        "After a kill, push the wave or hit the Guardian. Don't wait for the enemy to respawn.",
      ],
      spike: "Boundless Spirit or Tankbuster around minute 16: your stabs start one-shotting supports.",
    },
    late: {
      where: "On the flank of the fight, never in front.",
      goal: "Delete one backline carry, then get out alive.",
      do: [
        "Let your tank and the enemy's stuns go first, then dive the carry who is left exposed.",
        "Hit Itani Lo Sahn on their carry when they're near half health, and call it for your team.",
        "Keep Sigil and one lunge in reserve for the exit. A dead Apollo can't dive the next fight.",
      ],
      spike: "Superior Cooldown or Greater Expansion: more lunges per fight and reach you didn't have before.",
    },
  },
  playstyles: [
    {
      id: "slow-duelist",
      name: "Slow-and-stab duelist",
      idea: "Slow the target with ice, cut their healing, then land every lunge on someone who can't get away.",
      why: [
        "Flawless Advance needs the target to stay in front of you. Cold Front and later Arctic Blast slow or freeze them for exactly that.",
        "Healbane on every stab stops healers and lifesteal heroes from out-healing your burst.",
        "Enchanter's Emblem gives spirit power and cooldowns while you're above 65% health, which you keep by dueling one target at a time.",
      ],
      howToPlay: [
        "Open with Cold Front, then lunge. A slowed enemy can't walk out of your stabs.",
        "Pick fights from full health so Enchanter's Emblem stays active, and back off to regen between them.",
        "Use Dispel Magic when a stun or slow lands on you: it frees you and heals you for the next dive.",
      ],
      skillOrder: ["Flawless Advance", "Disengaging Sigil", "Itani Lo Sahn", "Riposte"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "A timed stab is a big hit, so it triggers this bonus damage every time." },
          { item: "Mystic Expansion", why: "Imbue it on Flawless Advance for longer lunges and more reach." },
          { item: "Cold Front", why: "A wide slow on demand: start every trade with it so your stabs connect." },
        ],
        mid: [
          { item: "Healbane", why: "Your stabs cut enemy healing. More than four in five of these Apollos buy it." },
          { item: "Spirit Lifesteal", why: "Heals you from every stab, so you can dive again without going home." },
          { item: "Enchanter's Emblem", why: "Spirit power and cooldown reduction while healthy, cheap for what it gives." },
        ],
        late: [
          { item: "Boundless Spirit", why: "A large spirit power jump: every stab and Itani hit harder." },
          { item: "Tankbuster", why: "Bonus damage based on the target's current health, so tanks can't ignore you." },
          { item: "Arctic Blast", why: "The upgrade of Cold Front: freezes the target in place for a full combo." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "Against heavy crowd control: cleanses slows and silences, then heals you." },
        { item: "Greater Expansion", why: "When targets keep slipping out of range: longer lunges and a bigger Cold Front." },
      ],
      weakAgainst: [
        "Burst from range that drops you below 65% before you engage.",
        "Stuns that land before your slow does.",
      ],
      coreItems: ["Healbane", "Cold Front", "Enchanter's Emblem", "Dispel Magic"],
    },
    {
      id: "cooldown-skirmisher",
      name: "Cooldown skirmisher",
      idea: "Shrink the Flawless Advance cooldown and stay in melee range, so you fight more often and deal damage even between lunges.",
      why: [
        "Flawless Advance is your whole damage. Compress Cooldown and Superior Cooldown bring it back much sooner.",
        "Torment Pulse hits the two closest enemies every second or so, and after a lunge you're always the closest hero.",
        "Mystic Vulnerability lowers their spirit resist, so every stab and pulse hits harder.",
      ],
      howToPlay: [
        "Fight more and longer than the slow build. Re-engage as soon as Flawless Advance is back.",
        "Stay close after your combo: Torment Pulse keeps ticking while you wait for the next lunge.",
        "Look for messy brawls with several enemies, not clean 1v1 picks.",
      ],
      skillOrder: ["Flawless Advance", "Disengaging Sigil", "Itani Lo Sahn", "Riposte"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Cheap spirit power for your stabs, and it builds into Improved Spirit." },
          { item: "Mystic Burst", why: "Bonus damage on every big stab." },
          { item: "Improved Spirit", why: "The bigger spirit power upgrade, bought by nearly every high-rank Apollo." },
        ],
        mid: [
          { item: "Compress Cooldown", why: "Imbue it on Flawless Advance so your main tool comes back far sooner." },
          { item: "Torment Pulse", why: "Damage while you stand next to enemies between lunges, plus health and melee resist." },
          { item: "Spirit Lifesteal", why: "Keeps you healthy through longer fights." },
        ],
        late: [
          { item: "Superior Cooldown", why: "The core late item: every ability back faster, so more lunges per fight." },
          { item: "Tankbuster", why: "Bonus damage on frontliners you end up next to." },
          { item: "Dispel Magic", why: "A cleanse for when you get stunned or slowed in the middle of a brawl." },
        ],
      },
      situational: [
        { item: "Mystic Vulnerability", why: "Against teams stacking spirit resist: lowers it with every stab." },
        { item: "Healbane", why: "When the enemy has a healer or lifesteal carry." },
      ],
      weakAgainst: [
        "Kiting teams that never let you stand next to them.",
        "Burst that kills you before the long fight you want.",
      ],
      coreItems: ["Mystic Vulnerability", "Torment Pulse", "Compress Cooldown", "Superior Cooldown"],
    },
    {
      id: "sustain-duelist",
      name: "Lifesteal duelist",
      idea: "Stack lifesteal and healing power so you heal through a duel instead of leaving it.",
      why: [
        "Spirit Lifesteal heals you from every stab, and Healing Booster makes that healing bigger.",
        "Perfect stabs heal you through the first Flawless Advance upgrade, and Healing Booster boosts that too.",
        "Arctic Blast and Cold Front hold the target in place while you heal and they can't.",
      ],
      howToPlay: [
        "Take longer duels. You can stay in a fight the other builds would have to leave.",
        "Lead with Cold Front, then stab: you heal more when every lunge connects.",
        "Watch for anti-heal on the enemy team. If they buy it, swap your next item to damage.",
      ],
      skillOrder: ["Flawless Advance", "Disengaging Sigil", "Itani Lo Sahn", "Riposte"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Your first spirit power, and a step toward Improved Spirit." },
          { item: "Mystic Expansion", why: "Longer lunges, so you can stab from safer distances." },
          { item: "Cold Front", why: "Slows them so the stabs, and the heals, land." },
        ],
        mid: [
          { item: "Spirit Lifesteal", why: "Heals you from every stab: the base of this build." },
          { item: "Healing Booster", why: "Bigger lifesteal and bigger perfect-stab heals. Nine in ten of these Apollos buy it." },
          { item: "Boundless Spirit", why: "More spirit power means more damage and more lifesteal." },
        ],
        late: [
          { item: "Arctic Blast", why: "A freeze, then a slow, for a whole uninterrupted combo." },
          { item: "Tankbuster", why: "Bonus damage on high-health targets, which also means more healing." },
          { item: "Greater Expansion", why: "Longer reach on lunges and a bigger Arctic Blast." },
        ],
      },
      situational: [
        { item: "Spirit Burn", why: "Very late, against enemy healing: your big combo burns them and cuts their healing." },
        { item: "Healbane", why: "When you're dueling a hero who also heals." },
      ],
      weakAgainst: [
        "Anti-heal: it cuts the core of the build.",
        "Burst that kills you before lifesteal adds up.",
      ],
      coreItems: ["Healing Booster", "Arctic Blast", "Spirit Lifesteal", "Boundless Spirit"],
    },
  ],
  mistakes: [
    {
      mistake: "Pressing Flawless Advance and spamming the stabs.",
      why: "Untimed stabs do a fraction of the damage and skip the perfect-hit heal.",
      instead: "Hold each stab and release in the perfect window, even if it feels slow.",
    },
    {
      mistake: "Diving with Disengaging Sigil on cooldown.",
      why: "Sigil is your escape. Without it you're stuck in their team when the lunges end.",
      instead: "Only dive when Sigil is ready, or keep your last lunges for the way out.",
    },
    {
      mistake: "Casting Riposte against plain gunfire.",
      why: "Reflected bullets never trigger the counter-dash, and then Riposte is on cooldown when the real threat comes.",
      instead: "Wait for an ability or a melee swing, then Riposte it.",
    },
    {
      mistake: "Using Itani Lo Sahn on a full-health target.",
      why: "The big bonus damage only applies to enemies below half health.",
      instead: "Wound them first, or slash a group when the fight has already started.",
    },
    {
      mistake: "Shooting into a target stuck in Itani Lo Sahn.",
      why: "They take reduced damage during the slow motion, so the burst is wasted.",
      instead: "Call the timer and have your team unload as soon as it ends.",
    },
    {
      mistake: "Diving before the enemy's stuns are used.",
      why: "You're only invulnerable during a Riposte deflect and your ultimate. A stun mid-lunge kills you.",
      instead: "Let your frontline draw the stuns first, or keep Riposte ready for the one aimed at you.",
    },
    {
      mistake: "Buying gun items.",
      why: "High-rank Apollos spend nothing on weapon items. All your damage comes from spirit power.",
      instead: "Stick to spirit and vitality items, even if you like shooting.",
    },
    {
      mistake: "Fighting from the front of your team.",
      why: "You're squishy without your cooldowns, and you become the first target.",
      instead: "Wait on the flank and pick your moment.",
    },
    {
      mistake: "Chasing a kill after the combo is spent.",
      why: "Your damage is in the lunges. Without them you're a weak gun with no escape.",
      instead: "Back off, let cooldowns return, and come back for the next window.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Infernus",
        why: "Napalm cuts your healing and his stun can't be interrupted once cast. Back off when he starts Concussive Combustion, then dive after.",
      },
      {
        hero: "McGinnis",
        why: "Spectral Wall slows you and splits the fight, and her turrets chip you as you lunge in. Break the wall with melee or wait for it to expire.",
      },
    ],
    easy: [
      {
        hero: "Calico",
        why: "Leaping Slash is melee damage, so Riposte deflects it and gives you a free counter-dash.",
      },
      {
        hero: "Warden",
        why: "Slash him with Itani Lo Sahn before Last Stand starts: struck enemies can't act or heal. Healbane cuts the rest.",
      },
    ],
  },
};
