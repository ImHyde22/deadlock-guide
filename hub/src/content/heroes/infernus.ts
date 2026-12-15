import type { HeroGuide } from "../types";

export const infernus: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Set the enemy team on fire with your gun and abilities, keep the burn going, and finish clumped fights with a stun from Concussive Combustion.",
  tldr: [
    "Lane: shoot the enemy hero often, since every bullet builds Afterburn, and use Napalm to hit the hero and the wave together.",
    "After lane: skirmish at mid range. Burn several enemies at once and let the damage tick while you keep shooting.",
    "Your trick: Concussive Combustion keeps ticking while you move. Cast it, then Flame Dash into the enemy team before it blows.",
  ],
  abilities: {
    1: [
      "Aim it at the enemy hero with the wave behind them: one cast damages and slows both.",
      "Any ability hit resets Afterburn to its full duration, so Napalm is how you restart a burn that's about to drop.",
      "The last upgrade makes coated enemies take more damage and heal less. Against healers or lifesteal it's your built-in anti-heal.",
      "Open with it before a chase. The slow keeps them inside your gun range while the burn stacks.",
    ],
    2: [
      "Dash through or alongside the enemy, not straight at them. The trail does the damage, so leave it where they have to walk.",
      "Its slow resist makes it your answer to slows when you need to escape.",
      "Lay the trail across a narrow path or doorway in a chase: they either take the burn or turn around.",
      "The last upgrade gives two charges. Then you can use one to go in and keep one to get out.",
    ],
    3: [
      "Passive, and most of your damage. It burns troopers too, so your gun clears waves while you trade.",
      "Spread bullets across several heroes in a fight. Each one burns on its own timer.",
      "The burn is spirit damage, so it triggers Mystic Vulnerability and Escalating Exposure on its own. That's why both items fit every build.",
      "Max it first. The last upgrade lets the burn run much longer once it's stacked.",
    ],
    4: [
      "Best when enemies are already locked in place: during another stun, a channel, or a fight in a tight corridor.",
      "The second upgrade cuts a large chunk off the long cooldown. Buy it before you start using the ultimate on one target.",
      "Enemies see the fuse. If they all scatter, you still pushed them off the objective, which can be enough.",
    ],
  },
  phases: {
    laning: {
      where: "Mid range behind your troopers, close enough to shoot the enemy hero over the wave.",
      goal: "Win trades with burn damage and make the enemy lane walk back to heal.",
      do: [
        "Last-hit with Napalm only when it also catches the hero. Otherwise hold it for a trade.",
        "Napalm the hero and wave together, then keep shooting while the slow holds them.",
        "Save Flame Dash until you've learned their gank timing. It's your only escape in lane.",
      ],
      spike: "Improved Spirit plus two points in Afterburn: your burn now wins most short trades.",
    },
    mid: {
      where: "Between your lane and the nearest objective, close to your team but on the flank.",
      goal: "Join every fight early, burn as many enemies as you can, and turn picks into Guardians and Walkers.",
      do: [
        "Approach fights from the side so your bullets hit several heroes at once.",
        "Watch for the Soul Urn carrier: your Combustion stun knocks it out of their hands.",
        "Back off when Dispel Magic is pressed on you. Wait for it to go on cooldown, then reapply the burn.",
      ],
      spike: "Toxic Bullets at about 17 minutes. Your bullets now stack burn and bleed together.",
    },
    late: {
      where: "Flank or second line, never the first hero the enemy sees.",
      goal: "Find one Combustion on three or more enemies, then clean up with burn.",
      do: [
        "Let your tank start the fight. Combustion is best once enemies are committed and close together.",
        "Keep shooting through the whole fight. Stopping lets the burn drop and costs your lifesteal.",
        "After a won fight, push with the team. Your burn makes defenders pay for every step on the wave.",
      ],
      spike: "Escalating Exposure: every tick of burn adds to it, so long fights melt even tanks.",
    },
  },
  playstyles: [
    {
      id: "hybrid-burn",
      name: "Hybrid burn carry",
      idea: "Mix fire rate and spirit power so every bullet stacks a burn that keeps getting stronger, and last longer than the enemy in every fight.",
      why: [
        "Afterburn grows with every hit, so fire rate and ammo give you more burn, and spirit power makes each tick hurt more.",
        "Duration items keep Flame Dash's trail and Napalm's effects up for longer, so one cast does more.",
        "Spiritual Overflow gives fire rate, spirit power and lifesteal together. It feeds both halves of your damage.",
      ],
      howToPlay: [
        "Shoot all game. Your abilities set up the burn, but your gun keeps it going.",
        "Stay at mid range and spread hits across the enemy team instead of focusing one hero to death.",
        "Take long fights over short ones. Your damage and lifesteal both build up the longer you fight.",
      ],
      skillOrder: ["Afterburn", "Napalm", "Flame Dash", "Concussive Combustion"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Burn ticks scale with spirit power. Nearly every high-rank Infernus opens with it." },
          { item: "Improved Spirit", why: "The upgrade by minute 4. It makes the burn win lane trades on its own." },
          { item: "Rapid Rounds", why: "More bullets per second means more Afterburn per second." },
        ],
        mid: [
          { item: "Duration Extender", why: "Imbue it on Flame Dash for a longer trail, or Napalm for a longer effect." },
          { item: "Mystic Vulnerability", why: "The burn lowers their spirit resist on every tick, so every tick after it hurts more." },
          { item: "Toxic Bullets", why: "The build's power spike: your bullets bleed and cut healing on top of the burn." },
        ],
        late: [
          { item: "Superior Duration", why: "Longer abilities and longer item effects, plus some bullet resist." },
          { item: "Escalating Exposure", why: "Burn hits stack it fast, so your damage keeps climbing through a fight." },
          { item: "Spiritual Overflow", why: "Shooting heroes charges fire rate, spirit power and lifesteal. Made for a hybrid." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "Against heavy slows, silences or damage over time on you. It cleanses and heals." },
        { item: "Healbane", why: "Early against healers and lifesteal, before Napalm's anti-heal upgrade comes online." },
        { item: "Ricochet", why: "Very late, against grouped teams: bullets bounce and spread the burn to two more heroes." },
      ],
      weakAgainst: [
        "Burst heroes who kill you before your burn has time to tick.",
        "Cleanse and debuff resist: Dispel Magic and Debuff Reducer cut your damage over time short.",
      ],
      coreItems: ["Spiritual Overflow", "Duration Extender", "Toxic Bullets", "Superior Duration"],
    },
    {
      id: "vest-skirmisher",
      name: "Lane bully skirmisher",
      idea: "Open with the two vests to win lane trades, then buy fire rate and extra Flame Dash charges to dash in and out of fights.",
      why: [
        "Battle Vest and Enchanter's Emblem both give damage and resist while you stay above 65% health, so early trades go your way.",
        "Rapid Recharge stacks Flame Dash charges. More dashes means more trails and more ways out.",
        "Swift Striker and Titanic Magazine keep the burn topped up during the long trades these vests are built for.",
      ],
      howToPlay: [
        "Trade early and often in lane, then step back to heal over 65% before the next trade.",
        "Use one dash to go in and keep a charge to leave. Never spend the last one going forward.",
        "Rush Flame Dash's charge upgrade earlier than usual so Rapid Recharge has charges to work with.",
      ],
      skillOrder: ["Flame Dash", "Afterburn", "Napalm", "Concussive Combustion"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "The usual first buy for more burn damage." },
          { item: "Battle Vest", why: "Bullet resist plus weapon damage and fire rate while healthy. Three in four of these players buy it." },
          { item: "Enchanter's Emblem", why: "Spirit resist, spirit power and cooldown reduction while healthy, against spirit lanes." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "More Flame Dash charges with faster recharge. The heart of this version." },
          { item: "Swift Striker", why: "A big fire rate jump, so the burn stacks faster." },
          { item: "Titanic Magazine", why: "Double ammo: no reload in the middle of a burn." },
        ],
        late: [
          { item: "Toxic Bullets", why: "Bleed and anti-heal on top of the burn." },
          { item: "Superior Duration", why: "Longer dash trails and longer item effects, plus some bullet resist." },
          { item: "Escalating Exposure", why: "Every trail and burn tick stacks more spirit damage on the target." },
        ],
      },
      situational: [
        { item: "Restorative Shot", why: "In a long, poke-heavy lane: one bullet heals you back above the vests' 65% line." },
        { item: "Spirit Lifesteal", why: "When you keep dropping below 65% in mid-game fights. It heals off every burn tick." },
      ],
      weakAgainst: [
        "Constant poke that keeps you under 65% health, which turns off both vests.",
        "Long-range heroes who never come close enough for the trail or Napalm.",
      ],
      coreItems: ["Battle Vest", "Enchanter's Emblem", "Rapid Recharge", "Swift Striker", "Titanic Magazine"],
    },
    {
      id: "spirit-burner",
      name: "Spirit burner",
      idea: "Skip most gun items and push spirit damage, anti-heal and cleanse, so abilities do the work and the gun just keeps the burn alive.",
      why: [
        "Napalm, Flame Dash and the burn are all spirit damage, so every spirit item scales all three.",
        "Mystic Vulnerability and Escalating Exposure stack from your own burn, so you amplify yourself without help.",
        "Healbane and Dispel Magic make this the version for games full of healing and crowd control.",
      ],
      howToPlay: [
        "Lead with abilities: Napalm, dash through, then shoot to keep everyone burning.",
        "Your gun is weaker here, so stay with your team and let them provide the bullets.",
        "Save Dispel Magic for the stun or silence that would end your combo, not for chip damage.",
      ],
      skillOrder: ["Flame Dash", "Afterburn", "Napalm", "Concussive Combustion"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Your first item in almost every game." },
          { item: "Improved Spirit", why: "Raw spirit power for every burn tick and ability." },
          { item: "Healbane", why: "Your spirit damage cuts their healing in lane, and you heal when they die under it." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "Extra Flame Dash charges. Seven in ten of these players buy it." },
          { item: "Mystic Vulnerability", why: "Your burn shreds their spirit resist for everyone on your team." },
          { item: "Spirit Lifesteal", why: "Heals you off every spirit tick. Bought by more than half of every Infernus group." },
        ],
        late: [
          { item: "Dispel Magic", why: "Cleanses the slow or silence that stops your combo, then heals you." },
          { item: "Escalating Exposure", why: "The upgrade from Mystic Vulnerability. Long burns turn into huge damage." },
        ],
      },
      situational: [
        { item: "Titanic Magazine", why: "If you keep reloading mid-fight and the burn drops, add the ammo back." },
        { item: "Extra Charge", why: "The cheaper step before Rapid Recharge, if you want a second dash early." },
      ],
      weakAgainst: [
        "Spirit resist stacking: Spirit Resilience and Spellbreaker blunt every part of your damage.",
        "Gun carries who outrange you, since this build has little gun damage of its own.",
      ],
      coreItems: ["Rapid Recharge", "Mystic Vulnerability", "Healbane", "Dispel Magic", "Escalating Exposure"],
    },
  ],
  mistakes: [
    {
      mistake: "Casting Combustion and standing still.",
      why: "The fuse is visible and enemies simply walk away before it explodes.",
      instead: "Cast it, then Flame Dash or walk into them during the fuse.",
    },
    {
      mistake: "Peeking, shooting twice, then hiding.",
      why: "Afterburn needs steady hits to stack. Short bursts never reach full burn.",
      instead: "Pick a safe angle and keep shooting for several seconds at a time.",
    },
    {
      mistake: "Using Flame Dash only to go forward.",
      why: "It's also your escape and your slow cleanse. Without it you're an easy target.",
      instead: "Keep one dash for leaving, or wait for the two-charge upgrade before dashing in.",
    },
    {
      mistake: "Focusing one tank in a teamfight.",
      why: "Your damage is spread-out burn. One tank with high health barely notices it.",
      instead: "Spread bullets over the whole enemy front and burn the squishy heroes behind it.",
    },
    {
      mistake: "Reloading in the middle of an engage.",
      why: "The burn stops growing while you reload and enemies use that window to heal.",
      instead: "Reload before you commit, and buy ammo items if you keep running dry.",
    },
    {
      mistake: "Using Combustion on a single low enemy.",
      why: "It has one of the longest cooldowns in the game until its second upgrade.",
      instead: "Finish one target with burn and gun. Keep the ultimate for a group.",
    },
    {
      mistake: "Fighting into a fresh Dispel Magic or Debuff Reducer.",
      why: "They wipe your whole burn in one press, so your damage disappears.",
      instead: "Bait the cleanse with a small trade, then reapply with Napalm once it's gone.",
    },
    {
      mistake: "Skipping anti-heal against healers.",
      why: "Your damage comes slowly over time, so healing undoes it easily.",
      instead: "Take Napalm's last upgrade, or buy Healbane or Toxic Bullets early.",
    },
    {
      mistake: "Standing at long range.",
      why: "Your gun falls off at range, and Napalm and the trail can't reach.",
      instead: "Play at mid range behind cover, close enough that every bullet lands.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Grey Talon",
        why: "He fights from far beyond your Napalm and dash range. Play near cover, and gank him later with Flame Dash when he's alone.",
      },
      {
        hero: "Vindicta",
        why: "She flies above your trail and shoots from range. Only fight her when she lands, and buy bullet resist before you chase.",
      },
      {
        hero: "Seven",
        why: "His Static Charge stun cuts your dash combo short and his spirit damage trades evenly with yours. Bait the stun, then go in.",
      },
    ],
    easy: [
      {
        hero: "Abrams",
        why: "He has to walk through your Flame Dash trail to reach you, and Napalm's anti-heal shrinks his regen. Kite him and keep him burning.",
      },
      {
        hero: "Mo & Krill",
        why: "A close-range brawler who lives on healing. Napalm and Toxic Bullets cut it, and Combustion stuns him out of his Combo.",
      },
    ],
  },
};
