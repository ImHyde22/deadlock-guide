import type { HeroGuide } from "../types";

export const wraith: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Melt heroes with a fast-firing gun, turn every hit into homing cards, and lift the enemy's key hero out of the fight.",
  tldr: [
    "Lane: last-hit with your gun, stock cards, and throw them whenever the enemy steps up to trade.",
    "After lane: flank with Project Mind and pick off heroes who are alone or out of position.",
    "Your trick: Telekinesis interrupts and silences. Save it for the enemy's big channel or their carry, not a random kill.",
  ],
  abilities: {
    1: [
      "Cards build from damage you deal. Heavy melee builds them fastest, then bullets on heroes. Troopers give much less.",
      "Throw them as soon as you're full. A full hand stops building, so you waste every bullet after that.",
      "Cards home in on an enemy, so you can throw them while strafing or around a corner and still hit.",
      "Most high-rank Wraiths spend their second point here for the extra charges, then leave it until Full Auto is maxed.",
    ],
    2: [
      "There's a 1 second delay before you vanish. Use it before you're in trouble, not when you're already stunned or half dead.",
      "Teleport behind a fight or to a side angle, then shoot. A flank angle is worth more than the extra damage.",
      "The barrier upgrade makes it a safer engage. The last upgrade cuts the cooldown a lot, so late game you can use it every fight.",
    ],
    3: [
      "Use it when you can shoot one hero for the whole duration. Popping it and then hiding wastes the cooldown.",
      "Every bullet also deals spirit damage, so it boosts on-hit items like Tesla Bullets and procs spirit items too.",
      "The last upgrade gives unlimited ammo. Once you have it, never reload during Full Auto, just keep shooting.",
    ],
    4: [
      "It interrupts and silences. Lift a hero in the middle of their ultimate channel, or before they can use their escape.",
      "You throw them toward where you aim. Drop them into your team, never back toward theirs.",
      "Range is short, about 10m before the last upgrade. Get close with Project Mind first, then lift.",
      "Counterspell parries it and Unstoppable ignores it. Wait until they've used those before you cast.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers at mid range, next to a pillar or corner you can step behind.",
      goal: "Win the soul race with your fast gun and stack cards for trades.",
      do: [
        "Secure your own orbs and deny theirs. Wraith's gun hits fast, so last-hitting is easy.",
        "Light melee troopers between shots to build cards faster, then throw the full hand at a hero.",
        "Step behind cover while reloading. Wraith is fragile, and a stun in the open usually means a kill.",
      ],
      spike: "Quicksilver Reload and the extra Card Trick charges: your trades now reload your gun and hit twice as often.",
    },
    mid: {
      where: "Rotating between the lanes next to your team's next objective.",
      goal: "Catch heroes off guard and turn kills into Guardians and Walkers.",
      do: [
        "Teleport to a flank before a fight starts, then open fire from an angle the enemy doesn't watch.",
        "Hunt the enemy support or caster. They can't win a straight shooting duel against Full Auto.",
        "Push a side lane between fights. Your fire rate clears waves and Guardians quickly.",
      ],
      spike: "Tesla Bullets with Full Auto: the shocks jump between heroes and troopers in every fight.",
    },
    late: {
      where: "Behind your frontline, at an angle where you can shoot their backline.",
      goal: "Deal steady damage all fight, and lift whoever decides the fight.",
      do: [
        "Let your tank start the fight. Walk in after the enemy uses their big stuns.",
        "Hold Telekinesis for their carry or their ultimate. A silenced carry for two seconds is a won fight.",
        "Keep Project Mind for your escape once the fight turns. Don't use it to start.",
      ],
      spike: "Full Auto's unlimited ammo plus your first tier-4 item, such as Mercurial Magnum or Capacitor.",
    },
  },
  playstyles: [
    {
      id: "hybrid-magnum",
      name: "Spirit-gun hybrid",
      idea: "Mix fire rate and spirit power so every bullet, card and Full Auto hit scales, then sustain with spirit lifesteal.",
      why: [
        "Full Auto adds spirit damage to every bullet, so spirit power raises your gun damage too.",
        "Quicksilver Reload grows into Mercurial Magnum, which reloads you and adds spirit damage to a full magazine.",
        "Spiritual Overflow charges up while you shoot heroes, giving fire rate, spirit power and lifesteal in long fights.",
      ],
      howToPlay: [
        "Fight in long trades. This build gets stronger the longer you keep shooting one hero.",
        "Use your imbued ability right before you commit, so you start the fight with a full, empowered magazine.",
        "Surge of Power's move speed lets you strafe at full speed while shooting. Keep moving in every duel.",
      ],
      skillOrder: ["Full Auto", "Card Trick", "Project Mind", "Telekinesis"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Faster wave and camp clears. Almost every Wraith starts with it." },
          { item: "Quicksilver Reload", why: "A free reload and bonus damage every time you start a trade." },
          { item: "Rapid Rounds", why: "More fire rate means more bullets, which means more cards." },
        ],
        mid: [
          { item: "Tesla Bullets", why: "Shocks jump to nearby enemies, and Full Auto fires them far more often." },
          { item: "Surge of Power", why: "The build's key mid item: spirit power on an ability and speed while shooting." },
          { item: "Dispel Magic", why: "Cleanses the slow or silence that usually catches a fragile Wraith." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "Upgrades Quicksilver: every reload-trick magazine deals bonus spirit damage." },
          { item: "Spiritual Overflow", why: "Built from Spirit Lifesteal. Long fights give you fire rate, spirit power and healing." },
          { item: "Ricochet", why: "Every bullet hits two more enemies and carries its procs with it." },
        ],
      },
      situational: [
        { item: "Spirit Shredder", why: "Against tanky teams: lowers spirit resist so cards and Full Auto bite harder." },
        { item: "Toxic Bullets", why: "Against healers and lifesteal heroes: your fire rate builds the bleed fast." },
        { item: "Cheat Death", why: "When divers keep bursting you before you can shoot back." },
      ],
      weakAgainst: [
        "Spirit resist stacks: half your damage is spirit.",
        "Short burst fights that end before Spiritual Overflow charges up.",
      ],
      coreItems: ["Spiritual Overflow", "Mercurial Magnum", "Surge of Power", "Spirit Lifesteal", "Ricochet"],
    },
    {
      id: "shock-shred",
      name: "Shock and shred",
      idea: "Start aggressive with Battle Vest, then let Tesla shocks and spirit damage strip bullet resist for your gun.",
      why: [
        "Cards and Full Auto both deal spirit damage, so Bullet Resist Shredder stays active through every fight.",
        "Battle Vest gives extra gun damage early while you're healthy, which pays off in lane trades.",
        "Capacitor upgrades Tesla Bullets and adds an active that slows and stops escapes.",
      ],
      howToPlay: [
        "Take trades early while Battle Vest is active above 65% health. Back off before you drop below it.",
        "Open with a card hand: the spirit hit turns on Bullet Resist Shredder, then shoot.",
        "Fire Capacitor at a hero who tries to dash away, then finish them with Full Auto.",
      ],
      skillOrder: ["Full Auto", "Card Trick", "Project Mind", "Telekinesis"],
      items: {
        laning: [
          { item: "Battle Vest", why: "Gun damage and fire rate while healthy, plus bullet resist for trades." },
          { item: "Quicksilver Reload", why: "A reload and bonus damage at the start of every trade." },
          { item: "Extra Spirit", why: "Cheap spirit power for cards and Full Auto, and it builds into Improved Spirit." },
        ],
        mid: [
          { item: "Tesla Bullets", why: "The base of Capacitor. Full Auto fires shocks constantly." },
          { item: "Swift Striker", why: "Raw fire rate: more bullets, more shocks, more cards." },
          { item: "Bullet Resist Shredder", why: "Your constant spirit damage keeps every enemy's bullet resist low." },
          { item: "Dispel Magic", why: "Cleanses the slows and silences that stop your trades." },
        ],
        late: [
          { item: "Capacitor", why: "Bigger Tesla shocks and an active that slows and blocks movement items." },
          { item: "Boundless Spirit", why: "A large spirit power boost for cards, Full Auto and the Telekinesis slam." },
          { item: "Toxic Bullets", why: "Bleed and anti-heal that your fire rate applies in a second." },
        ],
      },
      situational: [
        { item: "Spirit Lifesteal", why: "If you keep running out of health in long fights, all that spirit damage heals you." },
        { item: "Spirit Shredder", why: "Against high spirit resist: makes the spirit half of your damage land." },
      ],
      weakAgainst: [
        "Early burst that drops you below 65% health and turns off Battle Vest.",
        "Metal Skin and Plated Armor, which blunt both bullets and on-hit shocks.",
      ],
      coreItems: ["Battle Vest", "Capacitor", "Bullet Resist Shredder", "Improved Spirit", "Swift Striker"],
    },
    {
      id: "durable-teamfight",
      name: "Durable teamfight shredder",
      idea: "Hit several heroes at once with Split Shot, cut their spirit resist, and buy enough durability to survive the whole fight.",
      why: [
        "Spirit Shredder and Mystic Vulnerability both lower spirit resist, so cards, Full Auto and Tesla shocks all hit harder.",
        "Split Shot hits many heroes at once, which stacks those debuffs on a whole team.",
        "Grit, Spirit Shielding and Fleetfoot cover Wraith's weak body, so you can stay in big fights.",
      ],
      howToPlay: [
        "Play for teamfights, not lone picks. Use Split Shot when two or more enemies stand together.",
        "Stand a bit closer than a normal Wraith. Your shields let you trade with casters.",
        "Use Fleetfoot to keep moving at full speed while shooting, so slows and skillshots miss.",
      ],
      skillOrder: ["Full Auto", "Card Trick", "Project Mind", "Telekinesis"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Fast clears so you can farm safely." },
          { item: "Quicksilver Reload", why: "Starts every trade with a full, empowered magazine." },
          { item: "Grit", why: "A cheap barrier against lane bullies. It builds into Spirit Shielding." },
        ],
        mid: [
          { item: "Split Shot", why: "Hits several heroes per shot and spreads your debuffs over their team." },
          { item: "Spirit Shredder", why: "Lowers spirit resist on everyone you shoot, and you shoot a lot." },
          { item: "Spirit Shielding", why: "A barrier when casters burst you, plus spirit resist." },
          { item: "Mystic Vulnerability", why: "Your spirit damage cuts their spirit resist even more." },
        ],
        late: [
          { item: "Boundless Spirit", why: "Your damage is now half spirit, so raw spirit power pays off." },
          { item: "Ricochet", why: "Bullets bounce to nearby enemies and carry every debuff with them." },
          { item: "Toxic Bullets", why: "Anti-heal on everyone you hit, which Split Shot and Ricochet spread." },
        ],
      },
      situational: [
        { item: "Fleetfoot", why: "Against slows and skillshots: full speed while shooting, plus slow resist." },
        { item: "Cheat Death", why: "Late, when you are the target in every fight." },
        { item: "Counterspell", why: "Against a big single spell, such as a stun or Soul Exchange." },
      ],
      weakAgainst: [
        "Heavy bullet armor on the enemy frontline.",
        "Picks before the fight: this build is strongest when the enemy is grouped.",
      ],
      coreItems: ["Mystic Vulnerability", "Spirit Shielding", "Split Shot", "Spirit Shredder", "Fleetfoot"],
    },
  ],
  mistakes: [
    {
      mistake: "Sitting on a full hand of cards.",
      why: "Your hand stops building once it's full, so every bullet after that makes no new cards.",
      instead: "Throw cards as soon as you're full, even at a hero at long range.",
    },
    {
      mistake: "Using Project Mind to escape once you're already being hit.",
      why: "The teleport has a 1 second delay, and a stun during it ends the escape.",
      instead: "Teleport out early, while you still have health, or stay near cover.",
    },
    {
      mistake: "Teleporting in to start a fight.",
      why: "Project Mind is your only escape, and Wraith dies fast once she's caught.",
      instead: "Use it to flank before the fight, or keep it for leaving.",
    },
    {
      mistake: "Throwing an enemy toward their own team with Telekinesis.",
      why: "The lift sets up a kill only if your team can reach them when they land.",
      instead: "Aim the slam into your team or into a dead end.",
    },
    {
      mistake: "Telekinesis on the tank.",
      why: "The tank survives the lift easily, and you've spent a long cooldown.",
      instead: "Lift their carry, or a hero channeling their ultimate.",
    },
    {
      mistake: "Popping Full Auto with no one to shoot.",
      why: "It lasts only a few seconds and takes a long time to come back.",
      instead: "Wait until you have a hero in your sights for the whole duration.",
    },
    {
      mistake: "Never meleeing in lane.",
      why: "Melee builds cards much faster than bullets do.",
      instead: "Light melee troopers when it's safe to fill your hand before a trade.",
    },
    {
      mistake: "Shooting into Metal Skin or Plated Armor.",
      why: "Your bullets, shocks and Full Auto bonus are wasted while they're immune or armored.",
      instead: "Throw cards or switch target until Metal Skin ends.",
    },
    {
      mistake: "Standing still in the open to shoot.",
      why: "Wraith is fragile and her regen was cut in the last patch. One stun kills her.",
      instead: "Strafe while shooting, and fight from corners you can step behind.",
    },
    {
      mistake: "Going all gun or all spirit.",
      why: "Cards and Full Auto scale with spirit power, while Tesla and fire rate need your gun. Half a build leaves damage unused.",
      instead: "Pick one of the hybrid builds above and follow it.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "His spirit damage outtrades your gun, and Static Charge stuns you mid-fight. Save Telekinesis to interrupt Storm Cloud.",
      },
      {
        hero: "Lady Geist",
        why: "Life Drain heals her through your trades, and Soul Exchange steals your full health. Buy spirit resist, and burst her only after she uses it.",
      },
      {
        hero: "Bebop",
        why: "Grapple Arm pulls you into his bomb and uppercut. Stand behind troopers so the hook hits them, and keep Project Mind for after a hook.",
      },
    ],
    easy: [
      {
        hero: "Paradox",
        why: "Fragile, and her Kinetic Carbine needs a slow charge. Shoot her during it, and Telekinesis her right after she swaps in.",
      },
      {
        hero: "Mina",
        why: "Fragile and hard to aim at, but your cards home in on her. Lift her before she can fly away.",
      },
      {
        hero: "Mo & Krill",
        why: "He has to reach you to do damage. Kite him, and if Sand Blast disarms you, keep throwing cards: they're an ability, not your gun.",
      },
    ],
  },
};
