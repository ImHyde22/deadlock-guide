import type { HeroGuide } from "../types";

export const viscous: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Control fights from mid range with slows and knockups, roll in with Goo Ball to stun, and save the teammate who gets focused.",
  tldr: [
    "Lane: trade from far away with Puddle Punch and Splatter, both of which slow, then step back before they can answer.",
    "After lane: roll Goo Ball into fights from a wall or flank, and keep The Cube ready for your best teammate.",
    "Your trick: The Cube is a save, not a heal. Cast it the moment an ally gets stunned or hit by an ultimate, and that damage does nothing.",
  ],
  abilities: {
    1: [
      "Punch first, Splatter second. The knockup decides where they land, so throw the goo there.",
      "Throw it at chokes and doorways an enemy has to walk through, not at a hero running in the open.",
      "Max it first: the second upgrade takes 14s off the cooldown, so you throw it about twice as often.",
      "The last upgrade adds a bounce, so you can hit heroes standing behind cover.",
    ],
    2: [
      "Range is 20m. In fights, stand close enough to your carry that you can always reach them.",
      "A cubed ally can't act. Don't cube someone who is about to finish a kill or escape on their own.",
      "Cube yourself to dodge an enemy ultimate. Press jump to pop out early once the danger has passed.",
      "The first upgrade gives speed and stamina after the cube ends, so the ally (or you) can run right away. The last one cleanses non-ult debuffs.",
    ],
    3: [
      "It reaches 40m. Hit heroes standing behind their troopers, where most laners feel safe.",
      "Two charges after the first upgrade: one to launch them, one to keep them in the air or finish them.",
      "Enemies can parry it. Punch when they're shooting, reloading or already stunned, not when they're watching you.",
      "It counts as melee damage, so it knocks the Soul Urn out of the carrier's hands from far away.",
    ],
    4: [
      "Bounce off walls to change direction. The stun lands on impact, so steer into the biggest group.",
      "Double jump to climb onto high ground and reach heroes who think they're safe up there.",
      "The huge resists make it a great escape too. Roll away at half health, not at 10%.",
      "Max it second: the first upgrade takes 25s off its long cooldown and the last adds 7s of rolling.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, at the edge of Puddle Punch range.",
      goal: "Win trades from range and keep your lane partner alive.",
      do: [
        "Punch the enemy when they step up to last-hit, then follow with Splatter and gun damage.",
        "Stay within 20m of your partner when the enemy looks for an all-in, so The Cube can reach them.",
        "Throw Splatter into the enemy wave when it also hits a hero: you clear and poke with one cast.",
      ],
      spike: "Goo Ball unlocked plus Splatter's cooldown upgrade.",
    },
    mid: {
      where: "On the side of your team's fight, near walls you can bounce Goo Ball off.",
      goal: "Start fights with a Goo Ball stun and turn each pick into a Guardian or Walker.",
      do: [
        "Gank side lanes by rolling in from behind the enemy, then Punch and Splatter while they're stunned.",
        "Punch the Soul Urn carrier from range, then let a teammate pick it up.",
        "After the ball ends, step back and play the mid-range Punch and Splatter game until it's ready again.",
      ],
      spike: "Warp Stone or Tankbuster, depending on the build.",
    },
    late: {
      where: "Second line: behind your tank, close enough to Cube your carry.",
      goal: "Land one big Goo Ball on several enemies and keep your carry alive through their engage.",
      do: [
        "Wait for the enemy's big engage, Cube the target, then answer with your own Goo Ball.",
        "Roll in only when your team is close enough to follow the stun.",
        "Use your puddles to cover your team's retreat: a slowed chaser is a dead chaser.",
      ],
      spike: "Superior Cooldown or Boundless Spirit: more Goo Balls or harder punches.",
    },
  },
  playstyles: [
    {
      id: "cooldown-roller",
      name: "Cooldown Goo Ball engager",
      idea: "Cut every cooldown so Goo Ball, The Cube and your punches come back faster than the enemy can handle.",
      why: [
        "Goo Ball has a very long cooldown. Compress Cooldown and Superior Cooldown let you start far more fights with it.",
        "Arcane Surge boosts the next ability after a dash-jump: a longer, stronger Goo Ball or a longer-range Cube.",
        "Warp Stone is a second way in or out, so you can reach a target or escape when the ball is down.",
      ],
      howToPlay: [
        "You're the engager. Look for two or more enemies near a wall and roll in.",
        "Dash-jump before every big cast to use the Arcane Surge bonus.",
        "Use abilities early and often. A held cooldown is wasted in this build.",
      ],
      skillOrder: ["Splatter", "Goo Ball", "Puddle Punch", "The Cube"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Splatter and Puddle Punch both hit hard enough to trigger its bonus damage." },
          { item: "High-Velocity Rounds", why: "Faster bullets make your mid-range poke and orb shots land." },
          { item: "Express Shot", why: "A strong double shot to finish a hero your Punch and Splatter left low." },
        ],
        mid: [
          { item: "Arcane Surge", why: "Dash-jump into Goo Ball for extra duration, range and spirit power." },
          { item: "Warp Stone", why: "Seven in ten players of this build buy it: a second engage and a way out." },
          { item: "Tankbuster", why: "Bonus damage that ignores spirit resist on your bigger ability hits." },
          { item: "Compress Cooldown", why: "Imbue it on Goo Ball so your engage comes back much sooner." },
        ],
        late: [
          { item: "Superior Cooldown", why: "The core of the build: every ability back faster." },
          { item: "Greater Expansion", why: "Bigger puddles and a bigger Punch area, so one cast catches a group." },
          { item: "Transcendent Cooldown", why: "The late upgrade once you have souls to spare: items come back faster too." },
        ],
      },
      situational: [
        { item: "Spirit Shielding", why: "Against spirit burst heroes: a barrier when a combo lands on you as you roll in." },
        { item: "Spirit Snatch", why: "Late, if you want more damage from your Punches and melee." },
      ],
      weakAgainst: [
        "Heroes who can stop or punish your Goo Ball, such as stuns ready for when it ends.",
        "Long fights after your cooldowns are spent, since this build has little raw damage.",
      ],
      coreItems: ["Arcane Surge", "Spirit Shielding", "Compress Cooldown", "Warp Stone", "Superior Cooldown"],
    },
    {
      id: "spirit-puncher",
      name: "Spirit burst puncher",
      idea: "Stack spirit power and melee on-hit items so every Puddle Punch and Splatter takes a big chunk of health.",
      why: [
        "Puddle Punch deals melee damage, so Spirit Strike and Spirit Snatch add their damage to it, from up to 40m away.",
        "Spirit Snatch steals spirit power and spirit resist with each hit, so you get stronger as the fight goes on.",
        "Mystic Expansion and Greater Expansion make the punch and puddles bigger, so they hit several heroes at once.",
      ],
      howToPlay: [
        "Play the long-range bully. Punch, Splatter, shoot, then step back while cooldowns return.",
        "Goo Ball is your way in when an enemy is already low from your punches.",
        "Pick fights near walls and corners, where enemies can't walk out of the puddles easily.",
      ],
      skillOrder: ["Splatter", "Goo Ball", "Puddle Punch", "The Cube"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Almost every player of this build buys it first. Your abilities trigger it every time." },
          { item: "Mystic Shot", why: "Bonus spirit damage on your next bullet, and it scales with your spirit power." },
          { item: "Express Shot", why: "A big double shot to add to your Punch and Splatter combo." },
        ],
        mid: [
          { item: "Spirit Strike", why: "Extra spirit damage on melee hits, and it lowers the target's spirit resist for the rest of your combo." },
          { item: "Mystic Expansion", why: "Imbue it on Puddle Punch or Splatter for a bigger area and range." },
          { item: "Improved Spirit", why: "Raw spirit power for every punch and puddle." },
          { item: "Spirit Snatch", why: "Steals spirit power and resist on each melee hit. The signature item of this build." },
        ],
        late: [
          { item: "Tankbuster", why: "Ignores spirit resist, so tanks with resist items still feel your punches." },
          { item: "Greater Expansion", why: "Every ability gets more range and a bigger area." },
          { item: "Boundless Spirit", why: "A large spirit power boost plus health once the build is done." },
        ],
      },
      situational: [
        { item: "Superior Cooldown", why: "Late, when you want more Goo Balls and punches per fight." },
        { item: "Warp Stone", why: "When enemies keep escaping your Punch range." },
        { item: "Spirit Resilience", why: "Against heavy spirit damage: you stand closer than a pure caster." },
      ],
      weakAgainst: [
        "Spirit resist stacking, which shrinks your whole damage plan.",
        "Heroes who parry well or deflect abilities.",
      ],
      coreItems: ["Improved Spirit", "Mystic Shot", "Express Shot", "Spirit Snatch", "Greater Expansion"],
    },
    {
      id: "gun",
      name: "Gun carry",
      idea: "Use Splatter and Puddle Punch to slow and launch enemies, and kill them with gun damage.",
      why: [
        "Slowed and knocked-up heroes are easy to hit, so your abilities set up long, clean bursts of gunfire.",
        "Quicksilver Reload on Splatter refills your magazine and adds fire rate every time you throw it.",
        "Goo Ball's resists let you survive at the front, so you're rarely forced out of range of your targets.",
      ],
      howToPlay: [
        "Shoot first, use abilities to keep enemies in your line of fire. Your gun is the kill tool.",
        "Stay at mid range: Sharpshooter rewards shots from beyond 15m.",
        "Save The Cube for yourself more often than in other builds: you're the carry now.",
      ],
      skillOrder: ["Splatter", "Goo Ball", "Puddle Punch", "The Cube"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Nearly every gun Viscous buys it. Faster bullets for a mid-range gun." },
          { item: "Battle Vest", why: "More weapon damage and fire rate while healthy, which Puddle Punch lifesteal helps with." },
          { item: "Restorative Shot", why: "Heals you every few seconds in lane, so you can keep trading." },
        ],
        mid: [
          { item: "Titanic Magazine", why: "Twice the ammo and more weapon damage, so you reload less mid-fight." },
          { item: "Quicksilver Reload", why: "Imbue it on Splatter: each throw reloads you and adds fire rate." },
          { item: "Swift Striker", why: "A big fire rate boost for your main damage source." },
        ],
        late: [
          { item: "Mercurial Magnum", why: "The upgrade of Quicksilver Reload: more fire rate, ammo and spirit damage on every Splatter." },
          { item: "Sharpshooter", why: "Big bonus weapon damage from beyond 15m, the range you fight at anyway." },
        ],
      },
      situational: [
        { item: "Warp Stone", why: "When divers reach you: teleport away with bullet resist." },
        { item: "Opening Rounds", why: "In lane, against heroes you poke from full health." },
      ],
      weakAgainst: [
        "Bullet resist items like Metal Skin and Plated Armor.",
        "Divers who reach you when Goo Ball is on cooldown.",
      ],
      coreItems: ["Mercurial Magnum", "Sharpshooter", "Swift Striker", "Titanic Magazine", "Quicksilver Reload"],
    },
  ],
  mistakes: [
    {
      mistake: "Cubing an ally who was about to escape or get a kill.",
      why: "A cubed hero can't take any new actions. You just stopped their dash or their last shot.",
      instead: "Cube only when they're stunned, low, or about to eat a big ultimate.",
    },
    {
      mistake: "Keeping The Cube only for yourself.",
      why: "Saving your carry usually wins more fights than saving yourself.",
      instead: "Watch your carry's health bar in every fight and keep 20m range to them.",
    },
    {
      mistake: "Rolling Goo Ball into the enemy team with your team far behind.",
      why: "The ball ends, you pop out in the middle of five enemies, and your escape is used.",
      instead: "Roll in when your team can follow, and roll back out before the duration ends.",
    },
    {
      mistake: "Using Goo Ball while carrying the Soul Urn.",
      why: "Goo Ball makes you drop the Urn.",
      instead: "Walk the Urn and keep Goo Ball for when you're attacked.",
    },
    {
      mistake: "Throwing Splatter before Puddle Punch.",
      why: "They simply walk out of the puddle before the slow matters.",
      instead: "Punch first, then throw Splatter where they're about to land.",
    },
    {
      mistake: "Punching an enemy who is waiting to parry.",
      why: "Puddle Punch can be parried, and a parry wastes the charge and opens you up.",
      instead: "Punch while they're shooting, reloading, or already stunned.",
    },
    {
      mistake: "Staying in your own Cube for the full duration while enemies wait outside.",
      why: "They just hold their damage until it ends.",
      instead: "Jump out early when they look away or your team arrives, and use the speed boost to run.",
    },
    {
      mistake: "Buying half gun items and half spirit items.",
      why: "Viscous damage comes from either his abilities or his gun. A split build is weak at both.",
      instead: "Pick one playstyle by 10 minutes and stick to it.",
    },
    {
      mistake: "Saving Goo Ball for engages only.",
      why: "Its resists and bouncing make it one of your best escapes.",
      instead: "If you're caught and below half health, roll away. A living Viscous engages next fight.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Apollo",
        why: "Riposte deflects ability and melee damage, so a Punch into it gets you punished. His ultimate also stops healing. Wait for Riposte to be used before you Punch.",
      },
      {
        hero: "Seven",
        why: "He outranges your poke and Static Charge stuns you as your Goo Ball ends. Break line of sight during Storm Cloud, or Cube the ally inside it.",
      },
      {
        hero: "Haze",
        why: "Bullet Dance shreds everyone close to her, and Smoke Bomb hides her from your long-range punches. Cube the ally she dances on, then Punch and Splatter her when it ends.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "Fragile and slow to reposition. Goo Ball reaches him even on high ground, and Puddle Punch hits him while he charges shots.",
      },
      {
        hero: "Yamato",
        why: "She has to come close, right into your puddles and punches. Cube the ally she dives, and don't fight her during Shadow Transformation.",
      },
    ],
  },
};
