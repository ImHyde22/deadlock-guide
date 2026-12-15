import type { HeroGuide } from "../types";

export const vindicta: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Shoot from range and from the air, pin targets with Stake, and finish any low enemy on the map with Assassinate.",
  tldr: [
    "Lane: poke from range, open trades with Crow Familiar, and Stake an enemy when your partner can follow up.",
    "After lane: fly from behind your team and shoot down the hero closest to dying.",
    "Your trick: Assassinate reaches across the whole map. Always watch health bars in other fights.",
  ],
  abilities: {
    1: [
      "The tether keeps enemies near where the stake lands. Throw it at their feet, not past them, or they get a lot of room.",
      "Use it to stop an escape, not to open from far. A tethered hero in Flight range is a dead hero.",
      "It catches every enemy in the radius. Throw it into a group fighting your tank and they all stay put.",
      "Its second upgrade more than halves the cooldown, so you get it for nearly every fight. Most players max Flight first and Stake second.",
    ],
    2: [
      "You move slowly sideways in the air, so you're an easy target. Fly from behind cover or high ground, not into open sky.",
      "Your bullets deal bonus spirit damage while you fly. Spend each Flight shooting heroes, not travelling.",
      "Your items also reach farther in the air, so actives like Alchemical Fire can be thrown from safety.",
      "The last upgrade refreshes Flight's duration on a hero kill. In a winning fight you can stay up for a long time.",
    ],
    3: [
      "The bleed is based on current health. Throw the crow at a healthy hero first; it's weakest on someone who is already low.",
      "It cuts bullet resist, so throw it before you start shooting, not after.",
      "Its first upgrade cuts healing. Throw it at healers or lifesteal heroes before your team commits.",
    ],
    4: [
      "Hold scope for the full second before you fire. A quick shot does only half damage.",
      "It hits much harder below half health. Save it for low targets, and use the second charge on the next one.",
      "A killing blow gives bonus souls and bonus weapon damage. Take the last hit yourself when a teammate's target is about to die.",
      "You move slowly while scoped. Scope from behind cover, never in the middle of a fight.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers at the edge of your range, close to cover.",
      goal: "Win trades with poke and grab kills with Assassinate, in your lane or anywhere else.",
      do: [
        "Shoot the enemy hero whenever it's safe. Every bit of chip damage brings them closer to Assassinate range.",
        "When an enemy is low, Stake them and let your partner close in, or fire Assassinate before they reach cover.",
        "Assassinate gets points early in high-rank games. Check other lanes' fights and snipe anyone who escapes low.",
      ],
      spike: "Extra Charge: a third Assassinate shot, enough to finish fights all over the map.",
    },
    mid: {
      where: "On high ground near your team's fights, or flanking from a side angle.",
      goal: "Pick off heroes before a fight starts, then join the fight in the air.",
      do: [
        "Start fights by shooting from more than 15m away: your range items do nothing closer.",
        "Fly once the enemy has used their own crowd control on someone else.",
        "Throw Stake into fights your teammates start, so the enemy can't back out of them.",
      ],
      spike: "Rapid Recharge: Assassinate charges come back much faster.",
    },
    late: {
      where: "Behind your tank, on a ledge or behind cover with a clear view of their backline.",
      goal: "Stay alive and delete whoever is low. Your damage only counts if you're still standing.",
      do: [
        "Let your frontline take the first hits. Fly in only after the first few seconds.",
        "Shoot their carry or support, not the tank. Tanks rarely stay below half health long enough to snipe.",
        "After a won fight, snipe the runners before they reach their base.",
      ],
      spike: "Burst Fire or Spellslinger: your fire rate spikes and fights end faster.",
    },
  },
  playstyles: [
    {
      id: "long-range-sniper",
      name: "Long-range sniper",
      idea: "Stack damage that only works beyond 15m, then shoot from as far away as you can see clearly.",
      why: [
        "Long Range and Sharpshooter give huge weapon damage past 15m, and Flight lets you stay at that distance above the fight.",
        "Opening Rounds wins your first shots on full-health heroes; Assassinate takes over once they are low.",
        "Extra Charge and Rapid Recharge give you more Assassinate shots, so you can finish several heroes per fight.",
      ],
      howToPlay: [
        "Keep at least 15m between you and any enemy. If someone gets close, back off before you shoot.",
        "Take long sight lines: down lanes, across the mid, from tall buildings.",
        "Don't chase. Your damage is worth less the closer you get.",
      ],
      skillOrder: ["Flight", "Stake", "Assassinate", "Crow Familiar"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Faster bullets make hitting long-range shots easier." },
          { item: "Opening Rounds", why: "Big damage on healthy targets, which is where your first shots land." },
          { item: "Extra Charge", why: "One more Assassinate charge. Nearly every Vindicta buys it." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "Two more Assassinate charges that come back faster." },
          { item: "Long Range", why: "Huge damage boost past 15m, which is where you want to stand anyway." },
          { item: "Swift Striker", why: "Fire rate to kill before enemies can reach cover." },
          { item: "Counterspell", why: "Parry the stun or pull that divers use to reach you." },
        ],
        late: [
          { item: "Sharpshooter", why: "The upgrade of Long Range: more range, more damage and a zoom." },
          { item: "Burst Fire", why: "Fire rate and move speed each time you hit a hero." },
          { item: "Titanic Magazine", why: "Double magazine, so a whole Flight's worth of shooting needs fewer reloads." },
        ],
      },
      situational: [
        { item: "Quicksilver Reload", why: "A signature pick of this group: imbue it on an ability you cast every fight, for a free reload and extra damage." },
        { item: "Indomitable", why: "Late, against stuns and pulls: the first one is cleansed automatically." },
      ],
      weakAgainst: [
        "Divers who close the gap: up close your range bonus is gone.",
        "Maps or fights with lots of cover and short sight lines.",
      ],
      coreItems: ["Quicksilver Reload", "Opening Rounds", "Burst Fire", "Titanic Magazine", "Long Range"],
    },
    {
      id: "fire-rate-skirmisher",
      name: "Fire-rate skirmisher",
      idea: "Trade long-range bonus for fire rate and sustain, and fight closer to your team for longer.",
      why: [
        "Active Reload and Swift Striker add raw fire rate that works at any range, not only past 15m.",
        "Spellslinger stacks each time you cast, and with several Assassinate charges you cast a lot.",
        "Battle Vest and Fleetfoot keep you alive and mobile while you shoot from mid range.",
      ],
      howToPlay: [
        "Stand a little behind your frontline and shoot constantly. This build wins long fights, not first shots.",
        "Hit the Active Reload timing every time. Its fire rate and lifesteal are a big part of your damage.",
        "Cast Stake, Crow and Assassinate inside fights to keep Spellslinger stacks up.",
      ],
      skillOrder: ["Flight", "Stake", "Assassinate", "Crow Familiar"],
      items: {
        laning: [
          { item: "Rapid Rounds", why: "Cheap fire rate. This version's first gun item." },
          { item: "Extra Spirit", why: "Spirit power for Assassinate and Flight's bullet bonus." },
          { item: "Extra Charge", why: "A third Assassinate charge for lane kills." },
        ],
        mid: [
          { item: "Battle Vest", why: "Bullet resist and more damage while you stay above 65% health." },
          { item: "Active Reload", why: "Fire rate, lifesteal and speed after each well-timed reload." },
          { item: "Swift Striker", why: "The most-bought item in this group: a large fire-rate boost." },
        ],
        late: [
          { item: "Fleetfoot", why: "Shoot while moving at full speed, so divers can't pin you down." },
          { item: "Burst Fire", why: "Even more fire rate every time you hit a hero." },
          { item: "Spellslinger", why: "Fire rate and reload speed from every cast, and Vindicta casts often." },
        ],
      },
      situational: [
        { item: "Long Range", why: "Against teams that stay back: your shots will usually be from far away anyway." },
        { item: "Counterspell", why: "Against heroes who stun or pull you out of the air." },
        { item: "Rapid Recharge", why: "When Assassinate is getting kills: more charges also means more Spellslinger stacks." },
      ],
      weakAgainst: [
        "Burst heroes who kill you before your fire-rate items kick in.",
        "Long-range snipers who out-range you at 30m and more.",
      ],
      coreItems: ["Active Reload", "Spellslinger", "Fleetfoot", "Battle Vest", "Swift Striker"],
    },
    {
      id: "spirit-bleed",
      name: "Spirit bleed caster",
      idea: "Build spirit power so Crow, Flight's bullets and Assassinate all hit harder, and melt enemies with debuffs.",
      why: [
        "Mystic Burst and Tankbuster add damage to big hits, and Assassinate is a big hit.",
        "Flight's bullet bonus is spirit damage, so Mystic Vulnerability and Escalating Exposure boost your gun too.",
        "Superior Duration makes Flight, the tether and the crow's debuff all last longer.",
      ],
      howToPlay: [
        "Open with Crow and Alchemical Fire, then fly and shoot while the debuffs stack.",
        "Your gun is weaker on the ground. Do most of your damage while flying.",
        "Use Healbane on enemy healers: your spirit bullets apply it and cut their sustain.",
      ],
      skillOrder: ["Flight", "Stake", "Assassinate", "Crow Familiar"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Extra damage on any hit over 80, which includes Assassinate." },
          { item: "Extra Spirit", why: "Spirit power for every ability you have." },
          { item: "Extra Charge", why: "A third Assassinate shot, with spirit power on top." },
        ],
        mid: [
          { item: "Rapid Recharge", why: "More Assassinate charges, each one hitting with spirit bonuses." },
          { item: "Healbane", why: "Your spirit damage cuts healing, and kills heal you." },
          { item: "Alchemical Fire", why: "An area of growing damage that also lowers bullet resist. Opens the fight before you fly." },
        ],
        late: [
          { item: "Superior Duration", why: "Longer Flight, longer tether, longer crow debuff." },
          { item: "Tankbuster", why: "Bonus damage on Assassinate's big hits, ignoring spirit resist." },
          { item: "Escalating Exposure", why: "Your steady spirit bullets stack its spirit amp on whoever you shoot." },
        ],
      },
      situational: [
        { item: "Mystic Vulnerability", why: "When your team has other spirit damage: it lowers enemy spirit resist for everyone." },
        { item: "Duration Extender", why: "Imbue it on Flight for longer spells in the air before Superior Duration." },
        { item: "Enchanter's Emblem", why: "Against spirit poke in lane: spirit resist plus spirit power while healthy." },
      ],
      weakAgainst: [
        "Spirit resist stacking, which hits every part of this build.",
        "Divers: this version has less gun damage to fight back on the ground.",
      ],
      coreItems: ["Escalating Exposure", "Mystic Vulnerability", "Tankbuster", "Alchemical Fire", "Duration Extender"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Assassinate on full-health heroes.",
      why: "It does only a small part of their health, and the charge is gone when they drop low.",
      instead: "Wait until they're below half health, where the bonus damage applies.",
    },
    {
      mistake: "Quick-scoping Assassinate.",
      why: "Before a full second of scope it deals only half damage.",
      instead: "Scope early from cover, track the target, and fire after the full charge.",
    },
    {
      mistake: "Flying out over open ground.",
      why: "You move slowly sideways in the air. Every enemy gun has an easy target.",
      instead: "Fly up from behind cover or a building, and drop back behind it when focused.",
    },
    {
      mistake: "Using Flight to travel or escape.",
      why: "It's your main damage window and has a long cooldown.",
      instead: "Walk or zipline to the fight, then fly when enemies are in range.",
    },
    {
      mistake: "Throwing Crow Familiar at a low target.",
      why: "The bleed scales with current health, so it does almost nothing to a low hero.",
      instead: "Crow the healthiest target first, then shoot or Assassinate the low one.",
    },
    {
      mistake: "Throwing Stake past the target.",
      why: "The tether is anchored where the stake lands, so a far stake gives them room to run.",
      instead: "Aim at their feet, or just behind them in the direction they're running.",
    },
    {
      mistake: "Standing in the middle of the fight.",
      why: "Vindicta has low health and only Flight to get away. Divers kill you in seconds.",
      instead: "Stay behind your frontline. If you stand where their tank can reach you, you're too close.",
    },
    {
      mistake: "Sitting in base sniping all game.",
      why: "Waiting for snipes earns no souls. You fall behind and your gun stops mattering.",
      instead: "Farm lanes and camps between fights, and snipe only when someone is actually low.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Holliday",
        why: "Spirit Lasso pulls you out of the air into her team. Fly only after her lasso is used, and keep cover between you.",
      },
      {
        hero: "Paradox",
        why: "Time Wall blocks your shots and Swap drags you into her team. Stay out of Swap range and shoot around the wall.",
      },
      {
        hero: "Celeste",
        why: "Radiant Daggers reach you at any flight height. Fly behind cover, and buy spirit resist if she focuses you.",
      },
    ],
    easy: [
      {
        hero: "Infernus",
        why: "His burn and dashes can't reach you in the air. Fly over his trail and shoot from range.",
      },
    ],
  },
};
