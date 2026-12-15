import type { HeroGuide } from "../types";

export const ratKing: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hold the front line, send enemy bullets back at them, and plant a banner that makes your team faster and harder to kill.",
  tldr: [
    "Lane: pop Royal Pestments when the enemy duo starts a trade, so part of their own bullets come back at them.",
    "After lane: be your team's front line. Rotate through tunnel vents and plant the banner where you want the fight.",
    "Your trick: Rat Swarm first, then grenade and gun. Every bite lowers bullet resist, and Scrap Grenade deals bullet damage.",
  ],
  abilities: {
    1: [
      "It detonates three times over a few seconds. Throw it where enemies have to stay: a choke, a doorway, or a crate they're breaking.",
      "The first blast slows, which keeps them inside for the next ones. Follow up with your gun while they're slowed.",
      "Against a fleeing enemy, throw it on their escape path, not at their feet.",
      "You can melee your own grenade to knock it further or fix a bad throw.",
    ],
    2: [
      "Dashing shakes rats off. Throw it right after the target has used their dash, or while they're stunned or cornered.",
      "More rats on one hero bite faster. The first upgrade gives a second charge: put both on the same target for a kill.",
      "Long cast range: poke the enemy laner from behind your troopers, or tag someone who is running away.",
      "The bites are spirit damage, so they also apply Healbane if you own it.",
    ],
    3: [
      "Reflected bullets hit the shooter for their full damage. A gunner who keeps firing at you is hurting themselves.",
      "The barrier is a share of your max health and ignores resists. Health items make it bigger, resist items don't.",
      "The last upgrade caps every hit at 250 damage while the armor holds. Keep it for big single hits: snipers, charged shots, ultimates.",
    ],
    4: [
      "It has a 2-second charge-up. Start it just before the fight, from cover, not halfway through a dive.",
      "The banner damages and knocks up enemies where it lands. Drop it on a grouped team to open the fight.",
      "Allies near it ignore slows and take less damage. Use it to push a Walker or hold ground against a slow-heavy team.",
      "The first upgrade cuts a big chunk off the cooldown, so you plant it in more fights.",
    ],
  },
  phases: {
    laning: {
      where: "In your lane, level with your troopers, close enough to shoot the enemy heroes.",
      goal: "Win trades through reflection and poke, and keep the wave on your side.",
      do: [
        "Secure your orbs, and contest theirs while your armor is up: stepping forward costs them more than you.",
        "Throw Scrap Grenade into the enemy wave when both heroes stand near it: you clear troopers and hit heroes at once.",
        "From 5:00, check the tunnel crates on your side between waves. They respawn every 5 minutes.",
      ],
      spike: "Second Rat Swarm charge (first upgrade) and Royal Pestments' cooldown upgrade.",
    },
    mid: {
      where: "Rotating under the map through tunnel vents, between side lanes and camps.",
      goal: "Turn your durability into picks, then turn each pick into a Guardian or Walker.",
      do: [
        "Pop out of a tunnel behind a lone pusher, swarm them, then grenade their escape path.",
        "Stand in front when your team hits a Guardian. Defenders shooting you feed your reflection.",
        "Plant the banner when your team pushes a Walker. Speed and damage reduction win the trade against defenders.",
      ],
      spike: "Fortitude, around 12 to 14 minutes: big health, a bigger barrier, and regen between fights.",
    },
    late: {
      where: "Front of your team, between the enemy gunners and your backline.",
      goal: "Soak the opening damage, punish whoever shoots you, and drag the fight onto your banner.",
      do: [
        "Walk in first with Royal Pestments up. Let their gun carry waste the start of the fight on your armor.",
        "Swarm their carry, not their tank. Bullet resist loss on the carry is what lets your team kill them.",
        "Before a Mid-Boss or base fight, plant the banner on the spot both teams have to stand on.",
      ],
      spike: "A late tank item such as Juggernaut or Siphon Bullets, plus the banner's last upgrade.",
    },
  },
  playstyles: [
    {
      id: "cultist-gun",
      name: "Farming gun bruiser",
      idea: "Farm fast with Cultist Sacrifice, then become a sturdy gunner who grows stronger the longer a fight lasts.",
      why: [
        "Scrap Grenade clears camps quickly, and Cultist Sacrifice turns those clears into a soul lead by 10 minutes.",
        "Berserker grows while you take damage, and a frontliner with a barrier takes damage all fight.",
        "Siphon Bullets steals max health from everyone you shoot, so long fights make you bigger and them smaller.",
      ],
      howToPlay: [
        "Use Cultist Sacrifice on the biggest camp nearby whenever it's ready, so its long cooldown keeps cycling.",
        "Fight where enemies have to shoot you: reflection and Berserker both need incoming bullets.",
        "Once Siphon Bullets is done, stay in the fight. Every second you live you steal more health.",
      ],
      skillOrder: ["Rat Swarm", "Royal Pestments", "Rule, Ratannia!", "Scrap Grenade"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Faster camp clears, and troopers hurt you less while you trade in lane." },
          { item: "High-Velocity Rounds", why: "Cheap weapon damage and faster bullets for last hits and pokes." },
          { item: "Opening Rounds", why: "Extra damage on healthy targets, which is who you hit at the start of a trade." },
          { item: "Cultist Sacrifice", why: "The heart of this build: bonus souls and a long buff from one camp. Most buy it by 8 minutes." },
        ],
        mid: [
          { item: "Fortitude", why: "Health makes Royal Pestments' barrier bigger, and the regen refills you between camps." },
          { item: "Enduring Speed", why: "Slows are how teams kite a frontliner. This keeps you on top of them." },
          { item: "Titanic Magazine", why: "Doubles your ammo, so you keep shooting through a whole fight without reloading." },
        ],
        late: [
          { item: "Berserker", why: "More weapon damage the more you get hit. You're always the one getting hit." },
          { item: "Spirit Resilience", why: "Royal Pestments only reflects bullets. This covers the casters who ignore it." },
          { item: "Siphon Bullets", why: "Steals max health with every hit. The late-game finish of this build." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers: your rat bites are spirit damage, so they apply the anti-heal." },
        { item: "Plated Armor", why: "Late, against two gun carries: deflects bullets on top of what your armor reflects." },
      ],
      weakAgainst: [
        "Spirit burst teams: your best defence only stops bullets.",
        "Early pressure while you farm: towers fall if you spend too long in camps.",
      ],
      coreItems: ["Cultist Sacrifice", "Titanic Magazine", "Spirit Resilience", "Siphon Bullets"],
    },
    {
      id: "grenade-cooldowns",
      name: "Grenade cooldown bomber",
      idea: "Shorten Scrap Grenade's cooldown and stack weapon damage from hitting several heroes, so every grenade starts a fight.",
      why: [
        "Ballistic Enchantment on Scrap Grenade gives weapon damage for each hero hit, and three detonations in a crowd hit many.",
        "Compress Cooldown and Superior Cooldown bring the grenade, rats and armor back far more often.",
        "Return Fire stacks with Royal Pestments: two reflections at once make shooting you a losing trade.",
      ],
      howToPlay: [
        "Open every fight with a grenade into the group, then shoot while the Ballistic Enchantment bonus lasts.",
        "Fight in chokes, doorways and on objectives, where enemies have to bunch up.",
        "Cast on cooldown. With this much cooldown reduction, holding an ability wastes damage.",
      ],
      skillOrder: ["Rat Swarm", "Royal Pestments", "Rule, Ratannia!", "Scrap Grenade"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "The usual first buy: cheap damage and easier pokes." },
          { item: "Monster Rounds", why: "Clears troopers and camps faster between grenade throws." },
          { item: "Battle Vest", why: "Bullet resist plus weapon damage, which also boosts the grenade's bullet damage." },
        ],
        mid: [
          { item: "Ballistic Enchantment", why: "Imbue Scrap Grenade: more range, and weapon damage for every hero it hits." },
          { item: "Compress Cooldown", why: "Imbue Scrap Grenade so your main damage comes back sooner." },
          { item: "Return Fire", why: "A second reflect on top of Royal Pestments. Pop both when their carry opens fire." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Every ability back faster: more grenades, more rats, more armor." },
          { item: "Berserker", why: "Weapon damage that grows as you soak damage at the front." },
          { item: "Spirit Resilience", why: "Spirit resist when you drop low, against casters your reflection can't touch." },
        ],
      },
      situational: [
        { item: "Mystic Expansion", why: "Imbue Scrap Grenade if your blasts keep missing heroes at the edge." },
        { item: "Echo Shard", why: "Late, for a second grenade straight away in a big fight." },
        { item: "Transcendent Cooldown", why: "When the game goes long: abilities and Return Fire come back even faster." },
      ],
      weakAgainst: [
        "Spread-out teams that never bunch up for a grenade.",
        "Mobile heroes who leave the blast area before the second detonation.",
      ],
      coreItems: ["Compress Cooldown", "Superior Cooldown", "Ballistic Enchantment", "Return Fire", "Battle Vest"],
    },
    {
      id: "close-range-gun",
      name: "Close-range gun brawler",
      idea: "Fight at point-blank range with fire rate and bullet resist, and stay on one target until it dies.",
      why: [
        "Close Quarters and Escalating Resilience reward short-range shooting: each hit adds damage, and each hero hit adds bullet resist.",
        "Blood Tribute and Debuff Reducer shorten stuns and slows, so kiting heroes can't shake you off.",
        "Juggernaut slows the fire rate of anyone shooting you, on top of the bullets your armor sends back.",
      ],
      howToPlay: [
        "Walk straight at the hero your rats are on. The bites lower their bullet resist as your gun arrives.",
        "Toggle Blood Tribute on only while fighting. It drains your health every second.",
        "Fight around corners and inside buildings, where nobody can keep their distance from you.",
      ],
      skillOrder: ["Rat Swarm", "Royal Pestments", "Rule, Ratannia!", "Scrap Grenade"],
      items: {
        laning: [
          { item: "Close Quarters", why: "Your trades happen up close, so this is pure damage. Most of this group buys it by 3 minutes." },
          { item: "Extended Magazine", why: "More ammo and damage for long trades at the front of the wave." },
          { item: "Extra Health", why: "Health is also barrier for Royal Pestments, so it counts twice." },
        ],
        mid: [
          { item: "Fleetfoot", why: "No move speed penalty while shooting, so you can walk into a target with your gun firing." },
          { item: "Escalating Resilience", why: "Every bullet that hits a hero adds bullet resist. Close range means every bullet hits." },
          { item: "Blood Tribute", why: "Fire rate, move speed and debuff resist when you switch it on for a fight." },
        ],
        late: [
          { item: "Berserker", why: "Weapon damage that ramps while you're in the middle of their team." },
          { item: "Debuff Reducer", why: "Stacks with Blood Tribute: stuns, slows and silences end much sooner." },
          { item: "Juggernaut", why: "Enemies who shoot you fire slower. Your late-game answer to gun carries." },
        ],
      },
      situational: [
        { item: "Siphon Bullets", why: "Very late, when fights last long enough to steal a lot of max health." },
        { item: "Spellbreaker", why: "Very late, against spirit burst: blunts the next big spell hit." },
        { item: "Healbane", why: "Against healers and lifesteal: rat bites apply it." },
      ],
      weakAgainst: [
        "Long-range heroes who never let you close the gap.",
        "Spirit casters: this version buys little spirit resist.",
      ],
      coreItems: ["Blood Tribute", "Debuff Reducer", "Escalating Resilience", "Juggernaut", "Close Quarters"],
    },
  ],
  mistakes: [
    {
      mistake: "Expecting Royal Pestments to reflect spells.",
      why: "It only sends back bullets. Against a caster it's just a barrier.",
      instead: "Against spirit heroes, save it to soak their burst and buy Spirit Resilience.",
    },
    {
      mistake: "Throwing Rat Swarm at a hero who still has a dash.",
      why: "A ground or air dash shakes the rats off, and the cooldown is wasted.",
      instead: "Wait until they dash, or until they're stunned, slowed or cornered.",
    },
    {
      mistake: "Spreading rats over the whole enemy team when you want one kill.",
      why: "Bites speed up with more rats on one target. Spread out, nobody gets low.",
      instead: "Put both charges on the hero you want dead.",
    },
    {
      mistake: "Throwing Scrap Grenade at a hero running in the open.",
      why: "The detonations take a few seconds. A moving target walks out after the first one.",
      instead: "Throw it at chokes, objectives or stunned targets, where enemies can't just walk away.",
    },
    {
      mistake: "Buying spirit power to make the grenade hit harder.",
      why: "Scrap Grenade deals bullet damage. Gun items boost it, spirit power does very little.",
      instead: "Stick to gun and health items. Spirit items on this hero are for cooldowns and range.",
    },
    {
      mistake: "Entering a tunnel vent near enemies.",
      why: "Squeezing in is a short channel. You stand still and get shot.",
      instead: "Use vents to rotate out of sight, before or after fights, never during one.",
    },
    {
      mistake: "Planning to carry the Soul Urn through the tunnels.",
      why: "The Urn carrier can't use tunnel vents.",
      instead: "Walk the Urn on the surface, or rotate through the tunnels to escort whoever carries it.",
    },
    {
      mistake: "Chasing an enemy away from your banner.",
      why: "The speed, slow immunity and damage reduction only work near it.",
      instead: "Let them run. Fight on top of the banner, and drag enemies back into it.",
    },
    {
      mistake: "Trading from long range.",
      why: "Your gun loses damage at distance, and enemies who stay far away don't feed your reflection.",
      instead: "Close in behind Royal Pestments, or wait for the enemy to come to you.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "Most of his damage is spirit: shocks, Static Charge and Storm Cloud. Nothing to reflect. Break line of sight during Storm Cloud and buy spirit resist early.",
      },
      {
        hero: "Infernus",
        why: "Afterburn and Napalm are spirit damage over time, with nothing to reflect, and Flame Dash gives him slow resist against your grenade. Buy spirit resist and fight him up close with your gun.",
      },
      {
        hero: "Lash",
        why: "Death Slam lifts you out of your own banner and Flog isn't a bullet. Stay near walls and allies so a slam doesn't isolate you.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "His big hits are single shots, which your upgraded armor caps at 250. Swarm him from range while he glides slowly in Rain of Arrows.",
      },
      {
        hero: "Yamato",
        why: "She has to come close, where you're strongest, and your armor caps a charged Power Slash. Back off during Shadow Transformation, then fight when it ends.",
      },
    ],
  },
  farming: [
    "Scrap Grenade strips bullet resist from troopers and camps, so a grenade plus a few bullets clears a camp fast.",
    "Tunnel vents move you under the map between lanes, and the tunnel crates spawn at 5:00 and respawn every 5 minutes.",
  ],
};
