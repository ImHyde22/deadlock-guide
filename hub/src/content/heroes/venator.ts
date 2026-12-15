import type { HeroGuide } from "../types";

export const venator: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hunt one hero at a time: pin them with traps and wall stuns, then finish them with three crossbow stakes.",
  tldr: [
    "Lane: trade at close range, heal with Restorative Shot, and Gutshot enemies who stand near a wall.",
    "After lane: grab Cultist Sacrifice, then gank side lanes while its buff lasts.",
    "Your trick: Ira Domini's last stake executes low enemies. Trap or stun the target first so no stake misses.",
  ],
  abilities: {
    1: [
      "It bounces before it explodes. Bank it off a wall or the floor to land it behind cover.",
      "A burning enemy hurts their own teammates nearby, so throw it into a group, not at a lone target.",
      "It cuts healing on whoever burns. Land it on a healer or lifesteal hero before you commit.",
      "Maxed last: the early points do more in Gutshot and Ira Domini.",
    ],
    2: [
      "Position so the enemy is between you and a wall. Near a wall, the push becomes a stun with bonus damage.",
      "It's also your peel: blast a diver away from you or off your carry.",
      "With the last upgrade, a wall stun blesses your next heavy melee. Stun, step in, heavy melee.",
      "The second upgrade halves the cooldown, which is why it's maxed second.",
    ],
    3: [
      "It arms in half a second. Kick it under an enemy mid-fight, not only as a ward.",
      "Drop one on your escape path when you retreat. Whoever chases you gets rooted and revealed.",
      "The last upgrade adds a third trap and makes revealed enemies take more damage from you. Trap before you ult.",
    ],
    4: [
      "You have 15 seconds to fire three stakes. Don't rush them: aim each one.",
      "Open with a trap or a wall stun. A rooted or stunned target can't dodge the stakes.",
      "Hold the last, blessed stake for a target who's already low, so the execute lands.",
      "Max it first: the second upgrade cuts the cooldown and adds damage, the last one blesses every stake.",
    ],
  },
  phases: {
    laning: {
      where: "Close to the enemy hero, near the walls at the side of the lane.",
      goal: "Win short trades and take the lane's first kill.",
      do: [
        "Shoot your own orbs first. Your gun keeps its damage out to mid range, so contest theirs too.",
        "Trade when Restorative Shot is ready: one bullet on a hero heals you more than one on a trooper.",
        "Walk the enemy toward a wall before you Gutshot, then follow the stun with gun and heavy melee.",
      ],
      spike: "Ira Domini unlocked: three stakes can kill a laner who's already at half health.",
    },
    mid: {
      where: "Side lanes and the jungle next to them, close to where enemies farm alone.",
      goal: "Turn the Cultist Sacrifice buff into kills, then kills into objectives.",
      do: [
        "Use Cultist Sacrifice on the biggest camp monster nearby: the bonus souls scale with its value.",
        "Fight while the buff lasts. It runs out long before the item comes back.",
        "Set traps on the path an enemy will flee along before you start the gank.",
      ],
      spike: "Cultist Sacrifice around 9 minutes, then Warp Stone to close distance.",
    },
    late: {
      where: "Just behind your frontline, close enough to reach their carry in one move.",
      goal: "Delete one key enemy per fight with Ira Domini.",
      do: [
        "Wait for the enemy's big stun or Metal Skin to be used before you start shooting stakes.",
        "Pick the target your team is already focusing, so the blessed stake executes.",
        "Between fights, keep traps on the entrances to your objective so flankers get rooted.",
      ],
      spike: "Spirit Resilience: the most common late buy in every high-rank Venator build, because spirit burst is what kills you.",
    },
  },
  playstyles: [
    {
      id: "chaser",
      name: "Melee chaser",
      idea: "Stick to one target with slows and teleports, stun them on a wall, and finish with blessed heavy melee and stakes.",
      why: [
        "Gutshot's last upgrade blesses your heavy melee after a wall stun, and Melee Charge makes that hit stronger and longer-reaching.",
        "Slowing Bullets and Weighted Shots slow anyone you shoot, so nobody walks out of trap and Gutshot range.",
        "Enduring Speed and Warp Stone keep you on top of the target even when they slow you back.",
      ],
      howToPlay: [
        "Pick one hero and chase them through the fight. Ignore the tank.",
        "Warp Stone in, Gutshot them into the nearest wall, heavy melee, then stakes.",
        "Look for heroes who escape by running, not by teleporting. Your slows beat runners.",
      ],
      skillOrder: ["Ira Domini", "Gutshot", "Hex-Lined Snap Trap", "Consecrating Grenade"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals off one bullet every few seconds. Almost every Venator starts with it." },
          { item: "Close Quarters", why: "More gun damage up close, where Gutshot and your traps already put you." },
          { item: "Melee Charge", why: "A bigger, longer heavy melee to follow every wall stun." },
        ],
        mid: [
          { item: "Warp Stone", why: "Teleport into Gutshot range with bullet resist. Most of this group buys it by 11 minutes." },
          { item: "Enduring Speed", why: "Move speed and slow resist, so their slows don't end your chase." },
          { item: "Weighted Shots", why: "Big gun damage plus a slow that builds as you shoot. Upgrade it from Slowing Bullets." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Extra spirit resist when you're low, right when casters try to finish you." },
          { item: "Silencer", why: "Your bullets build to a silence, so your chase target can't cast their escape." },
        ],
      },
      situational: [
        { item: "Cultist Sacrifice", why: "Buy it in lane when the lane is calm: the souls and long buff speed up the whole build." },
        { item: "Debuff Reducer", why: "Against heavy crowd control that stops your chase." },
      ],
      weakAgainst: [
        "Teleport escapes that leave your slows behind.",
        "Open maps with no walls, where Gutshot is only a push.",
      ],
      coreItems: ["Melee Charge", "Enduring Speed", "Warp Stone", "Slowing Bullets", "Weighted Shots"],
    },
    {
      id: "durable-gunner",
      name: "Durable gunner",
      idea: "Stack health and regen so you stay above 65% health, where your gun items deal their bonus damage.",
      why: [
        "Battle Vest and Hollow Point both deal extra damage while you're healthy, and Fortitude's regen keeps you there between fights.",
        "Weakening Headshot lowers bullet resist, so your stakes and gun hit harder on whoever you headshot first.",
        "Siphon Bullets steals max health from everyone you shoot, so long fights tilt your way.",
      ],
      howToPlay: [
        "Fight in short bursts, step out for regen, then go again at high health.",
        "Aim for heads before you ult. A shredded target takes much more from each stake.",
        "You can stand in front with your tank. This build is the hardest Venator to burst.",
      ],
      skillOrder: ["Ira Domini", "Gutshot", "Hex-Lined Snap Trap", "Consecrating Grenade"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Healing on demand keeps you above the health line your other items need." },
          { item: "Battle Vest", why: "Bullet resist plus damage and fire rate while healthy. Nine in ten of this group buy it." },
          { item: "Monster Rounds", why: "Faster, safer trooper and camp farm, and it builds into Cultist Sacrifice." },
        ],
        mid: [
          { item: "Weakening Headshot", why: "A headshot lowers bullet resist, which every stake then benefits from." },
          { item: "Fortitude", why: "Health and regen between fights. The core of this build." },
          { item: "Hollow Point", why: "More gun damage and resist shred while you're healthy." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Covers your weak side: spirit burst is what kills a tanky gun hero." },
          { item: "Debuff Reducer", why: "Shorter stuns and slows, so you're in the fight longer." },
          { item: "Siphon Bullets", why: "Steals enemy max health with every bullet, perfect for long frontline fights." },
        ],
      },
      situational: [
        { item: "Fleetfoot", why: "If you keep getting kited: you move at full speed while shooting." },
        { item: "Weighted Shots", why: "Against slippery carries who walk out of your range." },
      ],
      weakAgainst: [
        "Constant poke that keeps you under 65% health.",
        "Anti-heal, which cuts Restorative Shot and Fortitude's regen.",
      ],
      coreItems: ["Hollow Point", "Weakening Headshot", "Siphon Bullets", "Debuff Reducer", "Fortitude"],
    },
    {
      id: "sustained-fire",
      name: "Sustained fire carry",
      idea: "Build ammo, fire rate and lifesteal so your main gun wins long trades on its own, with Ira Domini as the finisher.",
      why: [
        "Titanic Magazine and Swift Striker keep your fast-firing gun shooting longer between reloads.",
        "Bullet Lifesteal turns that steady fire into healing, so you survive trades without backing.",
        "Berserker grows your damage as you get hit, which suits a hero who fights up close.",
      ],
      howToPlay: [
        "Shoot first, cast second. Gutshot and traps set up your gun, not the other way round.",
        "Play long fights: a full magazine with lifesteal outlasts a hero who spent everything in one burst.",
        "Bring out Ira Domini when the target is under half health, so the stakes finish what the gun started.",
      ],
      skillOrder: ["Ira Domini", "Gutshot", "Hex-Lined Snap Trap", "Consecrating Grenade"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Your sustain until lifesteal comes online." },
          { item: "Monster Rounds", why: "Clears troopers and camps quickly to fund the gun items." },
          { item: "Extended Magazine", why: "More bullets per reload, and it builds into Titanic Magazine." },
        ],
        mid: [
          { item: "Swift Striker", why: "A big fire rate boost for a gun that already fires fast." },
          { item: "Titanic Magazine", why: "Double ammo, so you finish fights without reloading." },
          { item: "Bullet Lifesteal", why: "Heals off every bullet, the reason you can stay in long trades." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Survive spirit burst once your gun items are done." },
          { item: "Silencer", why: "Your sustained fire builds a silence fast on whoever you focus." },
        ],
      },
      situational: [
        { item: "Berserker", why: "When you're often the one being shot first: every hit you take adds gun damage." },
        { item: "Fleetfoot", why: "Against kiting heroes: no slowdown while shooting, and slow resist." },
      ],
      weakAgainst: [
        "Disarms and bullet immunity, since all your damage is gun damage.",
        "Short, explosive fights that end before your lifesteal matters.",
      ],
      coreItems: ["Titanic Magazine", "Swift Striker", "Berserker", "Bullet Lifesteal"],
    },
  ],
  mistakes: [
    {
      mistake: "Gutshot in the open.",
      why: "Without a wall it's only a push, and it shoves the enemy out of your range.",
      instead: "Wait until they're near a wall, or use it only to peel a diver off you.",
    },
    {
      mistake: "Firing all three stakes as fast as you can.",
      why: "Each stake is huge damage, and a missed stake is wasted ultimate.",
      instead: "Take your time inside the 15 seconds. Aim each stake, ideally at a rooted target.",
    },
    {
      mistake: "Wasting the blessed stake on a healthy target.",
      why: "Its execute only works on low enemies.",
      instead: "Use the first two stakes to bring a target down, then finish with the third.",
    },
    {
      mistake: "Starting Ira Domini into Metal Skin or a damage-blocking shield.",
      why: "Your stakes are weapon damage. Bullet immunity and barriers soak your whole ultimate.",
      instead: "Wait the active out, or switch to a target who has no defensive up.",
    },
    {
      mistake: "Using traps only as wards far from the fight.",
      why: "They arm in half a second, and in a fight a root is a guaranteed stake hit.",
      instead: "Keep a charge for the fight and kick it straight under your target.",
    },
    {
      mistake: "Fighting from long range.",
      why: "Gutshot, traps and your gun's best damage all work up close. At range you have half a kit.",
      instead: "Close the gap with Warp Stone or a flank before you start shooting.",
    },
    {
      mistake: "Using Cultist Sacrifice on a small trooper.",
      why: "The bonus souls are a share of the target's value, and the cooldown is long.",
      instead: "Use it on the biggest camp monster you can reach.",
    },
    {
      mistake: "Throwing Consecrating Grenade at a lone hero.",
      why: "The burn's extra damage hits the burning enemy's teammates, so alone it's a weak poke.",
      instead: "Throw it at a group, or on a healer you want to cut down.",
    },
    {
      mistake: "Skipping spirit resist.",
      why: "Your health pool is built for bullets. Casters like Lady Geist and Celeste burst you through it.",
      instead: "Get Spirit Resilience by the 20-minute mark, earlier against two spirit heroes.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Celeste",
        why: "Dazzling Trick's prism blocks your close-range burst, and breaking it silences you. Shoot her when the prism is down, and save stakes for after.",
      },
      {
        hero: "Lady Geist",
        why: "Her damage is all spirit and Life Drain heals her through your trades. Land Consecrating Grenade to cut her healing, and buy Spirit Resilience early.",
      },
      {
        hero: "Mo & Krill",
        why: "Sand Blast disarms you, and all your damage is gun damage. Keep a trap between you and his Burrow path, and fight him after Sand Blast is used.",
      },
    ],
    easy: [
      {
        hero: "Wraith",
        why: "She fights at your range with a fragile body. Trap the spot she'll land after Project Mind, then stake her.",
      },
      {
        hero: "Vyper",
        why: "Fragile, and her escape is sliding along the ground. A Snap Trap on her path roots her for all three stakes.",
      },
    ],
  },
};
