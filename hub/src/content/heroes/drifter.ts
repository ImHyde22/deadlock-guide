import type { HeroGuide } from "../types";

export const drifter: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hunt heroes who stray from their team, teleport behind them, and kill them before anyone can help.",
  tldr: [
    "Lane: trade with Rend up close and heal back with melee lifesteal. Your gun is weak beyond short range.",
    "After lane: roam and follow the trails Bloodscent shows you. Lone heroes are your targets.",
    "Your trick: Eternal Night makes its targets count as isolated and blinds them. Cast it on two heroes in a fight and they're alone even next to their team.",
  ],
  abilities: {
    1: [
      "Get within close range before you swipe: the bonus melee damage only lands up close.",
      "It counts as a melee hit, so Melee Lifesteal heals you on every Rend.",
      "With the last upgrade it deals heavy melee damage and silences up close, so it also triggers Melee Charge and Spirit Snatch and stops their escape ability.",
    ],
    2: [
      "Throw the mark first, then recast it to appear behind the target. They lose sight of you right as you arrive.",
      "The bleed is based on current health, so it hurts most on full-health tanks and does little to finish someone.",
      "It has no range limit. Mark a hero across the map, then teleport in once they're alone.",
      "Slowing Hex on you only blocks the teleport, not the bleed. Check before you rely on the recast to escape.",
    ],
    3: [
      "An enemy hero with no ally within about 20 meters is isolated. You deal extra damage to them and see their trail.",
      "Every isolated kill or assist gives you permanent weapon damage. Even an assist counts, so join fights on lone heroes.",
      "Listen for heartbeats. They tell you a lone enemy is near before you see them.",
    ],
    4: [
      "Cast it mid-air to keep your speed: on the ground you stop for a second.",
      "Casting it takes you out of combat, so you start regenerating and sprinting right away.",
      "Blinded enemies only see a short distance. Use the darkness to get behind their carry, not to start a fair fight.",
    ],
  },
  phases: {
    laning: {
      where: "Close to your troopers and the enemy duo, never at long range.",
      goal: "Win short trades, then look for an early kill when one laner walks off alone.",
      do: [
        "Put your first points into Rend: it's your damage and your sustain in lane.",
        "When the enemy support leaves for a box or a Haunt, follow their trail and kill them.",
        "Use Stalker's Mark on a full-health enemy before you trade, so the bleed does the most.",
      ],
      spike: "Eternal Night unlocked: now any fight can become a 1v1.",
    },
    mid: {
      where: "Jungle and side paths around the lanes, wherever Bloodscent shows a trail.",
      goal: "Kill isolated heroes to stack permanent weapon damage and slow the enemy's farm.",
      do: [
        "Hunt farmers and box runners: they're alone by design.",
        "Approach from out of sight, mark, teleport behind them, then Rend.",
        "Kill, then move on. Don't wait for the enemy team to arrive.",
      ],
      spike: "Spirit Snatch around 11 to 15 minutes, bought by most high-rank Drifters.",
    },
    late: {
      where: "On the flank, waiting for the enemy team to spread out.",
      goal: "Remove one or two key heroes per fight with Eternal Night.",
      do: [
        "Wait for the fight to start, then night the enemy carry and support.",
        "Avoid front-to-back teamfights. Grouped enemies are not isolated and you lose your bonus damage.",
        "Catch heroes defending a lane alone while your team pushes another.",
      ],
      spike: "Eternal Night's last upgrade: one more target and a longer night.",
    },
  },
  playstyles: [
    {
      id: "spirit-hunter",
      name: "Spirit melee hunter",
      idea: "Stack spirit damage on Rend and the bleed, so a mark and two swipes kill any lone hero.",
      why: [
        "Rend is spirit damage plus melee damage, so it benefits from both spirit power and melee items.",
        "Tankbuster adds damage based on the target's health, and Stalker's Mark already does the same: tanks melt.",
        "Healbane cuts the healing of anyone you mark or swipe, so isolated targets can't heal out of your combo.",
      ],
      howToPlay: [
        "Mark, teleport, Rend, heavy melee, Rend again. Your kills come from ability burst, not your gun.",
        "Pick high-health targets too: your bleed and Tankbuster scale with their health.",
        "Use Hunter's Aura in 1v1s, where its effect is doubled.",
      ],
      skillOrder: ["Rend", "Stalker's Mark", "Eternal Night", "Bloodscent"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Rend counts as melee, so every swipe heals you." },
          { item: "Stalker", why: "Wounds and reveals your target, and speeds you up to chase." },
          { item: "Spirit Strike", why: "Extra spirit damage on your melee, and lower spirit resist on the target." },
        ],
        mid: [
          { item: "Spirit Snatch", why: "The main power spike: steal spirit power and resist with every melee." },
          { item: "Healbane", why: "Your spirit damage cuts their healing, so lone targets can't recover." },
          { item: "Melee Charge", why: "A harder heavy melee, and fully upgraded Rend counts as one." },
        ],
        late: [
          { item: "Tankbuster", why: "Bonus damage based on the target's health on your big hits." },
          { item: "Hunter's Aura", why: "Cuts the bullet resist and fire rate of nearby enemies, doubled against one." },
          { item: "Superior Duration", why: "Longer bleeds and a longer Eternal Night." },
        ],
      },
      situational: [
        { item: "Spirit Burn", why: "Very late, against healers: your burst sets them on fire and slashes their healing." },
        { item: "Silencer", why: "Against heroes who escape with abilities: your bullets build up a silence." },
      ],
      weakAgainst: [
        "Teams that move together and never leave anyone alone.",
        "Spirit resist stacked on the heroes you hunt.",
      ],
      coreItems: ["Healbane", "Tankbuster", "Hunter's Aura", "Melee Charge"],
    },
    {
      id: "gun-hunter",
      name: "Close-range gun hunter",
      idea: "Turn your short-range spreadgun into the main threat, with fire rate and speed to finish targets you teleported behind.",
      why: [
        "Drifter's spreadgun only works at short range. Teleporting behind targets puts you exactly there.",
        "Kinetic Dash and Burst Fire add fire rate right when you dash in or hit a hero, which is when you fight.",
        "Trophy Collector pays you for the many kills and assists an assassin gets, and Fortitude gives you a big health pool.",
      ],
      howToPlay: [
        "Dash-jump in, then empty your magazine from point-blank range.",
        "Aim center mass: your side pellets can't headshot and your crits are weaker than most.",
        "Use Rend and Mark to set up, then let the gun do most of the killing.",
      ],
      skillOrder: ["Rend", "Stalker's Mark", "Eternal Night", "Bloodscent"],
      items: {
        laning: [
          { item: "Close Quarters", why: "More weapon damage at close range, where your gun works." },
          { item: "Stalker", why: "Wounds and reveals your target, and lowers its bullet resist." },
          { item: "Battle Vest", why: "More gun damage, fire rate and bullet resist while healthy." },
        ],
        mid: [
          { item: "Rapid Rounds", why: "Cheap fire rate for a gun that wants every shot it can get." },
          { item: "Kinetic Dash", why: "A dash-jump gives you fire rate and extra ammo for the dive." },
          { item: "Trophy Collector", why: "Extra souls and sprint from every kill and assist." },
          { item: "Fortitude", why: "A lot of health, and regen between hunts." },
        ],
        late: [
          { item: "Burst Fire", why: "Fire rate and move speed whenever you hit a hero." },
          { item: "Hunter's Aura", why: "Lower bullet resist and fire rate on nearby enemies, doubled in a 1v1." },
        ],
      },
      situational: [
        { item: "Point Blank", why: "Huge weapon damage and a slow at close range, where you always shoot from." },
        { item: "Spirit Snatch", why: "If you weave in a lot of melee, it adds spirit damage and steals resist." },
      ],
      weakAgainst: [
        "Bullet resist items such as Metal Skin, and Disarming Hex.",
        "Kiting heroes who keep you beyond your short gun range.",
      ],
      coreItems: ["Kinetic Dash", "Burst Fire", "Trophy Collector", "Fortitude", "Rapid Rounds"],
    },
    {
      id: "stealth-skirmisher",
      name: "Stealth melee skirmisher",
      idea: "Sneak up with Shadow Weave, open with an ambush, and heal through the fight with heavy melee lifesteal.",
      why: [
        "Shadow Weave stealth plus Eternal Night means the target rarely sees you before you hit.",
        "Lifestrike and Melee Lifesteal heal you on every Rend and melee, so you can stay in longer fights.",
        "Superior Duration stretches your bleed, your night and your stealth.",
      ],
      howToPlay: [
        "Stealth up, wait for the ambush bonus to build, then strike.",
        "Stay in the fight after the burst. This build heals through a second and third swipe.",
        "Bullet Resist Shredder from your spirit damage helps your teammates shoot your target too.",
      ],
      skillOrder: ["Rend", "Stalker's Mark", "Eternal Night", "Bloodscent"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Bought by nearly every one of these Drifters: Rend heals you." },
          { item: "Spirit Strike", why: "Spirit damage on melee and lower spirit resist on the target." },
          { item: "Stalker", why: "Wounds, reveals and chases." },
        ],
        mid: [
          { item: "Melee Charge", why: "A harder heavy melee that fully upgraded Rend also triggers." },
          { item: "Bullet Resist Shredder", why: "Your spirit damage strips bullet resist for the whole team." },
          { item: "Spirit Snatch", why: "The power spike of every melee Drifter." },
          { item: "Lifestrike", why: "A big heal and a slow on every melee hit." },
        ],
        late: [
          { item: "Shadow Weave", why: "Stealth up, sprint in, and ambush with bonus damage." },
          { item: "Superior Duration", why: "Longer bleed, longer night, longer stealth." },
          { item: "Duration Extender", why: "Imbue on Stalker's Mark or Eternal Night for even more time." },
        ],
      },
      situational: [
        { item: "Spirit Resilience", why: "Against casters who burst you when you dive." },
        { item: "Healbane", why: "Against healers who keep your targets alive." },
      ],
      weakAgainst: [
        "Reveal effects and area damage that break your stealth.",
        "Anti-heal, which cuts the lifesteal you rely on.",
      ],
      coreItems: ["Lifestrike", "Shadow Weave", "Superior Duration", "Bullet Resist Shredder"],
    },
  ],
  mistakes: [
    {
      mistake: "Diving a hero standing next to their team.",
      why: "They're not isolated, so you lose your bonus damage and get collapsed on.",
      instead: "Wait for them to separate, or use Eternal Night to isolate them.",
    },
    {
      mistake: "Teleporting with Stalker's Mark as soon as it lands.",
      why: "If they're still with their team you appear in the middle of it.",
      instead: "Let the bleed tick and teleport once they're alone or low.",
    },
    {
      mistake: "Using Rend from long range.",
      why: "The bonus melee damage, lifesteal and silence only work up close.",
      instead: "Teleport or walk in first, then swipe.",
    },
    {
      mistake: "Casting Eternal Night while standing on the ground in the open.",
      why: "You stop for a second while casting and are easy to hit.",
      instead: "Jump first and cast mid-air to keep your speed.",
    },
    {
      mistake: "Fighting front-to-back with your team.",
      why: "Drifter has no tools for a straight teamfight and dies before his abilities matter.",
      instead: "Flank, or push a different lane to draw a lone defender to you.",
    },
    {
      mistake: "Staying to fight after a kill.",
      why: "Their team is coming, and your combo is on cooldown.",
      instead: "Leave right away, heal up and look for the next trail.",
    },
    {
      mistake: "Ignoring assists on isolated kills.",
      why: "An assist on a lone hero also gives you the permanent weapon damage.",
      instead: "Join any gank on an isolated hero, even if a teammate gets the kill.",
    },
    {
      mistake: "Finishing low targets with Stalker's Mark.",
      why: "The bleed is based on current health, so it barely hurts a low hero.",
      instead: "Use the Mark to open on a healthy target and finish with Rend or bullets.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Dynamo",
        why: "Quantum Entanglement pulls your target out to his team, and Singularity punishes you for diving in. Hunt when he's far away or his teleport is down.",
      },
      {
        hero: "Lash",
        why: "He reaches any lone ally in seconds with Grapple, so your isolated target stops being isolated. Hunt on the side of the map away from him.",
      },
    ],
    easy: [
      {
        hero: "Mo & Krill",
        why: "He roams alone a lot, and his big health pool feeds your health-based bleed. Mark him early in the fight.",
      },
      {
        hero: "Sinclair",
        why: "A fragile caster who stays at the back. Teleport behind him and silence him with Rend before he can Rabbit Hex you.",
      },
    ],
  },
};
