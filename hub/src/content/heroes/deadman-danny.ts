import type { HeroGuide } from "../types";

export const deadmanDanny: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Fly above the fight, mark enemies with missiles, dive-bomb any group that bunches up, then grab and slam the ones left low.",
  tldr: [
    "Lane: poke with Strix Salvo, then cash in each mark with a charged shot. Keep jetpack heat spare for an escape.",
    "After lane: hover at the edge of fights and dive the moment two or more enemies stand close together.",
    "Your trick: Chimera's dive stuns you if it hits no hero. Only dive onto a hero, and press Ability 2 to drop early instead of waiting for the overheat.",
  ],
  abilities: {
    1: [
      "Drag the line across where enemies will walk, not where they stand: the missiles sit in the ground for a few seconds and go off when someone steps close.",
      "Every mark is worth one charged shot: bonus spirit damage plus a slow. Fire one charged shot per mark before the marks fade.",
      "Mark, slow with a charged shot, then dive: a slowed enemy can't walk out of the Chimera blast.",
      "The first upgrade cuts 12 seconds off the cooldown. That's why some players max Salvo before Chimera.",
    ],
    2: [
      "Max it first: the last upgrade halves the cooldown and adds big spirit damage whenever the dive hits a hero.",
      "The second upgrade removes the self-damage and heals you on a hit, so a good dive also refills you.",
      "Once the jetpack overheats it can't fly again until it fully cools. Don't spend all your heat diving in if you'll need to fly out.",
      "Dive from above and behind your target. They see you late and have no time to step out of the blast.",
    ],
    3: [
      "Spraying an enemy vents jetpack heat. Use it mid-flight to stay in the air longer before you dive.",
      "The backblast throws you backwards. Face the enemy and it doubles as an escape; use it while chasing and it carries you out of range.",
      "It shreds bullet resist, so spray first, then shoot: your gun and your team's bullets hit harder for a few seconds.",
      "It deals weapon damage, so Metal Skin blocks it. Wait out the active instead of wasting the spray.",
    ],
    4: [
      "Damage rises against enemies under half health. Grab the hero your dive or salvo just brought low.",
      "You take spirit damage on the way down too. Check your own health before you grab someone.",
      "Grab range is short (10m). Close in with the jetpack first, or wait for an enemy to walk up to you.",
      "A Counterspell parry or an active Unstoppable stops the grab. Wait until those are spent.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers at mid range, close enough to land charged shots, far enough to fly back to safety.",
      goal: "Win trades with marks and charged shots, and dive a low enemy once you know it will land.",
      do: [
        "Throw Strix Salvo under the enemy when they step up to last-hit, then charged-shot whoever it marked.",
        "Put early points into Chimera Mk1 and Strix Salvo. Chimera's last upgrade is your first big power jump.",
        "Fight on the ground most of the lane. Fly up only to reach a low enemy or to get out.",
      ],
      spike: "Close The Deal unlocked plus Mystic Burst: an enemy under half health in lane is a kill.",
    },
    mid: {
      where: "Above and beside the lane your team pushes, with a wall or building to fly over.",
      goal: "Dive groups that bunch up at objectives and grab the heroes who come out low.",
      do: [
        "Watch for clumps around a Guardian, the Soul Urn or the Mid-Boss. Two or more heroes close together is your signal.",
        "Gank side lanes over the top of buildings, so enemies see you only when you start the dive.",
        "Back off while Chimera cools down. On foot you're a marksman with no escape.",
      ],
      spike: "Tankbuster plus a maxed Chimera Mk1: each dive that lands also triggers its bonus damage.",
    },
    late: {
      where: "Edge of the fight, high enough to see their backline, out of range of their slows.",
      goal: "Dive the enemy backline after your frontline has drawn their stuns.",
      do: [
        "Let your tank start the fight. Fly in once their big stun or slow has gone on someone else.",
        "Aim dives at carries and supports standing together, not at the tank in front.",
        "If you're about to die anyway, stay near enemies: you still explode on death.",
      ],
      spike: "Boundless Spirit and Superior Cooldown: dives and salvos come back for every fight.",
    },
  },
  playstyles: [
    {
      id: "spirit-dive",
      name: "Spirit dive bomber",
      idea: "Stack spirit power and cooldown so every jetpack dive is a nuke, and follow each one with marked charged shots and a grab.",
      why: [
        "The dive, Strix Salvo and Close The Deal all deal spirit damage, so spirit power raises every hit you land.",
        "Cooldown items stack with Chimera's last upgrade, which already halves its cooldown on a hit. More dives means more kills.",
        "Mystic Burst and Tankbuster trigger on big single hits, and the dive explosion is exactly that.",
      ],
      howToPlay: [
        "Hover out of reach until enemies group, then dive in one go. A half-committed flight just gets you shot.",
        "Between dives, mark with Salvo and land charged shots. The gun is your follow-up, not your main damage.",
        "Count the enemy's slows and stuns. Each one used elsewhere makes your next dive safer.",
      ],
      skillOrder: ["Chimera Mk1", "Strix Salvo", "Close The Deal", "Jettison Fuel"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Faster bullets make charged shots on marked targets easy to land. Almost every Danny buys it first." },
          { item: "Mystic Burst", why: "The dive explosion hits hard enough to set it off, adding a chunk of lane damage." },
          { item: "Improved Spirit", why: "Cheap spirit power for every ability, and it later builds into Boundless Spirit." },
        ],
        mid: [
          { item: "Reactive Barrier", why: "You're the hero enemies try to stun out of the sky. A shield when it happens keeps you alive." },
          { item: "Toxic Bullets", why: "Charged shots between dives build its bleed and cut enemy healing." },
          { item: "Tankbuster", why: "Bonus damage on big ability hits that ignores spirit resist, so dives hurt tanks too." },
        ],
        late: [
          { item: "Greater Expansion", why: "A wider dive explosion and longer salvo line hit more heroes per cast." },
          { item: "Superior Cooldown", why: "Every ability comes back faster, including your ultimate. A signature item of this build." },
          { item: "Boundless Spirit", why: "The big spirit power finish. Each dive and grab now takes a large share of a carry's health." },
        ],
      },
      situational: [
        { item: "Compress Cooldown", why: "Imbue it on Chimera Mk1 in the mid game for more dives before Superior Cooldown." },
        { item: "Dispel Magic", why: "Against slows and cold: clearing them puts you back in the air." },
        { item: "Spirit Burn", why: "Late, against healers: a dive plus a salvo or grab passes its damage threshold and cuts their healing." },
      ],
      weakAgainst: [
        "Teams with lots of slows, cold effects or Slowing Hex, which ground you and ruin your dives.",
        "Spread-out teams that never bunch up, so each dive only hits one hero.",
      ],
      coreItems: ["Compress Cooldown", "Superior Cooldown", "Boundless Spirit", "Improved Spirit", "Reactive Barrier"],
    },
    {
      id: "hybrid-gun",
      name: "Long-range hybrid gun",
      idea: "Shoot from long range with burst fire and charged shots, using Jettison Fuel and your spirit hits to strip bullet resist, and save the jetpack for finishing and escaping.",
      why: [
        "Danny can't land headshots, so flat damage items like Long Range, Sharpshooter and Express Shot are worth more on him than precision items.",
        "Strix Salvo and the dive deal spirit damage, which triggers Bullet Resist Shredder. Jettison Fuel shreds bullet resist on top.",
        "Opening Rounds hits harder on healthy enemies, and Close The Deal hits harder on low ones, so you have damage at both ends of a fight.",
      ],
      howToPlay: [
        "Stay far back for most of the fight. Long Range and Sharpshooter only pay off at distance.",
        "Dive to finish a low target or to escape, not to open the fight like the spirit build does.",
        "Spray Jettison Fuel on the hero your team is shooting, then fire. The shred helps everyone.",
      ],
      skillOrder: ["Chimera Mk1", "Strix Salvo", "Close The Deal", "Jettison Fuel"],
      items: {
        laning: [
          { item: "Opening Rounds", why: "Extra gun damage on healthy enemies, the half of the fight where your ultimate is weak." },
          { item: "Battle Vest", why: "Bullet resist and more gun damage while you stay healthy, which poking from range helps with." },
          { item: "Long Range", why: "Big gun damage at distance, where this build wants to stand anyway." },
        ],
        mid: [
          { item: "Bullet Resist Shredder", why: "Your salvo and dive apply it, so your bullets and your team's hit harder." },
          { item: "Sharpshooter", why: "More long-range damage and faster bullets. The signature item of the gun build." },
          { item: "Dispel Magic", why: "A gun Danny has little health. Removing a slow or stun is how you get away from divers." },
        ],
        late: [
          { item: "Express Shot", why: "Every few seconds a double shot with big bonus damage, a burst on top of your marks." },
          { item: "Greater Expansion", why: "Longer salvo and a bigger dive blast, plus spirit resist you otherwise lack." },
        ],
      },
      situational: [
        { item: "Intensifying Magazine", why: "When you can hold fire on one target for a long time, like a tank or an objective." },
        { item: "Toxic Bullets", why: "Against healers and lifesteal: your sustained fire builds the bleed and cuts their healing." },
      ],
      weakAgainst: [
        "Divers who reach you: gun items give little health, and your jetpack is your only escape.",
        "Metal Skin and heavy bullet resist, which blank your gun and Jettison Fuel.",
      ],
      coreItems: ["Bullet Resist Shredder", "Battle Vest", "Long Range", "Sharpshooter", "Express Shot"],
    },
  ],
  mistakes: [
    {
      mistake: "Overheating the jetpack on the way in.",
      why: "After overheating you can't fly again until it fully cools, so you're stuck on foot inside their team.",
      instead: "Keep some heat for the way out, or vent heat by spraying Jettison Fuel on an enemy.",
    },
    {
      mistake: "Shooting marked enemies with normal bullets.",
      why: "Only a charged shot consumes the mark. Normal shots leave the bonus damage and slow unused until the mark fades.",
      instead: "After every salvo hit, swap to charged shots on the marked heroes.",
    },
    {
      mistake: "Grabbing a full-health tank with Close The Deal.",
      why: "The bonus damage only applies under half health, and you take damage on the way down too.",
      instead: "Save it for a carry or support your dive or salvo already brought low.",
    },
    {
      mistake: "Grabbing someone while you're low yourself.",
      why: "Close The Deal hurts you too, so it can finish you instead of them.",
      instead: "Back off and heal, or let your team finish the target.",
    },
    {
      mistake: "Spraying Jettison Fuel while chasing.",
      why: "The backblast throws you backwards, out of range of the enemy you were chasing.",
      instead: "Use it when enemies come to you, or when you want the knockback to escape.",
    },
    {
      mistake: "Flying over Kelvin or into heavy slows.",
      why: "Slows hit you in the air, and cold drains your heat, so you drop early, often on your own.",
      instead: "Stay grounded until their slows are spent, and buy Dispel Magic if they have many.",
    },
    {
      mistake: "Diving into the enemy tank at the front.",
      why: "The tank survives the blast, and their carry shoots you while your jetpack cools.",
      instead: "Fly past the front line and dive the carry or support behind it.",
    },
    {
      mistake: "Diving first in a late-game fight.",
      why: "Every unused stun and slow on their team goes into you, and you can't fly out.",
      instead: "Wait for your tank to start the fight and for their crowd control to be used.",
    },
    {
      mistake: "Diving with the gun build like it's the spirit build.",
      why: "Long Range and Sharpshooter lose their bonus up close, and gun items give you little health to survive there.",
      instead: "On the gun build, shoot from distance and keep Chimera to finish or escape.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "Static Charge stuns you in the air and Lightning Ball hits you from range. Fly only after Static Charge is used, and break line of sight during Storm Cloud.",
      },
      {
        hero: "Lady Geist",
        why: "Malice slows you in the air, and Soul Exchange swaps her low health with yours after you take dive damage. Buy spirit resist and stay healthy around her.",
      },
      {
        hero: "Lash",
        why: "Grapple reaches you while you fly, and Death Slam pulls you out of the sky. Keep your heat for escaping until his ultimate is used.",
      },
    ],
    easy: [
      {
        hero: "Venator",
        why: "His shotgun and Gutshot work up close and near walls. Stay at mid range, dodge his trap and dive him when Ira Domini is down.",
      },
    ],
  },
};
