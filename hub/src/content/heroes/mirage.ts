import type { HeroGuide } from "../types";

export const mirage: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Keep shooting one target until your Djinn's Marks stack and explode, and teleport across the map to join or flank fights.",
  tldr: [
    "Lane: stack marks on one enemy with steady fire, and use Fire Scarabs to win trades and heal.",
    "After lane: Traveler into fights from behind or the side, then burn the enemy carry down with marks.",
    "Your trick: each new mark on the same hero doubles the damage. Shoot one hero, not three.",
  ],
  abilities: {
    1: [
      "Put it on the enemy dealing the most damage to you. Their damage is cut while you drain them, so a trade swings twice.",
      "It's spirit damage, so it triggers Mystic Regeneration, Healbane and Suppressor on its own.",
      "You get two charges. Use one to win a trade and keep one for when someone dives you.",
    ],
    2: [
      "It's your engage and your escape in one. If you use it to go in, you have no way out for a while.",
      "Fly through the enemy, then turn and shoot: they're slowed, and the evasion after you land dodges their return fire.",
      "The second upgrade cuts the cooldown and doubles the evasion. That's when you can use it every fight.",
      "The last upgrade lets you recast within a few seconds: one cast in, one cast out.",
    ],
    3: [
      "A target takes only one new mark every few seconds, so a full stack needs several seconds of steady fire.",
      "The second upgrade makes marks last longer, so you can reach a full stack even with breaks to reload.",
      "Press the active when a stacked target is about to run out of range or around a corner. The marks pay out now instead of later.",
      "Every proc reveals the target on the map for a few seconds. Use it to chase, or to tell your team where they went.",
    ],
    4: [
      "You wait a few seconds before you teleport, and damage cancels it. Cast it behind a wall, never in the open.",
      "You land with a barrier, and the first upgrade adds move speed and fire rate. Start shooting the moment you arrive.",
      "It can target your base's healing area. Use it to go home and come back fast, but break line of sight first.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, at medium range where your bullets reach the enemy hero.",
      goal: "Win the trade war with marks and scarabs, and stay in lane without going back.",
      do: [
        "Shoot the enemy hero in long bursts so marks stack, then switch to last hits while they tick.",
        "Scarab the hero who keeps shooting you. You heal while they hit softer.",
        "Shove the wave when the enemy goes back, and check the side camps on the way.",
      ],
      spike: "Suppressor and your second point in Djinn's Mark: your marks now hurt and slow the enemy's gun.",
    },
    mid: {
      where: "Farming one lane, then teleporting to whichever fight starts.",
      goal: "Arrive at fights where the enemy isn't looking and kill their gun carry.",
      do: [
        "Farm a side lane until your team groups, then Traveler to them instead of walking.",
        "Before an Urn or Mid-Boss fight, push a far lane, then teleport in as the fight starts.",
        "Chase low enemies with the map reveal from your marks. They can't hide behind walls.",
      ],
      spike: "Toxic Bullets: marks, bleed and anti-heal on every target you shoot.",
    },
    late: {
      where: "On the edge of the fight, at gun range from the enemy backline.",
      goal: "Spread marks across their team and shut down their best gun or healer.",
      do: [
        "Let your front line take the first stuns, then shoot whoever is grouped up.",
        "Save Dust Devil to escape the diver who comes for you.",
        "Keep Traveler for a late flank or to rejoin after a death. One well-timed teleport turns a fight.",
      ],
      spike: "Ricochet: every bullet now marks two more enemies, so whole teams explode.",
    },
  },
  playstyles: [
    {
      id: "anti-heal-amp",
      name: "Spirit-amp marksman",
      idea: "Shoot, mark, and make every mark explosion hit harder with spirit amp and anti-heal.",
      why: [
        "Djinn's Mark is spirit damage on a gun hero, so spirit on-hit items trigger every time a mark goes off.",
        "Mystic Vulnerability grows into Escalating Exposure, so each proc makes the next one hit harder.",
        "Healbane and Toxic Bullets cut the healing of anyone you mark, which beats healers and lifesteal tanks.",
      ],
      howToPlay: [
        "Play for long fights where your marks keep exploding on the same few targets.",
        "Shoot the healer or lifesteal hero first. Your anti-heal is wasted on a hero who doesn't heal.",
        "Once Ricochet is in, shoot into the middle of their group to spread marks and Exposure stacks.",
      ],
      skillOrder: ["Djinn's Mark", "Traveler", "Dust Devil", "Fire Scarabs"],
      items: {
        laning: [
          { item: "Mystic Regeneration", why: "Scarabs and mark procs are spirit damage, so you get regen in almost every trade." },
          { item: "Monster Rounds", why: "Clears troopers faster and lets you take side camps between waves." },
          { item: "Healbane", why: "Every mark proc cuts their healing. Get it early against a sustain lane." },
        ],
        mid: [
          { item: "Compress Cooldown", why: "Imbue it on Fire Scarabs or Dust Devil, whichever you lean on more." },
          { item: "Mystic Vulnerability", why: "Marks lower spirit resist as they hit, so the next marks hit harder." },
          { item: "Toxic Bullets", why: "Your gun is always on one target. A bleed and anti-heal on top of the marks." },
        ],
        late: [
          { item: "Ricochet", why: "Bounced bullets apply marks, so you stack three heroes at once." },
          { item: "Escalating Exposure", why: "The upgrade of Mystic Vulnerability: mark procs stack spirit amp on each target." },
          { item: "Superior Cooldown", why: "More Scarabs and Dust Devils per fight, which means more sustain and more escapes." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "Most Mirages buy it mid game. Against burns, bleeds and silences, it saves your life." },
        { item: "Inhibitor", why: "Late, against a gun carry who wins fights: your bullets cut their damage and healing." },
      ],
      weakAgainst: [
        "Spirit resist stacking, which shrinks every mark explosion.",
        "Burst that kills you before marks have time to stack.",
      ],
      coreItems: ["Healbane", "Mystic Vulnerability", "Escalating Exposure", "Ricochet", "Compress Cooldown"],
    },
    {
      id: "shred-sustain",
      name: "Shredder skirmisher",
      idea: "Lower spirit resist with your bullets, fight with fire-rate denial and a cleanse, and outlast the enemy duel.",
      why: [
        "Spirit Shredder strips spirit resist through bullets, so marks hit harder and your team heals off spirit damage on that target.",
        "Suppressor turns every mark proc into a fire rate slow, which wins lane and mid-game duels against gun heroes.",
        "Dispel Magic clears the debuffs that usually catch Mirage, so you can stay in fights longer.",
      ],
      howToPlay: [
        "Take one-on-one and two-on-two fights. Your marks plus Suppressor make the enemy gun weaker the longer it lasts.",
        "Shoot the target your casters are hitting. Your shred and lifesteal help their damage as much as yours.",
        "Hold Dispel Magic for the stun-free debuff that would kill you, not the first scratch.",
      ],
      skillOrder: ["Djinn's Mark", "Traveler", "Dust Devil", "Fire Scarabs"],
      items: {
        laning: [
          { item: "Mystic Regeneration", why: "Your first item almost every game: regen off scarabs and marks." },
          { item: "Suppressor", why: "Eight in ten in this group buy it by minute 4. Marks lower the enemy's fire rate." },
          { item: "Compress Cooldown", why: "More Fire Scarabs in lane: more drain, less damage taken." },
        ],
        mid: [
          { item: "Dispel Magic", why: "Nearly everyone in this group buys it: it clears the burns and silences that kill you." },
          { item: "Titanic Magazine", why: "A full magazine on one target stacks marks without reloading." },
          { item: "Spirit Shredder", why: "Bullets lower spirit resist, so marks and your team's spells hit harder." },
        ],
        late: [
          { item: "Ricochet", why: "Spreads marks, bleed and shred to two more enemies with each bullet." },
          { item: "Spirit Rend", why: "The Spirit Shredder upgrade: headshots shred further on your main target." },
          { item: "Superior Cooldown", why: "Scarabs and Dust Devil come back sooner, so you keep winning long fights." },
        ],
      },
      situational: [
        { item: "Toxic Bullets", why: "Most players in this group buy it mid game. Rush it against healers." },
        { item: "Escalating Exposure", why: "If fights run long, it stacks on top of your shred for even bigger marks." },
      ],
      weakAgainst: [
        "Spirit casters: Suppressor does nothing against them.",
        "Long-range heroes who poke you before you can stack marks.",
      ],
      coreItems: ["Spirit Shredder", "Spirit Rend", "Suppressor", "Superior Cooldown", "Dispel Magic"],
    },
    {
      id: "gun",
      name: "Gun carry",
      idea: "Lean into raw gun damage and fire rate, and let marks ride on top of your bullets.",
      why: [
        "More bullets on a target means more marks, so plain gun damage still feeds Djinn's Mark.",
        "Quicksilver Reload gives a full reload and fire rate on cast, a burst window after each Dust Devil.",
        "Battle Vest adds bullet resist and gun damage while you're healthy, which Fire Scarabs help you stay.",
      ],
      howToPlay: [
        "Farm a little more than the other builds. This version needs Ricochet and big gun items to peak.",
        "Open fights from range with steady fire. Don't dive in. Your damage comes from staying alive and shooting.",
        "Use Dust Devil, then shoot right away while the slow and the reload bonus are both active.",
      ],
      skillOrder: ["Djinn's Mark", "Traveler", "Dust Devil", "Fire Scarabs"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Faster wave clears and camps, the farm this build needs." },
          { item: "Quicksilver Reload", why: "Imbue it on Dust Devil: you come out of the tornado with a full magazine." },
          { item: "Battle Vest", why: "Bullet resist and gun damage, good when your lane opponent shoots back." },
        ],
        mid: [
          { item: "Titanic Magazine", why: "Double magazine: more marks before you reload." },
          { item: "Toxic Bullets", why: "Your mid-game spike: bleed plus anti-heal on every target you mark." },
          { item: "Dispel Magic", why: "Your survival item. Most players in this group buy it by minute 15." },
        ],
        late: [
          { item: "Ricochet", why: "The main late item: bullets and marks bounce to two more enemies." },
          { item: "Silencer", why: "Bullets build up a silence, which shuts down casters who try to burst you." },
          { item: "Inhibitor", why: "Cuts the damage and healing of the enemy carry you're shooting." },
        ],
      },
      situational: [
        { item: "Superior Cooldown", why: "If you want more Dust Devils and Scarabs instead of more gun." },
        { item: "Healbane", why: "Early anti-heal when the enemy lane heals through your trades." },
      ],
      weakAgainst: [
        "Bullet resist and evasion items on the enemy carry.",
        "Short games: this build is weaker before Ricochet.",
      ],
      coreItems: ["Quicksilver Reload", "Battle Vest", "Titanic Magazine", "Toxic Bullets"],
    },
  ],
  mistakes: [
    {
      mistake: "Switching targets every few shots.",
      why: "Marks double only on the same target. Spread shots leave single marks for tiny damage.",
      instead: "Pick one hero and keep shooting them until the marks pay out.",
    },
    {
      mistake: "Pressing the Djinn's Mark active at one mark.",
      why: "The first mark is the weakest. Popping it early throws away the doubling.",
      instead: "Wait for three or four marks, or pop it only when the target is about to escape.",
    },
    {
      mistake: "Casting Traveler where enemies can shoot you.",
      why: "Any damage during the wait cancels the teleport and puts it on a short lockout.",
      instead: "Walk behind a wall first, then cast. The last upgrade makes it immune to damage.",
    },
    {
      mistake: "Teleporting into the front of a fight.",
      why: "You land in the middle of their stuns with a small barrier and nothing else.",
      instead: "Pick a spot behind or beside the enemy team and arrive shooting their backline.",
    },
    {
      mistake: "Using Dust Devil to start a fight with no other way out.",
      why: "It's your only escape. Mirage is fragile once divers reach him.",
      instead: "Engage with your gun and Scarabs, and keep Dust Devil until someone dives you.",
    },
    {
      mistake: "Scarabing a tank or a trooper.",
      why: "The damage cut is wasted on someone who isn't hitting you.",
      instead: "Put scarabs on the enemy carry or whoever is shooting you right now.",
    },
    {
      mistake: "Ignoring the map reveal from your marks.",
      why: "A low enemy hiding behind a wall is shown on the map for a few seconds.",
      instead: "Glance at the minimap after a fight and chase, or call the position out.",
    },
    {
      mistake: "Stacking marks on an enemy with Dispel Magic ready.",
      why: "Dispel Magic clears the marks before they explode.",
      instead: "Bait it out with a scarab or a small poke first, then build your marks.",
    },
    {
      mistake: "Walking back to base from far lanes.",
      why: "Traveler can teleport you to your base's healing area and save a long walk.",
      instead: "If it won't be needed for a fight soon, teleport home, heal, and walk out to the next lane.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Vindicta",
        why: "She flies out of your range and snipes you before marks stack. Stay behind cover and Traveler onto her side when she's busy.",
      },
      {
        hero: "Seven",
        why: "Static Charge stuns cancel Traveler and Storm Cloud punishes your medium range. Teleport only after his stun is used.",
      },
      {
        hero: "Lash",
        why: "He grapples onto you and lifts you before you can shoot back. Hold Dust Devil for his engage, then fight.",
      },
    ],
    easy: [
      {
        hero: "Abrams",
        why: "A big target that can't dodge your bullets, so marks stack fast. Your anti-heal cuts his regen.",
      },
      {
        hero: "Apollo",
        why: "Riposte punishes abilities and melee, but your damage starts with bullets. Shoot him, and don't throw Scarabs or Dust Devil into his Riposte.",
      },
    ],
  },
};
