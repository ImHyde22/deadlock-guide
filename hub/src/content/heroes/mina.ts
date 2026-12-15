import type { HeroGuide } from "../types";

export const mina: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Poke from range, jump in to finish wounded heroes with Rake, and fly out before anyone can hit back.",
  tldr: [
    "Lane: shoot enemy heroes to trigger Love Bites, and use Rake on low troopers to heal.",
    "After lane: flank lone heroes, burst them with Sanguine Retreat into Rake, then recast Retreat to escape.",
    "Your trick: every Love Bites proc on a hero adds bats to Nox Nostra for the rest of the game. Bite heroes early and often.",
  ],
  abilities: {
    1: [
      "Its description is missing on this page: it hits up to six enemies in a cone in front of you, adds part of each hero's missing health as damage, and heals you for every kill.",
      "It's a finisher. Poke the target down with your gun first, then Rake when they're low for the biggest hit.",
      "Swipe a wave of low troopers to heal off the kills. It's your sustain in lane.",
      "Maxed first: the second upgrade halves its cooldown and adds healing per kill.",
    ],
    2: [
      "You're untargetable while you fly. Use it to dodge a big targeted ability, not just to move.",
      "You can recast it within a few seconds. Fly in, Rake, then recast to fly back out.",
      "The first upgrade gives fire rate and extra bullets on cast. Retreat, then shoot.",
      "Never spend both casts to go in. Your second cast is your only way out.",
    ],
    3: [
      "Passive. Headshots build the bite faster than body shots, and ability hits build it too.",
      "Each target has its own bite cooldown, so spreading damage over several heroes means more bites.",
      "Bites on heroes permanently add bats to Nox Nostra, up to a cap. That's the reason to trade often in lane.",
    ],
    4: [
      "Cast it at the start of a fight to silence their casters before they use their abilities.",
      "Bats fly out in front of you and seek targets. Aim at the group, not at one hero far away.",
      "The more Love Bites you've landed on heroes, the more bats it releases. It grows with every hero you bite.",
      "The second upgrade cuts its long cooldown a lot, so you get it for almost every big fight.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, at the edge of your gun's range.",
      goal: "Win the lane on poke and Love Bites, without ever taking a long trade.",
      do: [
        "Shoot enemy heroes whenever it's safe. Every bite chips them and grows your ultimate.",
        "Last-hit with your gun and save Rake for a group of low troopers or a wounded enemy.",
        "Back off the moment a brawler walks toward you. You have the lowest base health of any hero.",
      ],
      spike: "Quicksilver Reload plus Rake's second upgrade: Retreat in, Rake, and a full magazine is now a real kill threat.",
    },
    mid: {
      where: "On the flank of a fight, or in a side lane with an escape route behind you.",
      goal: "Pick off heroes who are alone or already hurt, and never be the one caught alone.",
      do: [
        "Wait for a teammate or the enemy's own mistakes to make someone low, then jump in for the Rake.",
        "Pick up Stamina Mastery. Extra air dashes keep you alive between Retreat cooldowns.",
        "Take boxes and small camps on the way between fights. Your farm matters more than most.",
      ],
      spike: "Stamina Mastery and Tankbuster, both by about minute 15.",
    },
    late: {
      where: "Behind your frontline, off to the side, with cover between you and their carry.",
      goal: "Open with Nox Nostra on the group, then finish whoever drops low.",
      do: [
        "Let your tank start the fight. Cast Nox Nostra once the enemy is committed and grouped.",
        "Hunt the heroes your team has already hurt. Rake does its best work on low targets.",
        "Keep a survival item ready, and leave the fight as soon as their divers look at you.",
      ],
      spike: "Boundless Spirit plus a save item like Ethereal Shift: big burst, and a way to survive the response.",
    },
  },
  playstyles: [
    {
      id: "cooldown-burst",
      name: "Spirit burst with cooldowns",
      idea: "Stack spirit power and cooldown reduction so Rake, Retreat and Nox Nostra come back for every fight.",
      why: [
        "Rake is your main damage and your heal, so every second off its cooldown is more of both.",
        "Spirit Burn is easy to trigger with Rake plus Love Bites, and its burn cuts healing on the target.",
        "Greater Expansion widens Rake's cone and lengthens Nox Nostra's reach, so you hit more heroes from further away.",
      ],
      howToPlay: [
        "Fight in short bursts: Retreat in, Rake, Retreat out, and wait a few seconds for the next Rake.",
        "Use Compress Cooldown on Rake so it's ready again before the enemy recovers.",
        "Keep Dispel Magic for slows and silences that would trap you after you jump in.",
      ],
      skillOrder: ["Rake", "Sanguine Retreat", "Nox Nostra", "Love Bites"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Every high-rank Mina starts with it: more damage on Rake and every Love Bite." },
          { item: "Mystic Burst", why: "Rake hits hard enough to trigger it, so your finisher hits even harder." },
          { item: "Quicksilver Reload", why: "Imbue it on Rake: bonus damage, and your small magazine refills as you swipe." },
        ],
        mid: [
          { item: "Stamina Mastery", why: "Extra air jumps and dashes. Nine in ten of these Minas buy it, because escape is everything." },
          { item: "Dispel Magic", why: "Cleanses the slow or silence that would trap you after a dive." },
          { item: "Tankbuster", why: "Rake passes its damage threshold, so each swipe adds a chunk of the target's health." },
        ],
        late: [
          { item: "Boundless Spirit", why: "Raw spirit power and health for a hero who needs both." },
          { item: "Spirit Burn", why: "A full combo triggers it, and the burn stops their healer from saving the target." },
          { item: "Superior Cooldown", why: "The signature item of this build: Rake, Retreat and Nox Nostra all back sooner." },
          { item: "Greater Expansion", why: "A wider Rake and longer Nox Nostra range." },
        ],
      },
      situational: [
        { item: "Compress Cooldown", why: "Imbue it on Rake when you want more swipes before Superior Cooldown." },
        { item: "Ethereal Shift", why: "Late, against divers: a few seconds of invulnerability after you jump in." },
        { item: "Cheat Death", why: "When their team bursts you before you can get out." },
      ],
      weakAgainst: [
        "Crowd control that lands before you can Retreat out.",
        "Teams that stay grouped and never leave a lone target.",
      ],
      coreItems: ["Superior Cooldown", "Compress Cooldown", "Greater Expansion", "Boundless Spirit", "Spirit Burn"],
    },
    {
      id: "shred-burst",
      name: "Spirit shred burst",
      idea: "The same opening, but your gun lowers spirit resist first, so every Rake and bite hits harder on one target.",
      why: [
        "Spirit Shredder and Spirit Rend apply through your bullets, and Mina shoots between every cast anyway.",
        "Spirit Rend also gives spirit lifesteal against the target, which adds sustain to the lowest-health hero in the game.",
        "Love Bites rewards headshots, and Spirit Rend lowers spirit resist further on headshots. Aim high.",
      ],
      howToPlay: [
        "Shoot first, Rake second. Your bullets set up the debuff that makes the burst kill.",
        "Focus one target per fight. Shred is strongest when it stacks on a single hero.",
        "Pick a save item early. High-rank builds take one of the cheap barriers every game.",
      ],
      skillOrder: ["Rake", "Sanguine Retreat", "Nox Nostra", "Love Bites"],
      items: {
        laning: [
          { item: "Improved Spirit", why: "Bought before minute 6 by almost every Mina: raw power for Rake." },
          { item: "Mystic Expansion", why: "Imbue it on Rake for a longer reach, so you can swipe from safer range." },
          { item: "Extra Stamina", why: "One more dash to dodge or escape. It builds into Stamina Mastery." },
        ],
        mid: [
          { item: "Spirit Shredder", why: "Your bullets cut spirit resist, and you and your team gain spirit lifesteal on the target." },
          { item: "Stamina Mastery", why: "Your extra mobility between Retreats." },
          { item: "Tankbuster", why: "Bonus damage on every big Rake, and it ignores spirit resist." },
        ],
        late: [
          { item: "Spirit Rend", why: "The upgrade of Spirit Shredder: more resist loss, and more again on headshots." },
          { item: "Spirit Burn", why: "Burst plus a burn that cuts healing. Two in three of these Minas buy it." },
          { item: "Boundless Spirit", why: "More spirit power and health once your shred is in place." },
        ],
      },
      situational: [
        { item: "Reactive Barrier", why: "Against stuns and silences: a barrier the moment you're locked down." },
        { item: "Weapon Shielding", why: "Against gun carries who focus you." },
        { item: "Spirit Shielding", why: "Against spirit burst heroes who one-shot you." },
      ],
      weakAgainst: [
        "Tanks who soak your burst: shred helps, but you still can't kill them alone.",
        "Long fights where you have to stay in range to keep the debuff up.",
      ],
      coreItems: ["Spirit Rend", "Spirit Shredder", "Tankbuster", "Stamina Mastery"],
    },
    {
      id: "bite-gunner",
      name: "Love Bites gunner",
      idea: "A hybrid that adds fire rate and bleed: more bullets means more Love Bites damage and more bites per fight.",
      why: [
        "Love Bites adds spirit damage to every bullet, so fire rate items raise both your gun damage and your bite rate.",
        "Toxic Bullets adds a bleed and cuts healing, so lifesteal and healers can't undo your poke.",
        "Quicksilver Reload and Sanguine Retreat both refill your small magazine, so you keep shooting through a fight.",
      ],
      howToPlay: [
        "Stay at gun range longer than the other builds. Your bullets are your damage here, Rake is the finish.",
        "Shoot every enemy hero you can reach. More heroes bitten means more bites per fight and a bigger ultimate.",
        "This version asks for steady aim at range. If you're new to Mina, learn the spirit builds first.",
      ],
      skillOrder: ["Rake", "Sanguine Retreat", "Nox Nostra", "Love Bites"],
      items: {
        laning: [
          { item: "Extra Spirit", why: "Still the first buy: Rake and Love Bites both scale with spirit power." },
          { item: "Mystic Burst", why: "Extra damage on your Rake finisher." },
          { item: "Quicksilver Reload", why: "A reload and fire rate boost when you cast. Your 12-bullet magazine needs it." },
        ],
        mid: [
          { item: "Dispel Magic", why: "The most common mid buy in this group: cleanses slows so you can keep shooting." },
          { item: "Swift Striker", why: "Big fire rate boost: more bullets, more Love Bites damage." },
          { item: "Tankbuster", why: "Keeps your Rake finisher strong, even with fewer spirit items." },
        ],
        late: [
          { item: "Toxic Bullets", why: "A bleed and anti-heal on everything you shoot." },
          { item: "Boundless Spirit", why: "More spirit power for Rake and the per-bullet bite damage." },
          { item: "Spirit Burn", why: "Your mix of bullets and Rake reaches its damage threshold fast." },
        ],
      },
      situational: [
        { item: "Grit", why: "Early against a lane bully: a cheap barrier on demand." },
        { item: "Rapid Rounds", why: "A cheap fire rate step if Swift Striker is too far away." },
      ],
      weakAgainst: [
        "Bullet resist and tanks: your gun is not strong enough to beat them.",
        "Divers: you must stay in range longer, and you have the least health of any hero.",
      ],
      coreItems: ["Swift Striker", "Toxic Bullets", "Dispel Magic", "Quicksilver Reload"],
    },
  ],
  mistakes: [
    {
      mistake: "Using both Sanguine Retreat casts to go in.",
      why: "Your escape is gone and you have the lowest health in the game.",
      instead: "Go in with the first cast and keep the recast to fly out.",
    },
    {
      mistake: "Opening with Rake on a full-health hero.",
      why: "Part of its damage is based on missing health, so it's weakest on healthy targets.",
      instead: "Poke them down with gun and bites first, then Rake to finish.",
    },
    {
      mistake: "Farming troopers all lane instead of shooting heroes.",
      why: "Only bites on heroes add bats to Nox Nostra. A passive lane means a weak ultimate all game.",
      instead: "Trade with enemy heroes whenever it's safe. Headshots build bites fastest.",
    },
    {
      mistake: "Casting Nox Nostra at one hero far away.",
      why: "Most bats have nothing to hit, and its long cooldown is wasted.",
      instead: "Cast it at the group when the fight starts, to silence as many as possible.",
    },
    {
      mistake: "Trading up close with brawlers.",
      why: "You lose any long fight at short range.",
      instead: "Stay at gun range and only go in to finish a low target.",
    },
    {
      mistake: "Skipping defensive items.",
      why: "One stun or burst combo kills you before you can react.",
      instead: "Buy at least one barrier item (Reactive Barrier, Weapon Shielding or Spirit Shielding) and Dispel Magic by mid game.",
    },
    {
      mistake: "Running dry in the middle of a fight.",
      why: "Mina's magazine holds only 12 bullets.",
      instead: "Reload behind cover before you engage, and cast Retreat or your Quicksilver ability to refill.",
    },
    {
      mistake: "Walking back to base after every trade.",
      why: "You lose waves and souls, and Rake can heal you on the spot.",
      instead: "Swipe a low trooper wave or a small camp with Rake to heal, then return.",
    },
    {
      mistake: "Diving into enemies who hold crowd control.",
      why: "Slowing Hex, Knockdown or a silence stops your escape, and you die before it ends.",
      instead: "Watch for their key stun or slow to be used, then go.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Vyper",
        why: "Her stacking dagger slows stop your escape, and Lethal Venom hits harder the lower you are. Stay at max range and buy Dispel Magic early.",
      },
      {
        hero: "Lady Geist",
        why: "If you burst her low without killing her, Soul Exchange swaps her health for yours. Only commit when one combo finishes her.",
      },
      {
        hero: "Lash",
        why: "He dives you from above and his combo kills you outright. Keep Sanguine Retreat ready for his landing, not for your own engage.",
      },
    ],
    easy: [
      {
        hero: "Venator",
        why: "His shotgun knockback stuns only near walls. Fight him in open space and poke him from beyond shotgun range.",
      },
      {
        hero: "Mo & Krill",
        why: "He has to get close to hurt you. Poke him from range, Rake when he's low, and fly away when he burrows toward you.",
      },
    ],
  },
  farming: [
    "Rake heals you for each kill, so swiping a small camp or a low trooper wave between trades keeps you in lane without going home.",
  ],
};
