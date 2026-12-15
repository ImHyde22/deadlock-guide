import type { HeroGuide } from "../types";

export const nurseHarrow: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Keep your team alive with healing syringes and delayed damage, spread leeches on the enemy, and fear their whole team with your ultimate.",
  tldr: [
    "Lane: shoot and leech the enemy to build syringe charges, then heal your partner after each trade.",
    "After lane: stay a few steps behind your front line, leech every fight, and heal whoever is focused.",
    "Your trick: Wretched Vapors delays damage, and healing clears it. Vapors an ally, then needle them before the crash.",
  ],
  abilities: {
    1: [
      "Throw it at heroes, not just the wave. Leeches on heroes deal the damage and feed your other abilities.",
      "They eat enemy buff durations. Throw them at a hero who just got a barrier, a speed boost or an ultimate buff.",
      "Collected leeches give regen, fire rate, needle charges and longer ultimate fears. Keep the stack high before big fights.",
      "Put Mystic Expansion on it: a bigger jar hits more heroes in a grouped team.",
    ],
    2: [
      "Damage during the rush is delayed, not removed. The ally takes it, plus extra, when the rush ends.",
      "Use it on the ally who's about to be focused, or on a diver going in, never on someone you can't heal.",
      "The last upgrade also dispels debuffs. Then it's an answer to stuns and silences on your carry.",
    ],
    3: [
      "Your gun now heals allies, and headshots heal more. Aim for the head on teammates too.",
      "Dealing damage refills charges. Switch back to your normal gun between heals to keep them coming.",
      "Reloading spends a charge. Put needles away instead of reloading when no one needs healing.",
      "The last upgrade extends allies' buffs with each shot. Needle a Vapors target to stretch the rush, but heal them before it ends.",
    ],
    4: [
      "The cone is wide and long. You don't need to be close: cast from behind your front line.",
      "Enemies building terror can't dash or use movement abilities, so they can't escape the cone either.",
      "The last upgrade halves the damage you take while channeling and makes it last longer. Then you can cast it closer.",
      "Warden is immune to the fear during Last Stand. Don't waste it on him then.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your partner, at medium gun range.",
      goal: "Win the long lane with healing: trade, heal up, and trade again.",
      do: [
        "Leech the enemy heroes whenever both are near the wave.",
        "Shoot enemies to fill syringe charges, then heal your partner after their trades.",
        "Keep one syringe charge in reserve for when the enemy jumps your partner.",
      ],
      spike: "Kinetic Dash and Titanic Magazine: more shots per magazine means more charges and more healing.",
    },
    mid: {
      where: "With your team, a few steps behind the front line.",
      goal: "Win every team fight by healing faster than the enemy can burst.",
      do: [
        "Start fights with a leech jar on the grouped enemy team.",
        "Watch your carry's health, not your crosshair. Heal before they drop low, not after.",
        "Push with your team, never alone. You win fights, not duels.",
      ],
      spike: "Lurking Terrors unlocked plus Healing Booster or Toxic Bullets, depending on your build.",
    },
    late: {
      where: "Behind your strongest teammate, out of the enemy's direct line of fire.",
      goal: "Keep your carry standing and use your ultimate to break the enemy team's push.",
      do: [
        "Save Vapors for the moment the enemy commits to a target.",
        "Fear the enemy team when they're grouped and facing your front line.",
        "Stay out of sight of their divers. You're the first target once they know you're the healer.",
      ],
      spike: "Superior Duration: longer leeches, longer Vapors, longer channel.",
    },
  },
  playstyles: [
    {
      id: "healer",
      name: "Healer support",
      idea: "Pour everything into healing: more syringes, stronger heals, and a gun that refills your charges fast.",
      why: [
        "Healing Needles refill from damage, so magazine and fire rate items are also healing items.",
        "Healing Booster makes every syringe stronger, and Extra Charge gives Healing Needles another charge.",
        "Arcane Surge and Kinetic Dash both reward a dash-jump, which you do anyway to get into position.",
      ],
      howToPlay: [
        "Pick the ally who will take the most damage and stay where you can see them.",
        "Shoot enemies whenever no one needs healing. That's how charges come back.",
        "Dash-jump before your leech jar or before shooting, to trigger Arcane Surge and Kinetic Dash.",
      ],
      skillOrder: ["Leech Therapy", "Healing Needles", "Wretched Vapors", "Lurking Terrors"],
      items: {
        laning: [
          { item: "Mystic Expansion", why: "Imbue it on Leech Therapy for a bigger jar that hits both lane enemies." },
          { item: "Extended Magazine", why: "More bullets per magazine, so more damage and more refilled charges." },
          { item: "Titanic Magazine", why: "Eight in ten in this group own it by minute 5. Big magazine, more charges." },
          { item: "Kinetic Dash", why: "A dash-jump gives fire rate and extra ammo, both of which refill syringes." },
        ],
        mid: [
          { item: "Healing Booster", why: "The core of this build: every syringe heals more." },
          { item: "Quicksilver Reload", why: "Imbue it on Leech Therapy: extra damage and a free reload when you throw it." },
          { item: "Arcane Surge", why: "Dash-jump, then cast: more range, duration and spirit on your next ability." },
        ],
        late: [
          { item: "Superior Duration", why: "Longer leeches, Vapors and ultimate for the same cooldowns." },
          { item: "Boundless Spirit", why: "Your heals, leeches and ultimate all scale with spirit power." },
        ],
      },
      situational: [
        { item: "Extra Charge", why: "Almost half of this group buys it mid game: one more Healing Needles charge." },
        { item: "Healing Tempo", why: "Late: every syringe also gives your carry fire rate and move speed." },
        { item: "Unstoppable", why: "When the enemy keeps stunning you out of Lurking Terrors." },
      ],
      weakAgainst: [
        "Heavy anti-heal: Healbane, Toxic Bullets and Spirit Burn cut every syringe.",
        "Divers who reach you, since this build has no defense of its own.",
      ],
      coreItems: ["Quicksilver Reload", "Healing Booster", "Kinetic Dash", "Titanic Magazine", "Arcane Surge"],
    },
    {
      id: "spirit-amp",
      name: "Damage support",
      idea: "Heal less and hurt more: leeches and your ultimate shred spirit resist and cut the enemy's healing.",
      why: [
        "Leeches tick spirit damage for seconds on many heroes, so Mystic Vulnerability and Escalating Exposure stack fast.",
        "Healbane and Toxic Bullets cut enemy healing while your own healing still works.",
        "Duration Extender and Superior Duration make leeches and your ultimate tick for longer.",
      ],
      howToPlay: [
        "Throw leeches at the whole enemy team first, then shoot whoever they landed on.",
        "Heal only when an ally is in real danger. Your damage is how you help the rest of the time.",
        "Your ultimate does more damage here. Hold it for when it hits three or more enemies.",
      ],
      skillOrder: ["Leech Therapy", "Healing Needles", "Wretched Vapors", "Lurking Terrors"],
      items: {
        laning: [
          { item: "Extended Magazine", why: "The standard start: more bullets, more charges." },
          { item: "Titanic Magazine", why: "Keeps you shooting long enough to refill syringes between heals." },
          { item: "Arcane Surge", why: "Half this group buys it in lane: a stronger, longer leech jar after a dash-jump." },
        ],
        mid: [
          { item: "Toxic Bullets", why: "Bleed and anti-heal on whoever you shoot. Healers and lifesteal heroes hate it." },
          { item: "Mystic Vulnerability", why: "Leeches lower spirit resist as they tick, on everyone they hit." },
          { item: "Duration Extender", why: "Imbue it on Leech Therapy: longer leeches, more damage and buff drain." },
          { item: "Healbane", why: "Your leeches spread anti-heal across their whole team." },
        ],
        late: [
          { item: "Escalating Exposure", why: "The Mystic Vulnerability upgrade: leech ticks stack spirit amp on every target." },
          { item: "Superior Duration", why: "Leeches and your ultimate deal damage for longer." },
        ],
      },
      situational: [
        { item: "Debuff Reducer", why: "Against crowd control: shorter stuns and silences on you, so your channel survives." },
        { item: "Enchanter's Emblem", why: "Spirit resist, spirit power and cooldowns while you stay healthy." },
      ],
      weakAgainst: [
        "Spirit resist on the enemy, which shrinks leech and ultimate damage.",
        "Burst teams: you have less healing to undo a big combo.",
      ],
      coreItems: ["Escalating Exposure", "Mystic Vulnerability", "Debuff Reducer", "Healbane", "Duration Extender"],
    },
    {
      id: "frontline",
      name: "Durable skirmisher",
      idea: "Buy shields and an escape so you can stand closer to fights, shoot more, and heal from the middle of it.",
      why: [
        "Spirit Shielding and Reactive Barrier keep you alive against the burst and stuns that kill a normal healer.",
        "Toxic Bullets makes your gun a real threat, which also refills syringes faster.",
        "Warp Stone gets you out when divers reach you, or in to save an ally.",
      ],
      howToPlay: [
        "Stand closer than the healer build. You can take a hit, so you can heal from where the fight is.",
        "Shoot more than you heal. More damage means more charges for the heal that matters.",
        "Use Warp Stone to escape first, not to chase.",
      ],
      skillOrder: ["Leech Therapy", "Healing Needles", "Wretched Vapors", "Lurking Terrors"],
      items: {
        laning: [
          { item: "Extra Regen", why: "Seven in ten in this group start with it: you stay in lane longer." },
          { item: "Mystic Expansion", why: "A bigger leech jar on Leech Therapy, for both lane enemies." },
          { item: "Extra Stamina", why: "More dashes to dodge in lane. Almost everyone in this group buys it." },
          { item: "Kinetic Dash", why: "Fire rate and ammo after a dash-jump, so trades refill syringes." },
        ],
        mid: [
          { item: "Spirit Shielding", why: "A barrier when a caster bursts you, plus spirit resist." },
          { item: "Toxic Bullets", why: "Your most bought mid item here: bleed and anti-heal on your gun." },
          { item: "Reactive Barrier", why: "A barrier whenever you're stunned or silenced, right when divers try to kill you." },
          { item: "Warp Stone", why: "An escape with bullet resist on a short cooldown." },
        ],
        late: [
          { item: "Superior Duration", why: "The most common late item in this group: longer everything." },
          { item: "Spirit Lifesteal", why: "Leech ticks heal you, so you survive closer to the fight." },
          { item: "Spiritual Overflow", why: "Shooting heroes stacks fire rate, spirit and lifesteal: a strong hybrid finish." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Late, against healers, so their team can't out-heal yours." },
        { item: "Grit", why: "A cheap barrier for lane or early mid game if you get dived early." },
      ],
      weakAgainst: [
        "Long-range poke that wears your shields down before the fight starts.",
        "Teams that ignore you and kill your carry: this build heals less.",
      ],
      coreItems: ["Spirit Shielding", "Reactive Barrier", "Toxic Bullets", "Warp Stone"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Wretched Vapors and then not healing the target.",
      why: "All the delayed damage lands at once at the end, plus extra. You can kill your own ally.",
      instead: "Only cast it when you can needle that ally during the rush.",
    },
    {
      mistake: "Leaving Healing Needles loaded while you're being dived.",
      why: "Syringes don't hurt enemies, so you can't fight back.",
      instead: "Recast to put them away the moment you need your gun.",
    },
    {
      mistake: "Starting your ultimate while enemies run away.",
      why: "Enemies facing away take half damage and are never feared.",
      instead: "Cast it when they're turned toward you or your front line, in the middle of the fight.",
    },
    {
      mistake: "Channeling Lurking Terrors in the open.",
      why: "One stun cancels a long, expensive channel.",
      instead: "Cast from behind a teammate or wall, after their stuns are spent.",
    },
    {
      mistake: "Healing the tank first.",
      why: "The tank is built to survive. Your syringes do more on the hero dealing the damage.",
      instead: "Heal the carry being focused, and top up the tank only when no one else needs it.",
    },
    {
      mistake: "Standing right next to the ally you heal.",
      why: "Area damage and divers hit you both, and syringes work at range.",
      instead: "Heal from a few steps back and to the side.",
    },
    {
      mistake: "Throwing leeches only at troopers.",
      why: "Most of their value is on heroes: damage, buff drain and your stacks.",
      instead: "Aim the jar where heroes are, and catch the wave as a bonus.",
    },
    {
      mistake: "Healing allies who are already full.",
      why: "Charges are limited, and a wasted one may be the heal your carry needed.",
      instead: "Heal the ally who's taking damage now, and shoot enemies in between.",
    },
    {
      mistake: "Standing where your carry can't be seen.",
      why: "Syringes are bullets. Behind a wall, you can't heal anyone.",
      instead: "Keep a clear line to your carry while staying out of the enemy's line.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "Static Charge stuns you out of your ultimate and his spirit burst kills you fast. Buy Spirit Shielding and channel only after the stun is used.",
      },
      {
        hero: "Infernus",
        why: "His burns tick through Vapors and use up your syringes. Keep needles for the ally he's burning, not yourself.",
      },
      {
        hero: "Dynamo",
        why: "Singularity stuns and pulls your team together, cancelling your channel. Hold your ultimate until after his.",
      },
    ],
    easy: [
      {
        hero: "Haze",
        why: "She dives into your team. When she turns to shoot you, Lurking Terrors stops her dashes and sends her running.",
      },
      {
        hero: "Mo & Krill",
        why: "Combo holds your ally in place: Vapors delays the damage, and needles heal it away before the crash.",
      },
    ],
  },
};
