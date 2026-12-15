import type { HeroGuide } from "../types";

export const sinclair: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Pick off heroes from long range with Vexing Bolt, turn enemies into rabbits, and beat the enemy team with its own ultimate.",
  tldr: [
    "Lane: poke heroes from long range with Vexing Bolt and keep your Assistant shooting beside you.",
    "After lane: stay behind your team, hex whoever dives, and copy the enemy's best ultimate.",
    "Your trick: Vexing Bolt hits harder the longer it flies. Shoot from far away, or redirect it to give it a longer path.",
  ],
  abilities: {
    1: [
      "Cast Spectral Assistant first, then the bolt: the Assistant fires its own bolt, so one cast becomes two hits.",
      "You get one redirect per bolt. Fire it wide around cover, then press Ability 1 to turn it onto a hero who peeks.",
      "Open a gun trade with it: the first upgrade cuts the target's fire rate for 5 seconds.",
      "It now deals full damage to Guardians and Walkers, so you can chip objectives from a safe distance.",
    ],
    2: [
      "Casting it reloads your gun. Use it mid-trade instead of a normal reload.",
      "The swap is your escape. Leave the Assistant behind cover, then swap out when someone dives you. You get two swaps per cast.",
      "The first upgrade cuts its cooldown by 10 seconds, which is why it gets your first points.",
    ],
    3: [
      "Rabbits run faster, so the hex is not a slow. It's a damage window: bolt them and call for burst at once.",
      "It doesn't interrupt abilities. Hex a hero before they start a channel, not during it.",
      "It lands after almost a second. Aim where a moving target will be, or at a hero who has just landed from a jump.",
      "Pair it with an ally's area damage: hexed heroes can't do most actions, so they struggle to get out of it.",
    ],
    4: [
      "Points in this ability upgrade whatever you copy, which is why high-rank players max it second.",
      "You must be within 20m of the hero you copy, so drift toward their best ult before fights, not after.",
      "Copy the ult that hurts your team most, ideally an area ult that can hit several heroes at once.",
      "Using a copy also takes on part of that ult's cooldown, so copying a very long ult means a long wait.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers at long range, where your bolt has room to travel.",
      goal: "Poke the enemy duo low with bolts and avoid close-range fights you can't win.",
      do: [
        "Keep the Assistant out near the wave when you last-hit: it shoots whenever you do.",
        "Hold one bolt charge for the moment an enemy steps up to last-hit.",
        "Hex an enemy who walks up to melee a trooper, then hit them with everything during the window.",
      ],
      spike: "Rapid Recharge: several bolts in a row, each one copied by your Assistant.",
    },
    mid: {
      where: "Near your team, on high ground or behind cover with long sight lines.",
      goal: "Catch rotating heroes with hex plus bolts, and chip objectives from range.",
      do: [
        "Shoot bolts at Guardians and Walkers between fights to speed up every push.",
        "Move with a teammate who has burst. A hex is only as good as the damage that follows it.",
        "Join fights at the Urn and Mid-Boss: grouped enemies are your best hex targets.",
      ],
      spike: "Audience Participation upgrades, plus your first big spirit item.",
    },
    late: {
      where: "Back line, behind your frontliners, never the first hero the enemy sees.",
      goal: "Land the copied ult on as many heroes as you can, and keep bolts on their carry.",
      do: [
        "Fire bolts into the enemy before the fight starts, so they enter it already hurt.",
        "Never walk alone late: one catch with your swap down is a death and a lost objective.",
        "After you use the copy, back off: you have nothing big left until it comes back.",
      ],
      spike: "Superior Cooldown, so bolts and hexes come back faster than the enemy's big abilities.",
    },
  },
  playstyles: [
    {
      id: "bolt-burst",
      name: "Bolt burst",
      idea: "Stack every item that adds damage on top of a big hit, so each Vexing Bolt takes a huge chunk of health and stops healing.",
      why: [
        "Mystic Burst and Tankbuster trigger on big single hits, and a far-travelled bolt is exactly that.",
        "Mystic Vulnerability, Escalating Exposure and Spirit Burn build up with every bolt and every Assistant copy, so later bolts hit hardest.",
        "Reactive Barrier and Healbane cover Sinclair's gaps: a shield when you get stunned, and less healing on whoever you poke.",
      ],
      howToPlay: [
        "Play for picks: hex one hero, then empty all your bolt charges into them.",
        "In long fights, spread bolts across targets. Spirit Burn can only trigger on each enemy once every 20 seconds.",
        "Imbue Mystic Reverb on Vexing Bolt and aim into groups: the delayed splash and lifesteal reward it.",
      ],
      skillOrder: ["Vexing Bolt", "Audience Participation", "Spectral Assistant", "Rabbit Hex"],
      items: {
        laning: [
          { item: "Extra Charge", why: "Two bolts per cooldown. Every high-rank Sinclair in this group buys it first." },
          { item: "Mystic Burst", why: "Bonus damage on any hit over 80, which a bolt clears easily." },
          { item: "Rapid Recharge", why: "Two more bolt charges and faster recharge. The big spike, around 6 minutes." },
        ],
        mid: [
          { item: "Reactive Barrier", why: "A shield when you're stunned or slept, so one catch doesn't kill you." },
          { item: "Tankbuster", why: "Bolts over 165 damage add damage based on the target's health, ignoring spirit resist." },
          { item: "Healbane", why: "Bolt poke also cuts enemy healing, and a kill heals you." },
        ],
        late: [
          { item: "Mystic Vulnerability", why: "Each bolt lowers spirit resist for the next one, and for your team's spirit damage." },
          { item: "Spirit Burn", why: "A few bolts in quick succession pass its threshold: an explosion plus a burn that cuts healing." },
          { item: "Mystic Reverb", why: "Imbue it on Vexing Bolt for lifesteal, a slow and a splash around the target." },
        ],
      },
      situational: [
        { item: "Escalating Exposure", why: "When fights drag on: every bolt makes the next one hit that target harder." },
        { item: "Veil Walker", why: "When divers keep reaching you: walk through a veil to turn invisible, heal and run." },
      ],
      weakAgainst: [
        "High spirit resist and Spellbreaker, which blunts each big bolt.",
        "Fast divers who reach you before your bolts have room to travel.",
      ],
      coreItems: ["Mystic Reverb", "Reactive Barrier", "Tankbuster", "Escalating Exposure", "Spirit Burn"],
    },
    {
      id: "spirit-scaling",
      name: "Spirit power scaling",
      idea: "Skip the damage-amp items and pile up raw spirit power, range and duration, so every bolt, hex and copied ult gets bigger.",
      why: [
        "Bolt damage and Assistant damage scale with spirit power, so raw spirit raises everything at once.",
        "Greater Expansion widens Rabbit Hex and lengthens your range, so one cast catches more of the enemy team.",
        "Superior Duration keeps rabbits as rabbits for longer and the Assistant out for longer.",
      ],
      howToPlay: [
        "Play for teamfights, not picks: wait for the enemy to group, then hex the whole cluster.",
        "Your damage comes online later than the burst build. Farm safely until Boundless Spirit.",
        "Fight from the very back. The extra range lets you bolt and hex from where divers can't easily reach.",
      ],
      skillOrder: ["Vexing Bolt", "Audience Participation", "Spectral Assistant", "Rabbit Hex"],
      items: {
        laning: [
          { item: "Extra Charge", why: "A second bolt, still the first buy." },
          { item: "Extra Spirit", why: "Cheap spirit power for every bolt, and it builds into Improved Spirit." },
          { item: "Improved Spirit", why: "Most of this group has it by 6 minutes for harder lane poke." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "More bolts per fight, each one scaled by your spirit power." },
          { item: "Enchanter's Emblem", why: "Spirit power and cooldowns while above 65% health, easy to keep from the back line." },
          { item: "Mystic Expansion", why: "Imbue it on Rabbit Hex so one cast covers more heroes." },
        ],
        late: [
          { item: "Greater Expansion", why: "Bigger hex, longer range, and some spirit resist." },
          { item: "Boundless Spirit", why: "The big spirit power item, plus health. The signature of this build." },
          { item: "Superior Duration", why: "Longer hex and longer Assistant from every cast." },
        ],
      },
      situational: [
        { item: "Magic Carpet", why: "When divers commit to you: a long flight away, immune to slows." },
        { item: "Superior Cooldown", why: "When fights come back to back and you need more hexes and bolts." },
      ],
      weakAgainst: [
        "Early aggression: this build has little defence until late.",
        "Spread-out teams that never give you a group to hex.",
      ],
      coreItems: ["Boundless Spirit", "Improved Spirit", "Rapid Recharge", "Greater Expansion", "Extra Spirit"],
    },
    {
      id: "utility-support",
      name: "Hex support",
      idea: "Build range, duration and mobility instead of damage, so Rabbit Hex and copied ults land on more heroes for longer.",
      why: [
        "Arcane Surge gives the next ability after a dash-jump more range, duration and spirit power: perfect for a big hex or a copied ult.",
        "Duration Extender and Superior Duration lengthen the hex and the Assistant, so your team gets a longer free window.",
        "The Assistant attacks every time you shoot, so cheap gun items like Opening Rounds win lane trades.",
      ],
      howToPlay: [
        "Dash-jump, then cast. Make Arcane Surge part of every hex.",
        "Stay with your team and set up kills for them. Your hex and your copy are your damage, delivered through allies.",
        "Use Warp Stone to step out of a dive, or forward into range for a fight-winning hex.",
      ],
      skillOrder: ["Vexing Bolt", "Audience Participation", "Spectral Assistant", "Rabbit Hex"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Faster bullets for orbs and last hits, and your Assistant fires with you." },
          { item: "Opening Rounds", why: "Hard trades against healthy heroes early, with a little spirit power too." },
          { item: "Arcane Surge", why: "An extra stamina, and a stronger next ability after each dash-jump." },
        ],
        mid: [
          { item: "Mystic Expansion", why: "Imbue it on Rabbit Hex for a wider area." },
          { item: "Duration Extender", why: "Imbue it on Rabbit Hex so rabbits stay helpless longer." },
          { item: "Warp Stone", why: "A short teleport with bullet resist: your escape when the Assistant swap is gone." },
        ],
        late: [
          { item: "Superior Duration", why: "The signature item: longer hex, longer Assistant, longer item effects." },
          { item: "Greater Expansion", why: "Hex and area copies cover more of the enemy team." },
          { item: "Superior Cooldown", why: "More hexes and bolts per fight." },
        ],
      },
      situational: [
        { item: "Divine Barrier", why: "Cleanse and shield the carry who gets caught." },
        { item: "Slowing Hex", why: "Against mobile heroes: stops their dashes so they can't run out of your team's reach." },
      ],
      weakAgainst: [
        "Teams that out-damage yours: this build adds little damage of its own.",
        "Long-range poke heroes who never come within hex range.",
      ],
      coreItems: ["Arcane Surge", "Warp Stone", "Opening Rounds", "Duration Extender", "Superior Duration"],
    },
  ],
  mistakes: [
    {
      mistake: "Casting Vexing Bolt without the Assistant out.",
      why: "You lose the free second bolt that the Assistant fires.",
      instead: "Summon the Assistant first whenever it's ready, then bolt.",
    },
    {
      mistake: "Using Rabbit Hex to stop a channeled ultimate.",
      why: "Hex doesn't interrupt abilities. The ult keeps going.",
      instead: "Hex before they start, or save it for a stun or silence from a teammate.",
    },
    {
      mistake: "Hexing a hero with no follow-up nearby.",
      why: "Rabbits move faster. A lone hex just lets them run for a few seconds.",
      instead: "Hex when you or a teammate can unload damage on the target right away.",
    },
    {
      mistake: "Copying an ult long before the fight.",
      why: "The copy expires after a few seconds and the cooldown still runs.",
      instead: "Copy when both teams are committing, then cast it straight away.",
    },
    {
      mistake: "Copying an ult that relies on its owner's gun.",
      why: "Your build is spirit power. Gun-based ults do little in your hands.",
      instead: "Copy area damage, crowd control or team-saving ults.",
    },
    {
      mistake: "Spending both Assistant swaps to chase.",
      why: "The swap is your only built-in escape, and Sinclair has little health.",
      instead: "Keep one swap and park the Assistant behind cover as your exit.",
    },
    {
      mistake: "Hexing the enemy tank.",
      why: "The tank was going to soak your team's damage anyway. The hex is wasted on them.",
      instead: "Hex the carry, the diver, or a group of two or more.",
    },
    {
      mistake: "Standing in the front line.",
      why: "Sinclair has no barrier or heal of his own, and divers finish him fast.",
      instead: "Stand behind your frontliners. Your bolts have the range to fight from there.",
    },
    {
      mistake: "Redirecting the bolt the moment you fire it.",
      why: "You have only one redirect. Spend it early and a dodge makes the bolt miss.",
      instead: "Let the bolt fly, then redirect once the target commits to a direction.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lash",
        why: "He drops onto your back line with Grapple and Ground Strike. Keep a swap ready for his landing, and hex him before he starts Death Slam, since hex can't stop it once it's going.",
      },
      {
        hero: "Seven",
        why: "Static Charge stuns you and Storm Cloud melts a back line. Get behind a wall during Storm Cloud, and think about copying it for yourself.",
      },
      {
        hero: "Kelvin",
        why: "Frozen Shelter blocks your bolts and heals his team inside. Save bolts until it drops, or copy it to protect your own team.",
      },
    ],
    easy: [
      {
        hero: "Shiv",
        why: "He has to dash into range to do anything. Hex him as he lands, then bolt him while he can't fight back.",
      },
      {
        hero: "Infernus",
        why: "He needs to be close. Poke him from range in lane, and walk away from Concussive Combustion: hex won't stop it.",
      },
      {
        hero: "Paige",
        why: "Her spirit attacks are slow and easy to read, and she has no real escape, so long-range bolts punish her. Copying Rallying Charge gives your team a map-wide heal.",
      },
    ],
  },
};
