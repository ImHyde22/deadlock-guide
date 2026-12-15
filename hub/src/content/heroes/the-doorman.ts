import type { HeroGuide } from "../types";

export const theDoorman: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Control where every fight happens: open doors for your team, drag enemies out of position, and send their key hero out of the fight.",
  tldr: [
    "Lane: poke with Call Bell, shoot it to pop it on their feet, and trade while they're slowed and missing shots.",
    "After lane: be your team's travel agent. Doorway turns a long walk into a flank, a gank or a safe exit.",
    "Your trick: Hotel Guest sends the target back to the exact spot they left. Have your team waiting on that spot.",
  ],
  abilities: {
    1: [
      "Shoot your own bell to set it off early. Throw it at their feet and pop it before they walk out of the radius.",
      "The slow and accuracy loss win trades: bell a gun hero right before you fight and they miss half their shots.",
      "With the last upgrade a bell lies around for about half a minute. Leave bells at a chokepoint or a Hotel Guest return spot, then shoot them when someone arrives.",
      "It uses charges, so Extra Charge and Rapid Recharge mean more bells per fight. That's why spirit builds lean on it.",
    ],
    2: [
      "Your best tool is rotation: one door next to your team, one at the fight, and all five arrive at once.",
      "Enemies can use your doors too. Put the exit behind your team, never where it hands them a shortcut to your backline.",
      "Place a door before you go in, so your escape route already exists when the fight turns.",
      "With the second upgrade you get a barrier the first time you walk through. Step through right before a fight for a free shield.",
    ],
    3: [
      "Aim so the cart drags enemies into a wall. The upgrades add wall damage, then a stun on wall impact.",
      "Pull a lone enemy into your team, or drag a diver off your carry.",
      "Alt cast targets allies: carry a teammate out of a bad spot, or deliver your tank into the fight.",
      "The last upgrade cuts the cooldown from 30 to 12 seconds, so late game it's your most frequent pick tool.",
    ],
    4: [
      "Range is short and there's a 1-second channel. Get close from a door, a corner or right after a slow, not across open ground.",
      "Use it at the start of a fight on the enemy carry: your team plays five against four for several seconds.",
      "It also saves allies: send away the diver who's killing your carry.",
      "The guest can walk to the hotel exit to return early. With the upgrades, failing to check out costs more damage, a stun, and puts your ultimate back on a 15-second cooldown.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, close enough to bell any enemy who steps up for a last hit.",
      goal: "Win trades with bell slows and keep your soul lead safe.",
      do: [
        "Shoot your own orbs first, deny theirs when the enemy is slowed and can't contest.",
        "Bell the enemy when they walk in for a trooper, then shoot them while they're slowed.",
        "When an enemy hugs a wall, Luggage Cart them toward your partner for an easy kill.",
      ],
      spike: "Second Call Bell upgrade plus Mystic Burst: each bell explosion now takes a real chunk of health.",
    },
    mid: {
      where: "With your team, between the lanes you want to push.",
      goal: "Create picks and move your team faster than the enemy can react.",
      do: [
        "Before every objective, place a door from your team to it so you arrive together.",
        "Gank side lanes through a door: the enemy sees you leave mid and appear behind them seconds later.",
        "Catch lone farmers with Luggage Cart into a wall, then finish them with bells and gun.",
      ],
      spike: "Doorway maxed around the middle of the game: a barrier on your first trip through and doors placed much farther apart.",
    },
    late: {
      where: "Just behind your frontline, with a door placed toward safety.",
      goal: "Remove the enemy carry from each fight, or stop their divers from reaching yours.",
      do: [
        "Wait for the enemy carry to commit, then Hotel Guest them while their team is mid-engage.",
        "Use doors for a second angle: half your team walks in front, half comes through a door behind them.",
        "After a won fight, door your team straight to the next Walker or the Patron before they respawn.",
      ],
      spike: "Greater Expansion: longer reach on Hotel Guest and Luggage Cart, bigger bells.",
    },
  },
  playstyles: [
    {
      id: "spirit-burst",
      name: "Spirit burst caster",
      idea: "Stack charges, spirit power and cooldowns so every bell, cart and checkout hits hard and comes back fast.",
      why: [
        "Call Bell uses charges, and Rapid Recharge adds charges plus spirit power for charged abilities, so you throw bells nonstop.",
        "Each bell explosion, cart hit and Hotel Guest is one big hit, which is what Mystic Burst and Tankbuster add damage to.",
        "Superior Cooldown brings Hotel Guest and Doorway back sooner, so you shape more fights per minute.",
      ],
      howToPlay: [
        "Fight from mid range. Bells first, then cart the most damaged enemy into a wall.",
        "Look for the target your bells already slowed. That's your Hotel Guest, and they can't run before the channel ends.",
        "You're fragile. Keep a door placed toward safety and walk out the moment you're focused.",
      ],
      skillOrder: ["Luggage Cart", "Doorway", "Call Bell", "Hotel Guest"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Easier orb shots and pokes, and it builds into Opening Rounds if you want more gun later." },
          { item: "Mystic Burst", why: "Bonus damage on your bell explosion. Almost every high-rank spirit Doorman buys it." },
          { item: "Extra Charge", why: "One more bell per fight, and the first step to Rapid Recharge." },
        ],
        mid: [
          { item: "Mystic Expansion", why: "Imbue Hotel Guest for more reach on its short range, or Call Bell for a wider slow." },
          { item: "Rapid Recharge", why: "The build's spike: two more bell charges, faster refills, more spirit power on them." },
          { item: "Improved Spirit", why: "Raw spirit power for every ability, and it upgrades into Boundless Spirit." },
        ],
        late: [
          { item: "Tankbuster", why: "Your biggest hits pass its damage threshold and take a share of a tank's current health." },
          { item: "Greater Expansion", why: "Wider bells and longer reach on cart and Hotel Guest, plus some spirit resist." },
          { item: "Boundless Spirit", why: "The big spirit power finish once the core is done." },
        ],
      },
      situational: [
        { item: "Superior Cooldown", why: "Buy it before Boundless Spirit when your team needs Hotel Guest every fight more than extra damage." },
        { item: "Spirit Burn", why: "Late, against healers and tanks: a full bell and cart combo sets them burning and cuts their healing." },
        { item: "Fortitude", why: "If you keep getting poked out of fights, this regen keeps you topped up between them." },
      ],
      weakAgainst: [
        "Spirit resist and Spellbreaker on the enemy frontline.",
        "Divers who reach you before your bells and cart are ready.",
      ],
      coreItems: ["Rapid Recharge", "Improved Spirit", "Tankbuster", "Superior Cooldown", "Boundless Spirit"],
    },
    {
      id: "lockdown",
      name: "Lockdown controller",
      idea: "Trade damage for crowd control and a second life, so you can walk close enough to Hotel Guest anyone and survive it.",
      why: [
        "Hotel Guest needs you within a few meters. Cheat Death lets you survive standing that close to the enemy team.",
        "Vortex Web clumps enemies together, then one Luggage Cart through the clump drags them all into a wall.",
        "Slowing Hex silences dashes and movement abilities, so the target can't escape your 1-second channel.",
      ],
      howToPlay: [
        "Hunt the hero who decides fights, not the lowest one. Hex them, step in, send them to the hotel.",
        "Throw Vortex Web on the enemy's frontline right as your team engages, then cart the group.",
        "Play forward. This build is meant to be in the middle of fights, so walk in with your tank, not behind your carry.",
      ],
      skillOrder: ["Luggage Cart", "Doorway", "Call Bell", "Hotel Guest"],
      items: {
        laning: [
          { item: "Extra Charge", why: "More bells in lane. Most of this group buys it first." },
          { item: "Mystic Burst", why: "Keeps your bell poke strong while the rest of the build goes into control." },
          { item: "Sprint Boots", why: "Faster rotations between doors, and it builds into Trophy Collector." },
        ],
        mid: [
          { item: "Slowing Hex", why: "Stops dashes during your Hotel Guest channel. The key mid-game buy here." },
          { item: "Fortitude", why: "Health and regen so you can stand in front without backing after every trade." },
          { item: "Vortex Web", why: "Pulls a whole group together for your cart and your team's damage." },
        ],
        late: [
          { item: "Cheat Death", why: "Lets you survive diving in for Hotel Guest. The enemy has to kill you twice." },
          { item: "Greater Expansion", why: "Longer Hotel Guest and cart range, and wider Vortex Web." },
          { item: "Compress Cooldown", why: "Imbue Hotel Guest so the hero-removing button comes back sooner." },
        ],
      },
      situational: [
        { item: "Trophy Collector", why: "Upgrade Sprint Boots into it when you're getting many assists: more souls, sprint and ability range." },
        { item: "Transcendent Cooldown", why: "Very late, when rich: every ability and your Hex and Web come back faster." },
      ],
      weakAgainst: [
        "Debuff Reducer and Unstoppable effects that cut your slows and stuns short.",
        "Teams that burst you twice: Cheat Death has a long cooldown.",
      ],
      coreItems: ["Cheat Death", "Vortex Web", "Slowing Hex", "Trophy Collector", "Compress Cooldown"],
    },
    {
      id: "hybrid-gun",
      name: "Hybrid gunner",
      idea: "Shoot more and cast less: gun items that work while you're healthy, plus enough health and reach to get Hotel Guest off.",
      why: [
        "Battle Vest and Hollow Point both pay out while you're above 65% health, and Doorway's barrier soaks hits so you stay there.",
        "Warp Stone teleports you straight into Hotel Guest range, with bullet resist as you arrive.",
        "Kinetic Dash reloads you with bonus ammo and fire rate on a dash-jump, so you win trades without spending abilities.",
      ],
      howToPlay: [
        "Trade with your gun first. Bells and carts are setup, not your main damage.",
        "Stay healthy before a fight: back off for Fortitude's regen instead of entering a fight at half health.",
        "Warp Stone in, Hotel Guest the carry, then shoot whoever their team leaves exposed.",
      ],
      skillOrder: ["Luggage Cart", "Doorway", "Call Bell", "Hotel Guest"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals off your poke, so you stay above the health line your other items need." },
          { item: "Battle Vest", why: "Bullet resist plus damage and fire rate while healthy. Nine in ten of this group buy it." },
          { item: "Opening Rounds", why: "Extra gun damage on healthy enemies, which is who you trade with in lane." },
        ],
        mid: [
          { item: "Kinetic Dash", why: "A dash-jump gives fire rate and ammo: your trade starter." },
          { item: "Fortitude", why: "Regen between fights keeps Battle Vest and Hollow Point turned on." },
          { item: "Mystic Expansion", why: "Imbue Hotel Guest for a bit more reach on its short range." },
        ],
        late: [
          { item: "Hollow Point", why: "More gun damage and bullet resist shred while healthy, the build's main damage item." },
          { item: "Warp Stone", why: "Teleport into Hotel Guest range, or away from a dive." },
          { item: "Greater Expansion", why: "More range on every ability so you can cast from where you shoot." },
        ],
      },
      situational: [
        { item: "Close Quarters", why: "If your fights are mostly up close, swap Opening Rounds for it early." },
        { item: "Slowing Hex", why: "Against dash-heavy heroes who escape before you can shoot them down." },
      ],
      weakAgainst: [
        "Poke that keeps you under 65% health, which turns off your damage items.",
        "Bullet resist items and Metal Skin on the enemy carry.",
      ],
      coreItems: ["Hollow Point", "Kinetic Dash", "Battle Vest", "Warp Stone", "Opening Rounds"],
    },
  ],
  mistakes: [
    {
      mistake: "Sending a tank or a support to the hotel.",
      why: "Your ultimate has a long cooldown. Removing a low-damage hero barely changes the fight.",
      instead: "Save it for the carry, or for the diver who's on your carry right now.",
    },
    {
      mistake: "Hotel Guest on an enemy your team is about to kill.",
      why: "They vanish from your team's guns for several seconds, then come back.",
      instead: "Finish low enemies with bells and gun. Use the ultimate on a healthy threat.",
    },
    {
      mistake: "Walking away from the spot after a Hotel Guest.",
      why: "The guest returns exactly where they left, and nobody is there to punish it.",
      instead: "Ping the spot, stand on it with your team, and leave a bell there.",
    },
    {
      mistake: "Channeling Hotel Guest in front of the whole enemy team.",
      why: "The range is short and the channel lasts a second. You get stunned or killed before it lands.",
      instead: "Come from a door, a corner or Warp Stone, after their stuns have been used.",
    },
    {
      mistake: "Placing door exits where enemies can use them.",
      why: "Enemies can walk through too, and a door into your backline is a free dive for them.",
      instead: "Put the exit behind your own team, and avoid leaving doors open after you lose a fight.",
    },
    {
      mistake: "Throwing Call Bell and forgetting it.",
      why: "The fuse is long enough for enemies to walk out, so you lose the slow and the explosion.",
      instead: "Shoot the bell the moment the target is inside the radius.",
    },
    {
      mistake: "Sending Luggage Cart across open ground.",
      why: "With no wall to hit, you lose the wall damage and stun from the upgrades.",
      instead: "Line up the cart so the enemy ends against a wall, ideally near your team.",
    },
    {
      mistake: "Using Doorway only for yourself.",
      why: "A door your team doesn't know about is a 45-second cooldown spent on a walk.",
      instead: "Ping both doors and call where they lead before every rotation and objective.",
    },
    {
      mistake: "Forgetting Luggage Cart works on allies.",
      why: "Teammates die out of position when one cart could have pulled them to safety.",
      instead: "Watch your carry's health and alt cast the cart to drag them out when they're caught.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lash",
        why: "He grapples onto you from above and Death Slam catches you before you can channel. Keep a door toward safety, and Hotel Guest him the moment he lands next to you.",
      },
      {
        hero: "Seven",
        why: "He out-ranges your bells and Static Charge stuns you during your Hotel Guest channel. Approach through doors or around corners, and break line of sight during Storm Cloud.",
      },
      {
        hero: "Dynamo",
        why: "Singularity punishes you for standing close, which Hotel Guest needs. Wait until he's used it, and send him away when he starts Rejuvenating Aurora so his team loses the heal.",
      },
    ],
    easy: [
      {
        hero: "Venator",
        why: "His burst needs him close and landing crossbow stakes. Bell him for the accuracy loss, and Hotel Guest him during Ira Domini to waste his ultimate.",
      },
      {
        hero: "Grey Talon",
        why: "He sits far back with little escape once Rain of Arrows is used. Door a teammate behind him, or cart him into your team.",
      },
    ],
  },
};
