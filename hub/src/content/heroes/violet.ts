import type { HeroGuide } from "../types";

export const violet: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Control fights from mid range: steer ink shots into heroes to keep your cooldowns rolling, stun one target with a sketch, and trap the enemy team in your ultimate.",
  tldr: [
    "Lane: spend Living Ink charges on the enemy heroes, never on troopers. Each hero hit cuts all your cooldowns.",
    "After lane: pick off lone heroes with Still Life and collect every sketch. They are permanent stats.",
    "Your trick: casting any other ability resets Flow State. Ink, brush, sketch, brush: you always have one more button than the enemy expects.",
  ],
  abilities: {
    1: [
      "Empower is for heroes. Only hero hits cut your cooldowns, so hold charges until an enemy hero is in range.",
      "Each hero hit also cuts item cooldowns by half as much, which is why active items work so well on Violet.",
      "Steer the shots around cover and into the enemy who is hiding. Inked bullets can't headshot, so aim at the body.",
      "Alt-fire Draw paints a wall that blocks shots and movement: cut off an escape route, or wall off a gun carry while you back away.",
    ],
    2: [
      "The damage and slow grow for about 2 seconds of travel. Let the brush run, then flick it when it reaches the target.",
      "The trail gives allies longer slides. Paint it along your team's route for a fast engage or a clean retreat.",
    ],
    3: [
      "Pick a subject who can't break line of sight: someone in the open, or someone already slowed by Flow State.",
      "Keep shooting and casting at your subject while you draw. Each hit fills the sketch faster.",
      "Walk over the sketch to collect it. The stats only count once you pick it up, so grab it before you chase the next fight.",
    ],
    4: [
      "The silence and burst trigger when enemies leave. Cast it on top of a fight, so they choose between staying in with your team or leaving silenced.",
      "Your allies inside gain spirit power. Fight inside it, not from its edge.",
      "Enemies inside are revealed, so it also stops a hidden or invisible hero from slipping away.",
      "The cooldown is very long. Save it for teamfights at objectives, not for one low enemy.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, at the range where you can steer ink into the enemy duo.",
      goal: "Win trades with ink shots, keep your cooldowns short, and stay healthy enough to hold lane.",
      do: [
        "Secure your own orbs with normal bullets. Ink charges are for heroes.",
        "Fire an ink shot, then send Flow State through the same hero. The slow makes your next shots easy to steer.",
        "Use Restorative Shot on an enemy hero for the bigger heal, and step back behind troopers between trades.",
      ],
      spike: "Extra Charge for a third ink charge, plus your first point in Still Life.",
    },
    mid: {
      where: "With your team, near whichever lane or objective they are pushing.",
      goal: "Catch heroes who walk alone and stack sketches before the big fights start.",
      do: [
        "Look for a lone hero rotating between lanes and start Still Life from behind cover.",
        "Fight near walls and corners so you can steer ink around them while the enemy can't shoot you.",
        "Bring Abstract Landscape to the first Mid-Boss or Walker fight. That is where it wins the most.",
      ],
      spike: "Rapid Recharge: more ink shots means more cooldown cuts, which means every ability comes back sooner.",
    },
    late: {
      where: "Behind your frontline, close enough to drop your ultimate on the enemy team.",
      goal: "Start teamfights with the dome and keep the enemy silenced and slowed while your team cleans up.",
      do: [
        "Wait for the enemy to commit to a fight, then cover them with Abstract Landscape.",
        "Save one ink charge for Draw. A wall across the exit can finish a fleeing carry.",
        "Use Still Life on the enemy carry when they step forward, not on the tank who wants your attention.",
      ],
      spike: "Boundless Spirit: every ink shot, brush and sketch hits much harder.",
    },
  },
  playstyles: [
    {
      id: "shielded-skirmisher",
      name: "Shielded spirit skirmisher",
      idea: "The most played build: a spirit caster with layered shields, so you can stay in range long enough to steer ink and finish sketches.",
      why: [
        "Violet does her damage over seconds, not in one burst. Grit, Weapon Shielding and Reactive Barrier keep her alive while she aims.",
        "Heroic Aura adds a teamfight button: bullet resist around you, and the active speeds up your team as your dome goes down.",
        "Tankbuster and Boundless Spirit finish the build, so the enemy frontline can't just stand in your ink.",
      ],
      howToPlay: [
        "Take trades you'd normally avoid. Your shields trigger when they burst you, and your cooldowns are shorter than theirs.",
        "Stay with your team. Heroic Aura and your dome both work only when allies are near you.",
        "Against stuns, keep Reactive Barrier ready and don't start Still Life until their big stun is used.",
      ],
      skillOrder: ["Living Ink", "Abstract Landscape", "Still Life", "Flow State"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "A free heal on a short timer for a hero who trades all lane." },
          { item: "Extra Charge", why: "A third ink charge. Nine in ten high-rank Violets buy it by minute 5." },
          { item: "Grit", why: "A barrier for when the enemy duo tries to all-in you." },
        ],
        mid: [
          { item: "Weapon Shielding", why: "Gun heroes are the ones who punish you while you aim. This blunts their burst." },
          { item: "Rapid Recharge", why: "More ink charges, faster: the engine of every Violet build." },
          { item: "Heroic Aura", why: "Bullet resist for the whole team, and an active that pairs with your dome engage." },
        ],
        late: [
          { item: "Boundless Spirit", why: "A big spirit power jump once your defence is in place." },
          { item: "Tankbuster", why: "Extra damage based on the target's health, so tanks can't ignore your ink." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers and lifesteal: every ink splash cuts their healing." },
        { item: "Spirit Shielding", why: "When the enemy damage is mostly spirit instead of guns." },
      ],
      weakAgainst: [
        "Fast divers who reach you before your shields matter.",
        "Teams that spread out and never let you sketch a target in the open.",
      ],
      coreItems: ["Weapon Shielding", "Heroic Aura", "Reactive Barrier", "Tankbuster", "Boundless Spirit"],
    },
    {
      id: "control",
      name: "Crowd control",
      idea: "Stack slows, a freeze and a teleport on top of your kit, so enemies can never walk out of your sketch or your dome.",
      why: [
        "Cold Front and Arctic Blast add slows and a freeze. A frozen or slowed hero can't break line of sight on Still Life.",
        "Ink hits cut item cooldowns too, so Cold Front, Warp Stone and Arctic Blast come back sooner than on other heroes.",
        "Warp Stone puts you in range for a sketch or a dome, and gets you out after. Counterspell answers the enemy's big spell.",
      ],
      howToPlay: [
        "Play as the setup, not the damage. Freeze or slow first, then sketch, then let your team kill.",
        "Use Warp Stone to start a fight from an angle the enemy isn't watching.",
        "Watch for the enemy's main stun or pull and parry it with Counterspell, then answer with your own control.",
      ],
      skillOrder: ["Living Ink", "Abstract Landscape", "Still Life", "Flow State"],
      items: {
        laning: [
          { item: "Rusted Barrel", why: "Cuts the enemy's fire rate and bullet resist for a winning trade." },
          { item: "Extra Charge", why: "The third ink charge, still the first priority." },
          { item: "Cold Front", why: "An early area slow. Seven in ten players on this build buy it by minute 6." },
        ],
        mid: [
          { item: "Spirit Shielding", why: "The control build fights casters up close, so it shields against spirit burst." },
          { item: "Mystic Shot", why: "Extra spirit damage on a bullet, and inked bullets are easy to land." },
          { item: "Warp Stone", why: "A teleport to reach sketch or dome range, or to escape after." },
        ],
        late: [
          { item: "Arctic Blast", why: "The signature item: a big freeze that sets up your sketch and your dome." },
          { item: "Counterspell", why: "Parries an enemy ability, which protects you while you channel." },
          { item: "Superior Cooldown", why: "Every ability back sooner, so the control never stops." },
        ],
      },
      situational: [
        { item: "Heroic Aura", why: "When your team groups for most fights, add its bullet resist and speed burst." },
        { item: "Reactive Barrier", why: "Against heavy stun teams, if you get caught before you can parry." },
      ],
      weakAgainst: [
        "Unstoppable and debuff resist, which shrug off your slows, freeze and silence.",
        "Long games against scaling carries. This build trades raw damage for control.",
      ],
      coreItems: ["Arctic Blast", "Cold Front", "Warp Stone", "Spirit Shielding", "Superior Cooldown"],
    },
    {
      id: "ink-burst",
      name: "Ink damage carry",
      idea: "Lighter defence, more spirit damage: you are the team's damage, and you heal off every ink splash.",
      why: [
        "Extra Spirit and Improved Spirit come early, so every ink splash and brush hits harder from mid game on.",
        "Spirit Lifesteal heals you off your own spirit damage, which Violet deals constantly.",
        "Healbane and Spirit Burn add healing cuts and a burn on top of the ink, so healers and tanks can't sit in it.",
      ],
      howToPlay: [
        "Stay a little further back than the other builds. You have less defence, so your range keeps you alive.",
        "Throw every ink charge at a hero and chain abilities between shots. The more you cast, the more you heal.",
        "Pick the enemy damage dealer as your Still Life subject. A stun plus your damage should finish them.",
      ],
      skillOrder: ["Living Ink", "Abstract Landscape", "Still Life", "Flow State"],
      items: {
        laning: [
          { item: "Extra Charge", why: "The third ink charge before anything else." },
          { item: "Extra Spirit", why: "Spirit power for every ink splash, and it builds into Improved Spirit." },
          { item: "Mystic Shot", why: "Bonus spirit damage on a bullet you steer into the target." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "Three in four players on this build buy it: more ink, more cooldown cuts." },
          { item: "Healbane", why: "Your ink splash applies it, cutting the enemy's healing in every trade." },
          { item: "Improved Spirit", why: "Raw spirit power for every ability." },
          { item: "Spirit Lifesteal", why: "Your constant spirit damage becomes constant healing." },
        ],
        late: [
          { item: "Boundless Spirit", why: "The big spirit power upgrade the build scales into." },
          { item: "Spirit Burn", why: "Your steady spirit damage keeps triggering the burn and its healing cut." },
        ],
      },
      situational: [
        { item: "Enchanter's Emblem", why: "If you poke safely from range and stay above two thirds health, it adds spirit and cooldown cuts." },
        { item: "Spirit Shielding", why: "When enemy casters keep bursting you before you can heal." },
      ],
      weakAgainst: [
        "Divers and pullers: with less defence, one stun can kill you.",
        "Anti-heal and spirit resist, which cut both your damage and your lifesteal.",
      ],
      coreItems: ["Spirit Lifesteal", "Healbane", "Rapid Recharge", "Improved Spirit", "Spirit Burn"],
    },
  ],
  mistakes: [
    {
      mistake: "Spending ink shots on troopers.",
      why: "The cooldown cuts only happen on hero hits. A wasted charge is a slower Still Life and a slower Flow State.",
      instead: "Last-hit with normal bullets. Save ink for enemy heroes.",
    },
    {
      mistake: "Flicking Flow State the moment you cast it.",
      why: "Its damage and slow grow over about 2 seconds of travel. An early flick does the minimum.",
      instead: "Let the brush travel to the target first, then flick.",
    },
    {
      mistake: "Starting Still Life on a hero next to cover.",
      why: "Breaking line of sight cancels the sketch, and the cooldown is long.",
      instead: "Wait until they are in the open, or slow them first with Flow State or Cold Front.",
    },
    {
      mistake: "Leaving the sketch on the ground.",
      why: "The permanent stats only count when you pick it up. Uncollected sketches are wasted kills.",
      instead: "Walk over it as soon as it's safe. Plan your path back past it.",
    },
    {
      mistake: "Casting Abstract Landscape where no enemy stands.",
      why: "Its silence and burst only hit enemies who leave it. An empty dome only gives your team spirit.",
      instead: "Drop it on top of a fight that has already started, so enemies are caught inside.",
    },
    {
      mistake: "Trusting an ink wall to stop a melee hero.",
      why: "A heavy melee breaks the wall. It hurts them, but it doesn't stop a determined diver.",
      instead: "Use walls against ranged heroes and escape paths. Against divers, keep distance and a shield.",
    },
    {
      mistake: "Buying headshot or bullet-proc items.",
      why: "Inked bullets can't headshot, and some on-hit items don't work with them.",
      instead: "Stick to spirit, cooldown and shield items, as every high-rank build does.",
    },
    {
      mistake: "Sketching while the enemy's stun is still ready.",
      why: "You are focused on one target and easy to catch while you draw.",
      instead: "Wait for their main stun or pull to go out, or stand behind your frontline before you start.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lash",
        why: "Grapple jumps over your walls and Death Slam lifts you mid-sketch. Keep Reactive Barrier or Counterspell for his slam and stay near your team.",
      },
      {
        hero: "Lady Geist",
        why: "Life Drain out-heals your ink chip, and Soul Exchange turns her low health into yours. Buy Healbane early and never sketch her at low health.",
      },
      {
        hero: "Holliday",
        why: "Spirit Lasso pulls and stuns you from range, and Bounce Pad clears your walls. Stay behind troopers in lane and bait the lasso before you commit.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "When he flies with Rain of Arrows he has nowhere to hide from Still Life. Sketch him in the air and steer ink into him.",
      },
      {
        hero: "Venator",
        why: "He needs close range. Flow State slows him and an ink wall in his path blocks his shots. Keep the distance and he can't trade.",
      },
    ],
  },
};
