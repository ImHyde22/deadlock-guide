import type { HeroGuide } from "../types";

export const solomon: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Control space with chess pieces: zone with bishops, lock enemies down with rooks, protect allies with knights, and finish fights with the queen.",
  tldr: [
    "Lane: park a bishop by the wave and drag it through enemy heroes whenever they step up to last-hit.",
    "After lane: fight where your pieces are. Rook enemies into walls and knight whoever the enemy focuses.",
    "Your trick: pieces stay where you leave them. Set bishops where the next fight will be before anyone arrives.",
  ],
  abilities: {
    1: [
      "The move is where the damage is. A bishop sitting still does little, so keep dragging it through enemies.",
      "The diagonal squares switch on after a short delay. Move the bishop so enemies dodge onto those lines.",
      "Once your bishops are placed, pressing the ability again recalls all of them. Use the move input to reposition.",
      "Its upgrades are strong: the second adds a second bishop, and the last makes each hit strip spirit resist for your rooks and queen.",
    ],
    2: [
      "Moving a knighted ally makes them invulnerable until they land. Hop them out of a stun setup or an ultimate.",
      "The barrier is small. The hop is the real save, so hold it for the enemy's big catch.",
      "Self-cast when you're the one being dived: double barrier, and after the last upgrade a hop clears your debuffs.",
      "The last upgrade also knights two allies at once, which makes it a teamfight tool.",
    ],
    3: [
      "Recast to split the rooks sideways when the target dodges left or right.",
      "Immobilize stops movement but not shooting. Follow up straight away with a bishop move or the queen.",
      "It's your main catch tool on a long cooldown, so don't fire it into a wave of troopers.",
    ],
    4: [
      "Heroes below the threshold are executed. Cast it after your team's damage lands, not to open the fight.",
      "Leap the queen onto whoever runs. Each move repeats the damage and the stun.",
      "Spirit amp items such as Mystic Vulnerability push heroes under the execute line sooner.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, with a bishop parked on the enemy side of the wave.",
      goal: "Win trades with bishop poke and keep your lane partner healthy with knight barriers.",
      do: [
        "Save Rook Battery for an all-in. An immobilized laner next to a wall is a kill with your partner.",
        "Knight your partner as they start a trade: the barrier and stamina help them win it.",
        "When the wave moves, recall and re-place the bishop so it stays where the enemy has to walk.",
      ],
      spike: "Improved Spirit and your first imbue around 6 minutes: bishop moves start to really hurt.",
    },
    mid: {
      where: "Around the next objective: the Urn path, Mid-Boss or a Guardian.",
      goal: "Fight inside your zone, on your terms, not in open ground the enemy chose.",
      do: [
        "Rook enemies who walk into your bishop zone, then drag the bishop over the immobilized hero.",
        "Stay out of sight. If you die, all your pieces disappear with you.",
        "After a fight, recall your bishops and set them up at the next objective.",
      ],
      spike: "Develop Queen with its second upgrade, so its execute reaches a lot more health.",
    },
    late: {
      where: "Behind your frontline, close enough to move pieces into the fight but outside the enemy's dive path.",
      goal: "Split the enemy team with your zones, save your carry with knight hops, and finish the fight with the queen.",
      do: [
        "Use bishop zones to cut the fight in half: enemies walking around the squares aren't reaching your carry.",
        "Knight two allies when the fight starts, then keep the hop ready.",
        "Queen the enemy back line once they're low and grouped, and leap after the ones who flee.",
      ],
      spike: "Boundless Spirit plus Superior Cooldown: every piece hits hard and comes back fast.",
    },
  },
  playstyles: [
    {
      id: "drain-control",
      name: "Drain control",
      idea: "Bishops deal damage for the whole fight, so lifesteal and anti-heal turn that steady damage into healing for you and less healing for them.",
      why: [
        "Bishop damage ticks constantly, so Spirit Lifesteal heals you every second you're near a fight.",
        "Healbane and Mystic Vulnerability ride on every bishop tick, keeping anti-heal and resist loss on the whole enemy team.",
        "Enchanter's Emblem and cooldown items mean more rooks and knights per fight, and lifesteal keeps you above Emblem's 65% health line.",
      ],
      howToPlay: [
        "Fight inside your own bishop zone, where your healing comes from.",
        "Save rooks for enemies trying to leave the zone.",
        "Welcome long fights. The longer it lasts, the more the drain and anti-heal pay off.",
      ],
      skillOrder: ["Develop Queen", "Setup Bishop", "Kingside Knight", "Rook Battery"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Bishop damage scales with spirit power. Nine in ten Solomons buy it first." },
          { item: "Mystic Expansion", why: "Imbue it on Setup Bishop for a wider slow and damage area." },
          { item: "Compress Cooldown", why: "Imbue it on Rook Battery, your longest regular cooldown, for more catches." },
        ],
        mid: [
          { item: "Enchanter's Emblem", why: "Spirit power and cooldowns above 65% health. Lifesteal keeps you there." },
          { item: "Spirit Lifesteal", why: "Every bishop tick heals you. The signature item of this build." },
          { item: "Healbane", why: "Bishops spread anti-heal over everyone in the zone, and a kill heals you." },
          { item: "Superior Cooldown", why: "More rooks, more knights, more bishop placements." },
        ],
        late: [
          { item: "Mystic Vulnerability", why: "Constant bishop damage keeps the whole enemy team's spirit resist down." },
          { item: "Boundless Spirit", why: "Raw spirit power for every piece, plus health." },
          { item: "Greater Expansion", why: "Bigger zones, longer rook and queen reach." },
        ],
      },
      situational: [
        { item: "Witchmail", why: "Against spirit-heavy teams: spirit resist, and their big hits shorten your cooldowns." },
        { item: "Tankbuster", why: "Against tanks: big rook and queen hits add damage based on their health." },
      ],
      weakAgainst: [
        "Burst that kills you before the drain adds up.",
        "Teams that won't fight in your zone and poke you from range.",
      ],
      coreItems: ["Spirit Lifesteal", "Enchanter's Emblem", "Healbane", "Compress Cooldown", "Superior Cooldown"],
    },
    {
      id: "knight-support",
      name: "Knight support",
      idea: "Build around Kingside Knight: shield allies twice with knights and Guardian Ward, and use stamina and Warp Stone to stay alive and in range.",
      why: [
        "Guardian Ward stacks a second barrier on a knighted ally, so focus fire has to break through two.",
        "Stamina Mastery adds an air jump or dash, and Solomon's low gravity carries them further.",
        "Warp Stone and Greater Expansion let you cast knights and rooks from safer spots and get out when divers come.",
      ],
      howToPlay: [
        "Pick the ally you're protecting before each fight and stay within knight range of them.",
        "Layer your saves: knight first, Guardian Ward when the barrier breaks, the hop when the big ult comes.",
        "Your damage is lower. Let bishops and rooks chip, and spend your attention on your allies.",
      ],
      skillOrder: ["Develop Queen", "Setup Bishop", "Kingside Knight", "Rook Battery"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Still the first buy: more bishop damage." },
          { item: "Opening Rounds", why: "Extra gun damage against healthy heroes for lane trades, plus a little spirit power." },
          { item: "Mystic Expansion", why: "Imbue it on Setup Bishop for a wider zone." },
        ],
        mid: [
          { item: "Guardian Ward", why: "A second barrier for the ally you knight, on half cooldown when cast on others." },
          { item: "Warp Stone", why: "A short teleport with bullet resist: your escape when you're caught." },
          { item: "Stamina Mastery", why: "An extra air jump or dash to float out of reach." },
          { item: "Superior Cooldown", why: "Knights and rooks come back much sooner." },
        ],
        late: [
          { item: "Greater Expansion", why: "Longer cast range and bigger zones, so you can help from further back." },
          { item: "Tankbuster", why: "Some real damage back once your utility is done." },
          { item: "Boundless Spirit", why: "Spirit power and health to round out the build." },
        ],
      },
      situational: [
        { item: "Divine Barrier", why: "When the enemy keeps catching your carry with slows or silences: cleanse plus a big barrier." },
        { item: "Dispel Magic", why: "When Slowing Hex or silences shut off your hops: cleanse yourself and get back to work." },
      ],
      weakAgainst: [
        "Slowing Hex and silences, which stop knight hops.",
        "Teams that ignore your allies and dive you first.",
      ],
      coreItems: ["Guardian Ward", "Stamina Mastery", "Opening Rounds", "Warp Stone", "Greater Expansion"],
    },
    {
      id: "spirit-burst",
      name: "Spirit burst control",
      idea: "Go all in on spirit: amp and slow items make every bishop move, rook and queen hit harder and stop enemies shooting back.",
      why: [
        "Suppressor and Mystic Slow trigger on any spirit damage, so bishop ticks keep enemies slowed and firing slower.",
        "Mystic Vulnerability strips spirit resist before your rooks and queen land, which pushes more heroes under the execute line.",
        "Arcane Surge boosts the next ability after a dash-jump: a bigger queen or a longer-reaching rook.",
      ],
      howToPlay: [
        "The queen is your kill button. Soften enemies with bishops and rooks, then drop it on two or more.",
        "Dash-jump before your big casts to trigger Arcane Surge.",
        "This build has almost no defence. Keep your distance and let your slows keep divers off you.",
      ],
      skillOrder: ["Develop Queen", "Setup Bishop", "Kingside Knight", "Rook Battery"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Bonus damage on your first big bishop or rook hit in a trade." },
          { item: "Improved Spirit", why: "Nearly every Solomon in this group has it by 6 minutes." },
          { item: "Suppressor", why: "Bishop poke now also cuts the enemy's fire rate, so gun laners lose trades." },
        ],
        mid: [
          { item: "Tankbuster", why: "Big rook and queen hits add damage based on the target's health, ignoring spirit resist." },
          { item: "Greater Expansion", why: "Four in five of this group buy it: bigger zones and longer reach." },
          { item: "Arcane Surge", why: "More range, duration and power on the cast after a dash-jump." },
          { item: "Mystic Vulnerability", why: "Lowers spirit resist with every tick, so every piece hits harder." },
        ],
        late: [
          { item: "Superior Cooldown", why: "More rooks and bishop placements per fight." },
          { item: "Boundless Spirit", why: "The big spirit power item. Most of this group finishes with it." },
          { item: "Spirit Burn", why: "Very late: a burst of pieces passes its threshold for an explosion and a heal-cutting burn." },
        ],
      },
      situational: [
        { item: "Mystic Slow", why: "Against mobile heroes who walk straight out of your zone." },
        { item: "Ethereal Shift", why: "When divers make you their first target: a few seconds of invulnerability." },
      ],
      weakAgainst: [
        "Divers and burst: this build buys almost no health or resist.",
        "High spirit resist and Spellbreaker on the enemy frontline.",
      ],
      coreItems: ["Arcane Surge", "Suppressor", "Mystic Slow", "Tankbuster", "Mystic Vulnerability"],
    },
  ],
  mistakes: [
    {
      mistake: "Opening a fight with Develop Queen.",
      why: "Full-health heroes are far above the execute line, and the cooldown is about 4 minutes.",
      instead: "Wait for your team's damage, then queen the low heroes.",
    },
    {
      mistake: "Leaving a bishop sitting still.",
      why: "Most of its damage and slow comes from moving it through enemies.",
      instead: "Move it every time the move is ready and an enemy is in reach.",
    },
    {
      mistake: "Pressing the bishop key again to reposition.",
      why: "Outside the second upgrade's short recast window, re-activating recalls all your bishops and ends the ability.",
      instead: "Use the move input to drag bishops. Recall only when you want them gone.",
    },
    {
      mistake: "Knighting an ally after the burst lands.",
      why: "The barrier is gone in a moment and the hop comes too late.",
      instead: "Knight as the fight starts, then hop them out when the big ability comes.",
    },
    {
      mistake: "Hopping a knighted ally toward the enemy.",
      why: "They're invulnerable only until they land, then they're in the middle of the enemy team.",
      instead: "Hop them back, behind cover or toward your team.",
    },
    {
      mistake: "Firing Rook Battery across open ground.",
      why: "With no wall to bounce off, the rooks pass once and are easy to dodge.",
      instead: "Aim along walls and corridors, so the bounce catches enemies from behind.",
    },
    {
      mistake: "Standing in front with your pieces.",
      why: "Your pieces vanish when you die, and your only self-move is the short king hop.",
      instead: "Place pieces forward, but keep your own body behind your team.",
    },
    {
      mistake: "Holding the knight against Slowing Hex.",
      why: "Slowing Hex stops the knight's hop, so a save you planned may never happen.",
      instead: "Against Slowing Hex, use the knight early for the barrier, and buy Dispel Magic if it keeps happening.",
    },
    {
      mistake: "Recalling the queen before using its moves.",
      why: "Each leap repeats the damage and the stun, and the execute.",
      instead: "Use every move on low heroes trying to escape, then let it end.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Rat King",
        why: "His banner makes his team immune to slows and cuts the damage they take, which blanks your zones. Back off while it's up, and fight when it's gone.",
      },
      {
        hero: "Lash",
        why: "He drops on your back line from above and you have no real escape. Keep the king self-cast for his landing, and rook him as he touches down.",
      },
      {
        hero: "Seven",
        why: "Static Charge stuns you and Storm Cloud outlasts your knight barrier. Fight from behind walls during Storm Cloud, and knight allies before it starts, not during it.",
      },
    ],
    easy: [
      {
        hero: "Shiv",
        why: "He has to dash through your zone to reach anyone. Rook him as he lands, and hop allies out of Killing Blow with the knight.",
      },
      {
        hero: "Infernus",
        why: "He needs to walk up close, through your bishops. Rook him on the way in, and hop allies out when Concussive Combustion starts.",
      },
    ],
  },
};
