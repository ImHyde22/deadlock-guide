import type { HeroGuide } from "../types";

export const vyper: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Slide in from the flank, slow one target with daggers, and finish them up close with your gun and Lethal Venom.",
  tldr: [
    "Lane: win short close-range trades. Slide in, dagger, shoot, slide back out.",
    "After lane: hunt lone heroes from the side, and use Petrifying Bola to take one enemy out of a fight.",
    "Your trick: Lethal Venom is a finisher. It hits hardest on low targets and goes through petrify, so Bola, Venom, then shoot as the petrify ends.",
  ],
  abilities: {
    1: [
      "Throw both daggers at the same hero. Stacks only build on one target, so the second dagger hits harder and slows more.",
      "The second upgrade makes each dagger strip bullet resist, so throw them right before you start shooting.",
      "It's spirit damage, so it triggers Bullet Resist Shredder and spirit on-hit items.",
      "Maxed last: early on, one upgrade's extra charge is enough.",
    ],
    2: [
      "Cast it when the target is at half health or less. Damage grows as their health drops, up to the maximum at 30%.",
      "Range is only 10m. Get close with a slide first, then cast it.",
      "The second upgrade cuts healing on the target by 40%. Take it early against healers and lifesteal heroes.",
      "It ignores petrify's damage block, so it's the one thing that still hurts a petrified enemy.",
    ],
    3: [
      "Passive. Slide everywhere: up ramps, around corners and into fights. Walking wastes your best tool.",
      "Max it first: the last upgrade gives a barrier on every slide, so each slide is also a shield.",
      "The second upgrade adds two stamina: more dashes to chase or escape.",
      "The barrier scales with spirit power, which is one reason the spirit-hybrid build works.",
    ],
    4: [
      "A direct hit petrifies: the target can't act, but also takes no damage. Use it to remove a hero from the fight.",
      "Petrify the hero who would save your target, such as their support or tank, then kill the target.",
      "A miss still slows everyone in a large area, so it's also a way to stop a group chasing you.",
      "The last upgrade petrifies everyone in the area: a full-team stop your team can set up around.",
    ],
  },
  phases: {
    laning: {
      where: "Close to your troopers, inside 15m of the enemy when you trade.",
      goal: "Win short trades and take the first kill when the enemy drops low.",
      do: [
        "Slide in, throw a dagger, shoot, then slide back before they can answer.",
        "Keep Lethal Venom until the enemy is low. On a full-health hero it does little.",
        "Melee last-hit troopers when you're close: those souls can't be denied.",
      ],
      spike: "Second point in Lethal Venom: anti-heal and a much shorter cooldown.",
    },
    mid: {
      where: "Side lanes and flanks, close to cover.",
      goal: "Catch heroes walking alone, then turn each kill into a Guardian or Walker.",
      do: [
        "Approach from the side or behind. Daggers slow them, so they can't run once you're close.",
        "Join team fights late, from the flank, after the enemy has used their stuns.",
        "Farm camps between ganks. Your damage grows with items, so keep your soul lead.",
      ],
      spike: "Burst Fire: fire rate and speed every time you hit, and most high-rank Vypers buy it.",
    },
    late: {
      where: "Flank of every fight, never at the front.",
      goal: "Kill the enemy carry in the first seconds of the fight.",
      do: [
        "Wait for the enemy's big stun or silence to be used, then slide in.",
        "Bola a group to petrify them all, Venom the carry, and be shooting the moment the petrify ends.",
        "If you can't reach the carry, kill whoever is closest and slide out. Don't chase into their team.",
      ],
      spike: "Mercurial Magnum or Unstoppable, depending on the build.",
    },
  },
  playstyles: [
    {
      id: "spirit-hybrid",
      name: "Scaling spirit-gun hybrid",
      idea: "Mix gun damage with enough spirit power that daggers, Venom and shocks all add up, and scale into a late-game carry.",
      why: [
        "Daggers and Venom deal spirit damage, which triggers Bullet Resist Shredder: your bullets hit harder right after every ability.",
        "Tesla Bullets add shock damage that bounces between enemies, and spirit power makes your daggers, Venom and slide barrier stronger too.",
        "Stamina Mastery and Capacitor solve Vyper's biggest problem late: reaching the target and stopping them from escaping.",
      ],
      howToPlay: [
        "Always open with abilities, then shoot. The shredder makes your bullets count after a dagger or Venom.",
        "Play patiently until Mercurial Magnum. This build gets stronger every minute.",
        "Use Capacitor on the hero most likely to escape, before you commit your slides.",
      ],
      skillOrder: ["Slither", "Lethal Venom", "Petrifying Bola", "Screwjab Dagger"],
      items: {
        laning: [
          { item: "Close Quarters", why: "Nearly every Vyper buys it first: you fight inside 15m anyway." },
          { item: "Battle Vest", why: "More gun damage and fire rate while you're healthy, and slide barriers keep you healthy." },
          { item: "Improved Spirit", why: "Builds from Extra Spirit. Stronger daggers, Venom and slide barriers." },
        ],
        mid: [
          { item: "Bullet Resist Shredder", why: "Your daggers and Venom trigger it, so the whole team shoots through their armor." },
          { item: "Tesla Bullets", why: "Shocks bounce between enemies. The mid-game spike of this build." },
          { item: "Burst Fire", why: "Fire rate and move speed whenever you hit a hero, plus longer slides." },
          { item: "Stamina Mastery", why: "An extra air jump or dash and more stamina, so you reach heroes and escape after." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "The upgrade of Quicksilver Reload: imbue it on Screwjab Dagger for a reload and fire rate on every throw." },
          { item: "Capacitor", why: "A strong slow that also blocks stamina and movement abilities. Nobody escapes it." },
          { item: "Unstoppable", why: "Immune to stuns and silences for a few seconds, so you can dive their crowd control." },
        ],
      },
      situational: [
        { item: "Debuff Reducer", why: "A cheaper answer to slows and stuns before you can afford Unstoppable." },
        { item: "Split Shot", why: "When fights are grouped: multishot hits several heroes and stacks damage." },
        { item: "Spirit Resilience", why: "Against spirit burst heroes who kill you as you dive in." },
      ],
      weakAgainst: [
        "Fast games where the enemy wins before your late items come.",
        "Spirit resist stacking, which blunts your daggers, Venom and shocks.",
      ],
      coreItems: ["Bullet Resist Shredder", "Improved Spirit", "Capacitor", "Tesla Bullets", "Stamina Mastery"],
    },
    {
      id: "close-duelist",
      name: "Close-range duelist",
      idea: "Skip the spirit items and win every close fight with raw gun damage, lifesteal and a reload on each dagger.",
      why: [
        "Point Blank and Close Quarters reward the range Vyper already fights at.",
        "Quicksilver Reload on Screwjab Dagger refills your magazine mid-fight, so you never stop shooting during a duel.",
        "Bullet Lifesteal heals you through the trade, so you can go from one fight into the next.",
      ],
      howToPlay: [
        "Look for 1v1s. You beat almost anyone at close range in a fair duel.",
        "Throw a dagger when your magazine runs low: the reload keeps your damage going.",
        "Heal through lifesteal on troopers and camps instead of walking back to base.",
      ],
      skillOrder: ["Slither", "Lethal Venom", "Petrifying Bola", "Screwjab Dagger"],
      items: {
        laning: [
          { item: "Close Quarters", why: "Your core damage item, bought in the first minute." },
          { item: "Rapid Rounds", why: "Cheap fire rate for close-range trades." },
          { item: "Grit", why: "A short barrier that helps you survive the all-ins you start." },
        ],
        mid: [
          { item: "Burst Fire", why: "Fire rate and speed each time you hit, the best buy of the mid game." },
          { item: "Bullet Lifesteal", why: "Heals you through every duel and lets you stay out longer." },
          { item: "Quicksilver Reload", why: "Imbue it on Screwjab Dagger: every throw reloads you and adds fire rate." },
          { item: "Swift Striker", why: "A big jump in fire rate for your main damage source." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "Upgrades Quicksilver Reload: more fire rate, ammo and bonus damage." },
          { item: "Vampiric Burst", why: "A burst of lifesteal, fire rate and ammo for the moment you commit." },
          { item: "Unstoppable", why: "Lets you finish the duel even if they try to stun you." },
        ],
      },
      situational: [
        { item: "Point Blank", why: "More weapon damage and a slow inside 15m, when you keep reaching your targets." },
        { item: "Spirit Shielding", why: "Against spirit burst: a barrier when a big combo lands on you." },
      ],
      weakAgainst: [
        "Bullet resist items like Metal Skin and Plated Armor.",
        "Heroes who keep you at range with slows and knockbacks.",
      ],
      coreItems: ["Point Blank", "Spirit Shielding", "Swift Striker", "Mercurial Magnum", "Quicksilver Reload"],
    },
    {
      id: "pure-gun",
      name: "Pure gun brawler",
      idea: "Put almost every soul into weapon items and lifesteal, and use your abilities only to slow, shred and finish.",
      why: [
        "Intensifying Magazine grows your damage the longer you keep shooting, and slides let you keep shooting while dodging.",
        "Split Shot and Burst Fire turn grouped fights into huge damage, even without spirit power.",
        "Dagger bullet resist shred and Venom's missing-health damage still work with no spirit items, so the kit stays useful.",
      ],
      howToPlay: [
        "Hold the trigger. This build is weakest when you stop shooting to reposition.",
        "Fight inside the enemy team's edge, where Split Shot hits two or three heroes.",
        "Pop Vampiric Burst as you commit and keep firing through the heal.",
      ],
      skillOrder: ["Slither", "Lethal Venom", "Petrifying Bola", "Screwjab Dagger"],
      items: {
        laning: [
          { item: "Close Quarters", why: "The standard first buy for every Vyper build." },
          { item: "Rapid Rounds", why: "Seven in ten players of this build buy it early." },
          { item: "Intensifying Magazine", why: "Damage that ramps up as you keep firing in long trades." },
        ],
        mid: [
          { item: "Burst Fire", why: "Nine in ten players of this build buy it: fire rate and speed on hit." },
          { item: "Split Shot", why: "Multishot that stacks weapon damage when you hit several heroes." },
          { item: "Bullet Lifesteal", why: "Your only real sustain in a build with almost no defensive spirit." },
        ],
        late: [
          { item: "Vampiric Burst", why: "Huge lifesteal, fire rate and extra ammo for one decisive fight." },
          { item: "Unstoppable", why: "Stuns are what kill a gun Vyper. This ignores them for a few seconds." },
          { item: "Debuff Reducer", why: "Shorter slows and stuns from every source, for less than Unstoppable." },
        ],
      },
      situational: [
        { item: "Monster Rounds", why: "In lane, if you farm camps a lot and want faster, safer clears." },
        { item: "Battle Vest", why: "If you can trade from full health: extra damage and fire rate early." },
      ],
      weakAgainst: [
        "Bullet resist and bullet evasion items.",
        "Long crowd-control chains that stop you from shooting.",
      ],
      coreItems: ["Intensifying Magazine", "Vampiric Burst", "Bullet Lifesteal", "Split Shot"],
    },
  ],
  mistakes: [
    {
      mistake: "Opening a fight with Lethal Venom.",
      why: "Its damage grows with the target's missing health, so on a full-health hero it's wasted.",
      instead: "Open with daggers and gun, and Venom once they're at half health or lower.",
    },
    {
      mistake: "Shooting a petrified enemy.",
      why: "Petrified units block all damage. You empty your magazine for nothing.",
      instead: "Reload, get in position and cast Lethal Venom, which ignores the block.",
    },
    {
      mistake: "Petrifying the hero your team is already killing.",
      why: "Petrify blocks damage, so you give them a few seconds of safety and time for heals.",
      instead: "Petrify the second hero, such as their support or a diver, or call it so your team waits.",
    },
    {
      mistake: "Throwing daggers at two different heroes.",
      why: "Stacks only build on one target, so you lose the bonus damage and slow.",
      instead: "Put both daggers on the hero you plan to kill.",
    },
    {
      mistake: "Walking instead of sliding.",
      why: "Slither is your mobility and, once maxed, your shield.",
      instead: "Slide into fights, out of fights and up ramps. Keep moving low.",
    },
    {
      mistake: "Trading from long range.",
      why: "Close Quarters, Point Blank and Venom all need you within 10 to 15m.",
      instead: "Close the gap with slides first, then shoot.",
    },
    {
      mistake: "Diving before the enemy has used their crowd control.",
      why: "Vyper is fragile. One stun in the middle of their team is a death.",
      instead: "Wait for their stun or silence to land on someone else, or buy Unstoppable.",
    },
    {
      mistake: "Buying headshot items.",
      why: "Vyper's headshots deal less bonus damage than most heroes'.",
      instead: "Buy fire rate and plain weapon damage instead.",
    },
    {
      mistake: "Fighting at the front of your team.",
      why: "You're an assassin, not a tank. You take all the focus and die first.",
      instead: "Stand on the flank and enter after the fight starts.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "Static Charge stuns you as you slide in, and Storm Cloud punishes close range. Bait the Static Charge first, and break line of sight during Storm Cloud.",
      },
      {
        hero: "Lady Geist",
        why: "Life Drain heals her through your trades and Soul Exchange swaps her low health for yours. Venom's anti-heal cuts the drain; go for the kill after Soul Exchange is used.",
      },
      {
        hero: "Apollo",
        why: "Riposte deflects your daggers and Venom and dashes him onto you. Use only your gun while Riposte is up, then throw abilities once it's spent.",
      },
    ],
    easy: [
      {
        hero: "Pocket",
        why: "Fragile and slow to escape once slowed by daggers. When he hides in his Satchel, wait next to it and Venom him as he comes out.",
      },
      {
        hero: "Mina",
        why: "Low health and one escape. Stack daggers to slow her, and cast Venom before she can disperse with Sanguine Retreat.",
      },
    ],
  },
};
