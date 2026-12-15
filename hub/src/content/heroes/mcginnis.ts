import type { HeroGuide } from "../types";

export const mcginnis: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Build a turret nest where the fight will happen, split the enemy team with your wall, and shell whoever is trapped.",
  tldr: [
    "Lane: drop Mini Turrets at the edge of the wave so the enemy can't stand near their troopers or orbs.",
    "After lane: get to each objective first and set up turrets and Medicinal Specter before the enemy arrives.",
    "Your trick: Spectral Wall plus Heavy Barrage. Trap enemies on one side of the wall, then rain rockets on them.",
  ],
  abilities: {
    1: [
      "Its second upgrade gives two extra charges. That's why high-rank players put the first points here.",
      "Place turrets on ledges or behind cover. They have little health, and a turret in the open dies to one sweep of gunfire.",
      "Set them up before the fight, so they are already shooting when enemies walk in.",
      "Spread charges over the area you want to hold, so one area ability can't kill them all.",
    ],
    2: [
      "It heals your turrets as well as your team. Drop it inside the nest during a long fight.",
      "Cast it where your team will fall back to, not on the frontline where enemies can step into it too.",
      "The last upgrade adds spirit resist for everyone in it. Against a caster team, that's a defensive tool, not just a heal.",
    ],
    3: [
      "Use it to cut the enemy team in half: put the wall between their frontline and their backline.",
      "Erupt it early to deal damage and block a hero who is running away or diving in.",
      "Enemies can break it with melee. If a tank starts hitting it, the wall has bought you all the time it will.",
      "The first upgrade makes enemies it hits take more damage from you for a few seconds. Follow with turrets and Barrage.",
    ],
    4: [
      "Rockets fall on the spot you target for several seconds. Enemies just walk out unless something holds them there.",
      "Cast it on enemies who are stuck: behind your wall, slowed, stunned, or busy on an objective.",
      "You're slowed while it fires. Cast it from behind your team, never from the front.",
      "Its long cooldown makes it a fight starter. Don't spend it on one low enemy.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, close enough to your turrets to protect them.",
      goal: "Make the enemy pay for every step toward the wave, and keep your partner healthy.",
      do: [
        "Put a turret on the side of the lane the enemy uses to reach orbs and last hits.",
        "Shoot troopers with your big magazine. Intensifying Magazine rewards long, steady bursts.",
        "Save one charge for when an enemy dives you: a turret at your feet makes the chase expensive.",
      ],
      spike: "Extra Charge and Spectral Wall's first upgrade: a wall into two turrets now wins most trades.",
    },
    mid: {
      where: "At the next objective your team wants, ten seconds before the fight starts.",
      goal: "Win fights on ground you prepared, then push the Guardian or Walker behind them.",
      do: [
        "Arrive at the Mid-Boss, Urn drop or Walker early and fill the area with turrets.",
        "Keep Medicinal Specter for when your team starts to lose health, not the first second.",
        "Push a quiet lane with turrets before you rotate. They do reduced damage to troopers but still help clear.",
      ],
      spike: "Heavy Barrage's second upgrade (much shorter cooldown, longer barrage) and your first 3,200-soul item.",
    },
    late: {
      where: "Behind your frontline, close to the choke point the enemy must walk through.",
      goal: "Make every enemy approach go through your turrets, wall and rockets.",
      do: [
        "Hold chokes, bridges and base entrances. Defending a high-ground choke is where you are strongest.",
        "Wait for the enemy to commit, then wall off their retreat and Barrage the group.",
        "Stay with your team. Alone, you are a slow hero with little burst outside your nest.",
      ],
      spike: "Escalating Exposure or Lightning Scroll: your turrets and rockets now melt anyone who stays in the zone.",
    },
  },
  playstyles: [
    {
      id: "turret-support",
      name: "Turret zone support",
      idea: "More turrets, more often, plus team buffs: you control a zone and make your whole team stronger inside it.",
      why: [
        "Rapid Recharge adds charges and speeds up recharging, so you can keep four or five turrets up at once.",
        "Your turrets hit often, so on-hit debuffs like Healbane and Mystic Vulnerability stay on everyone in the zone.",
        "Heroic Aura gives your team bullet resist, and its active a burst of fire rate and speed, the support McGinnis lacks in her kit.",
      ],
      howToPlay: [
        "Play as a support: stay near your carry and build the nest around where they fight.",
        "Press Heroic Aura's active as the fight starts, when your whole team is close.",
        "Keep turrets coming. A charge sitting unused is damage your zone isn't doing.",
      ],
      skillOrder: ["Spectral Wall", "Mini Turret", "Heavy Barrage", "Medicinal Specter"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Faster wave and camp clears with your gun, and less damage taken from troopers." },
          { item: "Intensifying Magazine", why: "McGinnis's big magazine fires long bursts, and this ramps their damage up." },
          { item: "Extra Charge", why: "One more turret per cycle. The first step to a nest." },
        ],
        mid: [
          { item: "Heroic Aura", why: "Bullet resist for your team, and an active that speeds up their fire rate. The build's signature item." },
          { item: "Rapid Recharge", why: "Two more charges and faster recharge: a full nest in every fight." },
          { item: "Healbane", why: "Every turret hit cuts enemy healing, so their healer can't out-heal your zone." },
        ],
        late: [
          { item: "Escalating Exposure", why: "Constant turret hits stack its spirit damage bonus fast on everyone in range." },
          { item: "Superior Cooldown", why: "Wall, Specter and Barrage all come back sooner." },
          { item: "Greater Expansion", why: "Longer turret range and a bigger Specter and Barrage." },
        ],
      },
      situational: [
        { item: "Suppressor", why: "Against gun carries: your spirit damage cuts their fire rate. Many players in this group buy it." },
        { item: "Mystic Vulnerability", why: "Against tanky teams: turret hits keep their spirit resist low." },
        { item: "Indomitable", why: "Late, when divers stun you before you can set up." },
      ],
      weakAgainst: [
        "Heroes who clear turrets with area damage before the fight starts.",
        "Teams that won't fight in your zone and pick off your side lanes instead.",
      ],
      coreItems: ["Heroic Aura", "Suppressor", "Rapid Recharge", "Superior Cooldown", "Healbane"],
    },
    {
      id: "gun-brawler",
      name: "Gun brawler",
      idea: "Spend on your gun and sustain: turrets and wall become support for long, close gunfights you win on lifesteal.",
      why: [
        "McGinnis's large magazine lets her keep firing, and Intensifying Magazine and Berserker reward exactly that.",
        "Bullet Lifesteal and Escalating Resilience keep you healthy and harder to shoot the longer you stay on a hero.",
        "Fury Trance silences you, which costs a turret hero little once her turrets and wall are already down.",
      ],
      howToPlay: [
        "Drop turrets and wall first, then press Fury Trance and shoot. Your abilities set up the fight, your gun finishes it.",
        "Stay in the fight instead of backing off. This build wins the long trade, not the first second.",
        "Imbue Mercurial Magnum on Mini Turret: each turret you place reloads your gun and boosts your bullets.",
      ],
      skillOrder: ["Spectral Wall", "Mini Turret", "Heavy Barrage", "Medicinal Specter"],
      items: {
        laning: [
          { item: "Monster Rounds", why: "Almost every gun McGinnis starts with it: quick farm and safer trooper trades." },
          { item: "Intensifying Magazine", why: "The base of the build. Your long magazine reaches full damage on every burst." },
          { item: "Battle Vest", why: "More gun damage and fire rate while you stay healthy, plus bullet resist." },
        ],
        mid: [
          { item: "Quicksilver Reload", why: "Imbue it on Mini Turret: placing a turret reloads your gun." },
          { item: "Bullet Lifesteal", why: "Your sustain. The long magazine turns into a long heal." },
          { item: "Fury Trance", why: "A burst of fire rate, spirit resist and speed once your abilities are already out." },
        ],
        late: [
          { item: "Escalating Resilience", why: "Each bullet that hits gives you bullet resist, and you hit a lot of bullets." },
          { item: "Berserker", why: "You take damage in long fights, and this turns it into gun damage." },
          { item: "Mercurial Magnum", why: "The upgrade of Quicksilver Reload: a reload and bonus damage on every turret cast." },
        ],
      },
      situational: [
        { item: "Enduring Speed", why: "Against slows: most of this group buys it to stay on target." },
        { item: "Spirit Resilience", why: "Against spirit burst, since this build buys little spirit resist." },
        { item: "Dispel Magic", why: "When silences and slows keep you from shooting." },
      ],
      weakAgainst: [
        "Spirit casters who burst you from range before your lifesteal kicks in.",
        "Kiting heroes: during Fury Trance you can't dash or use abilities to follow them.",
      ],
      coreItems: ["Fury Trance", "Escalating Resilience", "Bullet Lifesteal", "Berserker", "Mercurial Magnum"],
    },
    {
      id: "barrage-control",
      name: "Wall and Barrage control",
      idea: "A pure spirit build around the wall-and-rockets combo: slow enemies, hold them in place, and shell them.",
      why: [
        "Mystic Slow means every turret and rocket hit slows, so enemies can't walk out of Heavy Barrage.",
        "Arcane Surge gives your next ability more range, duration and spirit power after a dash-jump. Use it before Barrage or the wall.",
        "Lightning Scroll makes Heavy Barrage stun and deal bonus damage, so your ultimate locks the group down by itself.",
      ],
      howToPlay: [
        "Hold your ultimate for the fight. Wall the enemy into a corner or a choke, then Barrage the trapped side.",
        "Dash-jump before your big cast to trigger Arcane Surge.",
        "Turrets are for slowing and setting up. Your kills come from the combo, so don't waste the wall to poke.",
      ],
      skillOrder: ["Spectral Wall", "Mini Turret", "Heavy Barrage", "Medicinal Specter"],
      items: {
        laning: [
          { item: "Extra Charge", why: "Most of this group buys it early: another turret to slow and chip enemies." },
          { item: "Extra Stamina", why: "Stamina to dash-jump into position, and it leads into Arcane Surge." },
          { item: "Arcane Surge", why: "Dash-jump, then cast: bigger range, longer duration and more spirit power on the next ability." },
        ],
        mid: [
          { item: "Mystic Slow", why: "Spirit hits slow targets, so they stay inside your wall and under your rockets." },
          { item: "Mystic Expansion", why: "Imbue it on Heavy Barrage for a wider rocket zone." },
          { item: "Compress Cooldown", why: "Imbue it on Spectral Wall so your setup is ready every fight." },
        ],
        late: [
          { item: "Greater Expansion", why: "Everything bigger: wall, Barrage, Specter and turret range." },
          { item: "Escalating Exposure", why: "Rockets hit many times, and each hit makes the next one hurt more." },
          { item: "Lightning Scroll", why: "Heavy Barrage now stuns. Your ultimate becomes a full lockdown." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers: your rockets and turrets cut their healing." },
        { item: "Mystic Vulnerability", why: "Against spirit resist: lowers it with your first hits." },
        { item: "Unstoppable", why: "When you're stunned before you can cast your combo." },
      ],
      weakAgainst: [
        "Mobile heroes who dash out of the zone before the wall closes.",
        "Divers who reach you while you're slowed during Heavy Barrage.",
      ],
      coreItems: ["Lightning Scroll", "Arcane Surge", "Mystic Slow", "Improved Spirit", "Greater Expansion"],
    },
  ],
  mistakes: [
    {
      mistake: "Placing turrets in the open.",
      why: "They have little health. One enemy can clear them in a second.",
      instead: "Put them on ledges, behind cover, or around corners the enemy has to walk past.",
    },
    {
      mistake: "Fighting away from your turrets.",
      why: "Without the nest, McGinnis is a slow hero with average damage.",
      instead: "Pull the fight back toward your turrets, or set new ones up before you engage.",
    },
    {
      mistake: "Walling your own team apart.",
      why: "A wall in the wrong spot splits your team instead of theirs.",
      instead: "Aim it across the enemy, between their frontline and backline, or behind them to cut their retreat.",
    },
    {
      mistake: "Casting Heavy Barrage on enemies who can walk out.",
      why: "The rockets land on a spot. Free enemies just leave it and you lose a long cooldown.",
      instead: "Trap them first with the wall, a slow or a teammate's stun, then Barrage.",
    },
    {
      mistake: "Standing at the front while Barrage fires.",
      why: "You're slowed during it and easy to dive.",
      instead: "Cast from behind your team or from high ground.",
    },
    {
      mistake: "Dropping Medicinal Specter at the start of a fight.",
      why: "Your team is still at full health, so most of the heal is wasted.",
      instead: "Cast it when allies are hurt, in the spot they're retreating to.",
    },
    {
      mistake: "Spending every turret charge at once in lane.",
      why: "When the enemy dives you, you have nothing to defend with.",
      instead: "Keep one charge for your own feet.",
    },
    {
      mistake: "Buying Arcane Surge and never dash-jumping.",
      why: "Its bonus only applies after a dash-jump.",
      instead: "Make the dash-jump a habit right before each wall or Barrage.",
    },
    {
      mistake: "Arriving late to objectives.",
      why: "Your power is setup time. If the enemy got there first, you fight on their terms.",
      instead: "Leave for the Mid-Boss, Urn or Walker before your team does, and build the nest early.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lash",
        why: "He drops on you from above, over your wall, and Death Slam punishes a team grouped in your zone. Keep a turret near you and spread the nest out.",
      },
      {
        hero: "Seven",
        why: "Lightning Ball rolls through your turrets, and Static Charge stuns you before you can cast. Place turrets out of his line, and keep your combo until his stun is used.",
      },
      {
        hero: "Abrams",
        why: "He breaks the wall with melee and charges straight onto you. Wall him away from your team instead of trying to trap him.",
      },
    ],
    easy: [
      {
        hero: "Shiv",
        why: "He has to come close to kill you. Your wall splits him off and turrets plus slows punish every step.",
      },
      {
        hero: "Ivy",
        why: "Kudzu Connection needs line of sight to her ally. Erupt Spectral Wall between the two to cut the link, then turret whoever is alone.",
      },
    ],
  },
  farming: [
    "Drop a turret at a Haunt camp and shoot alongside it to clear camps quickly, especially with Monster Rounds.",
    "A turret placed on a lane can keep troopers busy while you farm a nearby camp, but don't leave turrets to hold a lane alone against heroes.",
  ],
};
