import type { HeroGuide } from "../types";

export const billy: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Close the gap, slam enemies into the ground with your bat, and beat them down with melee before they can walk away.",
  tldr: [
    "Lane: bully with melee. Every melee hit refills your ammo, so trade punches and keep shooting.",
    "After lane: farm fast with Cultist Sacrifice, then dive single targets and chain whole groups in fights.",
    "Your trick: Rising Ram launches you both into the air, then Bashdown slams them back down. Ram, slam, then melee.",
  ],
  abilities: {
    1: [
      "It pulls airborne enemies down. Use it on heroes who jump, glide or fly.",
      "Max it first: the upgrades cut the cooldown and add a second charge, so you slam twice per fight.",
      "With the last upgrade it deals heavy melee damage, so your melee items count on every slam.",
      "Rapid Recharge gives it even more charges. That's why most high-rank Billys buy it late.",
    ],
    2: [
      "The cooldown halves when you hit someone. A landed Ram comes back fast, a missed one doesn't.",
      "The first upgrade boosts your weapon damage after a hit. Shoot right after you land.",
      "It's also your engage from range: Ram is how you reach heroes who stay away from you.",
    ],
    3: [
      "Melee hits refill ammo and mark the target as Wrecked. Weave a melee between every magazine.",
      "Use it right before an all-in: its upgrades add move speed and an extra Bashdown charge on use.",
      "Your whole build adds melee damage, so this ability is why Billy never has to reload mid-fight.",
    ],
    4: [
      "Short range. Walk or Ram into the middle of a group first, then cast it.",
      "Chained enemies can't use movement abilities, and pulling against the chain slows them hard. They're stuck with you.",
      "Keep line of sight. If they break it behind a wall for too long, the chain snaps.",
      "The last upgrade gives Unstoppable for each hero pulled in: chain three, and nobody can stun you while you swing.",
    ],
  },
  phases: {
    laning: {
      where: "Right at the front of your troopers, close to the enemy duo.",
      goal: "Win melee trades, deny their farm, and get ahead on souls.",
      do: [
        "Melee last-hit troopers when you can: melee last hits can't be denied.",
        "Look for Ram plus Bashdown on an enemy who steps up to shoot an orb.",
        "Parry the enemy melee: a successful parry stuns them for a free combo.",
      ],
      spike: "Chain Gang at 3,800 souls: a three-way all-in becomes a kill.",
    },
    mid: {
      where: "Farming Haunts near your lane, then joining the next fight.",
      goal: "Reach your big melee items fast, then dive one target per fight.",
      do: [
        "Use Cultist Sacrifice on a big Haunt or trooper every time it's ready.",
        "Pick a squishy target, Ram them, slam them and stay on them until they die.",
        "Contest the Soul Urn: your melee knocks it out of the carrier's hands.",
      ],
      spike: "Cultist Sacrifice around 9 to 10 minutes, then Spirit Snatch.",
    },
    late: {
      where: "Front of the fight, close to as many enemies as possible.",
      goal: "Chain the enemy team together so your team's area damage hits all of them.",
      do: [
        "Wait for your team to be in range before you chain. Chain Gang pulls enemies to you, not to them.",
        "Chain, then Bashdown the group you just pulled in.",
        "If the enemy carry stays out of chain range, Ram them first and fight there.",
      ],
      spike: "Rapid Recharge: more Bashdown charges for every fight.",
    },
  },
  playstyles: [
    {
      id: "lifesteal-brawler",
      name: "Melee lifesteal brawler",
      idea: "Farm fast early, then heal through every fight with heavy melee lifesteal while your team shoots through enemy armor.",
      why: [
        "Billy lands more melee hits than almost any hero, so Melee Lifesteal and Lifestrike heal him all fight.",
        "Bashdown's shockwave deals spirit damage, so Bullet Resist Shredder fires on every slam and the whole team's guns hit harder.",
        "Cultist Sacrifice gets you souls fast, so your 3,200-soul items arrive before the enemy's.",
      ],
      howToPlay: [
        "Stay in melee range. Every hit heals you, so walking away is what kills you.",
        "Farm a Haunt camp between fights while Cultist Sacrifice is up.",
        "Dive the hero your team is already shooting: the shred makes their damage count.",
      ],
      skillOrder: ["Bashdown", "Blasted", "Rising Ram", "Chain Gang"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "More damage to troopers and Haunts, and you take less from them. Almost every Billy starts here." },
          { item: "Melee Lifesteal", why: "Your first melee heal, perfect for a hero who melees nonstop." },
          { item: "Close Quarters", why: "More weapon damage up close and melee resist, where Billy always fights." },
        ],
        mid: [
          { item: "Cultist Sacrifice", why: "Extra souls from a Haunt or trooper plus a long buff. The 10-minute power spike." },
          { item: "Lifestrike", why: "Big heal and a slow on every melee hit." },
          { item: "Bullet Resist Shredder", why: "Bashdown applies it to everyone in the shockwave." },
          { item: "Spirit Snatch", why: "Melee hits steal spirit resist and spirit power. Most Billys buy it." },
        ],
        late: [
          { item: "Rapid Recharge", why: "More Bashdown charges, faster: more slams per fight." },
          { item: "Spirit Resilience", why: "Extra spirit resist when low, against casters who kite you." },
          { item: "Crushing Fists", why: "Melee hits restore ammo, stack armor loss and end in a stun." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers: Bashdown cuts the healing of everyone it hits." },
        { item: "Greater Expansion", why: "Very late: bigger Bashdown and Chain Gang range." },
      ],
      weakAgainst: [
        "Anti-heal: Healbane, Toxic Bullets and Spirit Burn shrink your lifesteal.",
        "Long-range heroes who kite you while Ram is on cooldown.",
      ],
      coreItems: ["Lifestrike", "Healbane", "Bullet Resist Shredder", "Cultist Sacrifice"],
    },
    {
      id: "hex-diver",
      name: "Catch-and-slam diver",
      idea: "Slow your target with Slowing Hex so they can't escape your Ram and Bashdown, then beat them down with heavy melee.",
      why: [
        "Slowing Hex shuts off dashes and movement abilities, so a target can't jump out of your combo.",
        "Rapid Recharge and Melee Charge turn every slam and heavy hit into burst.",
        "It trades some of the lifesteal build's healing for a sure catch.",
      ],
      howToPlay: [
        "Hex first, then Ram. A slowed target can't dodge the Ram.",
        "Hunt mobile heroes: this is the build for enemies who keep escaping you.",
        "Fights are short and sharp. Catch, kill, then leave before their team turns.",
      ],
      skillOrder: ["Bashdown", "Blasted", "Rising Ram", "Chain Gang"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Fast lane and Haunt farming for an early Cultist Sacrifice." },
          { item: "Close Quarters", why: "More damage at the range you always fight at." },
          { item: "Stalker", why: "Wounds and reveals the target, and gives you speed to stay on them." },
        ],
        mid: [
          { item: "Cultist Sacrifice", why: "Fast souls so the build comes together sooner." },
          { item: "Slowing Hex", why: "The heart of this build: no dashes, no movement abilities, no escape." },
          { item: "Spirit Snatch", why: "Each melee steals spirit resist and power. Bought in nearly nine of ten of these games." },
        ],
        late: [
          { item: "Rapid Recharge", why: "Extra Bashdown charges to keep the target on the ground." },
          { item: "Melee Charge", why: "A stronger heavy melee right after the slam." },
          { item: "Spirit Resilience", why: "Survive the casters who punish your dive." },
        ],
      },
      situational: [
        { item: "Lifestrike", why: "If you're dying in longer fights, add the lifesteal back." },
        { item: "Battle Vest", why: "More gun damage and bullet resist while you're above 65% health." },
      ],
      weakAgainst: [
        "Tanks who don't need to escape.",
        "Long fights: this version has less healing than the lifesteal build.",
      ],
      coreItems: ["Slowing Hex", "Rapid Recharge", "Melee Charge", "Spirit Snatch"],
    },
    {
      id: "point-blank",
      name: "Close-range gunner",
      idea: "Lean on your gun instead of melee: shred armor with headshots and deal point-blank damage between slams.",
      why: [
        "Every melee refills your ammo, so a gun build never runs dry in a brawl.",
        "Point Blank adds big weapon damage and a slow at close range, where Ram and Bashdown already put you.",
        "Weakening Headshot and Bullet Resist Shredder strip armor, so each magazine does more.",
      ],
      howToPlay: [
        "Melee to refill ammo, then empty the magazine at their head.",
        "Use Ram to stick to targets, then stand right next to them for Point Blank.",
        "You have less sustain than the melee builds. Fight next to your team.",
      ],
      skillOrder: ["Bashdown", "Blasted", "Rising Ram", "Chain Gang"],
      items: {
        laning: [
          { item: "Close Quarters", why: "The base close-range damage item. Nine in ten of these Billys buy it first." },
          { item: "Melee Lifesteal", why: "Sustain from the melee hits you weave in to reload." },
          { item: "Stalker", why: "Wounds lower bullet resist and reveal the target." },
        ],
        mid: [
          { item: "Spirit Strike", why: "Extra damage and spirit resist loss on melee hits." },
          { item: "Bullet Resist Shredder", why: "Bashdown applies it, so your gun hits harder right after a slam." },
          { item: "Spirit Snatch", why: "Upgrades Spirit Strike: steal spirit resist and spirit power with each melee." },
        ],
        late: [
          { item: "Point Blank", why: "The signature item: much more weapon damage and a slow at close range." },
          { item: "Spirit Resilience", why: "Spirit resist when low, so casters can't burst you mid-fight." },
        ],
      },
      situational: [
        { item: "Weakening Headshot", why: "Against tanky frontlines: headshots strip a lot of bullet resist." },
        { item: "Grit", why: "In lane, against a duo that bursts you in one all-in." },
      ],
      weakAgainst: [
        "High bullet resist and bullet evasion items.",
        "Kiting teams: Point Blank does nothing at range.",
      ],
      coreItems: ["Point Blank", "Weakening Headshot", "Stalker", "Close Quarters"],
    },
  ],
  mistakes: [
    {
      mistake: "Ramming in with Bashdown on cooldown.",
      why: "The Ram lifts them, but without the slam they land and walk away.",
      instead: "Check you have a Bashdown charge before you Ram.",
    },
    {
      mistake: "Casting Chain Gang from the edge of a fight.",
      why: "Its range is short, so you chain one hero or nobody.",
      instead: "Get into the middle of the group first, then cast.",
    },
    {
      mistake: "Chaining the enemy team away from your own.",
      why: "The yank pulls them to you. If your team is far behind, you're alone with five enemies.",
      instead: "Chain when your team is close enough to hit the group you pull in.",
    },
    {
      mistake: "Losing line of sight while chained.",
      why: "The chain breaks if you lose sight of them for too long.",
      instead: "Stay in the open with the chained enemies until the yank.",
    },
    {
      mistake: "Reloading instead of meleeing.",
      why: "Melee hits refill your ammo. Reloading is a wasted second.",
      instead: "Weave a melee in whenever the magazine runs low.",
    },
    {
      mistake: "Spamming heavy melee into a parry.",
      why: "A parried heavy melee stuns you and makes you take extra damage.",
      instead: "Watch for the parry stance and use a light melee or a slam to bait it.",
    },
    {
      mistake: "Holding Cultist Sacrifice for the perfect target.",
      why: "The cooldown is very long. Every minute you hold it is lost souls.",
      instead: "Use it on the first big Haunt or trooper when it's ready.",
    },
    {
      mistake: "Ignoring enemy anti-heal.",
      why: "Healbane or Toxic Bullets cut your lifesteal, and you're built to heal through fights.",
      instead: "Add resist items and Spirit Resilience earlier, and fight shorter.",
    },
    {
      mistake: "Ramming a target in the middle of their team.",
      why: "You fly up with them and land surrounded.",
      instead: "Ram the hero at the edge, or the one walking away from their team.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Kelvin",
        why: "Frozen Shelter blocks your dive and heals his team inside, and Arctic Beam slows your approach. Wait for the dome to end before you commit.",
      },
      {
        hero: "Warden",
        why: "Alchemical Flask cuts your weapon damage and speed, and Last Stand heals him through your combo. Back off during Last Stand and re-engage after.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "Bashdown pulls airborne heroes down. Slam him out of Rain of Arrows, then melee him.",
      },
      {
        hero: "Rem",
        why: "Tiny and fragile when he's not riding an ally. Ram and slam him the moment he hops off, before Tag Along is back.",
      },
    ],
  },
};
