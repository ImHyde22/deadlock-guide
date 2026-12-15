import type { HeroGuide } from "../types";

export const holliday: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Control space with explosive kegs and headshots, then lasso a key enemy into your team.",
  tldr: [
    "Lane: throw Powder Kegs at enemies near the wave and shoot them to blow them up on time. Land headshots for Crackshot.",
    "After lane: fight from range and use Bounce Pad to take high ground or reposition your team.",
    "Your trick: shoot your own keg to detonate it right when an enemy walks over it. Stack two or three for a burn that adds up.",
  ],
  abilities: {
    1: [
      "The knockup leaves enemies hanging in the air on a predictable path: the easiest moment for a Crackshot headshot.",
      "One keg's blast sets off kegs next to it, so a single shot can chain a whole pile.",
      "Alt-cast drops a keg in front of you. Use it to block a diver's path, then shoot it as they arrive.",
      "You can kick a keg with melee to move it, and kegs launched off a Bounce Pad fly a long way.",
    ],
    2: [
      "The pad stays on the ground for a while, so you can use it again on the way back, and allies can follow you up it.",
      "You deal damage around you when you land. Bounce into a group, then shoot.",
      "Bouncing while Spirit Lasso is active makes the lasso last longer. Lasso, then hit the pad to drag them further.",
      "The last upgrade stuns where you land, which turns it into an engage tool.",
    ],
    3: [
      "It only triggers on headshots, and only when off cooldown. Aim the first shot of every trade at the head.",
      "It ignores range falloff, so it hits just as hard from far away.",
      "Its cooldown halves when you hit troopers and camps, so headshot NPCs while waiting for a hero to show.",
      "The fading slow sets up your next keg or a teammate's follow-up.",
    ],
    4: [
      "It pulls and stuns, and can catch extra enemies standing close to the first one. Throw it at a tight group.",
      "There's a short wind-up. Throw it at a target who is busy, not one who is dodging.",
      "Pull enemies into your team or into a pile of kegs, not toward yourself when you're alone.",
      "Unstoppable makes the target immune. Check for it before you throw.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, at a range where you can still aim for heads.",
      goal: "Poke the enemy duo down with kegs and headshots, then force them off the wave.",
      do: [
        "Throw a keg wherever the enemy goes for last hits, and shoot it when they arrive.",
        "Use kegs to clear the wave quickly, then poke while the enemy is still clearing theirs.",
        "Keep Bounce Pad ready as an escape until the enemy shows their gank threat.",
      ],
      spike: "Extra Charge and two Powder Keg points: three kegs in quick succession can kill a hero who stays in the burn.",
    },
    mid: {
      where: "On high ground near the objective your team is taking.",
      goal: "Win fights before they start by poking, then catch one enemy with the lasso.",
      do: [
        "Find a ledge you can reach with Bounce Pad and they can't reach easily.",
        "Throw kegs at choke points the enemy has to walk through.",
        "Save Spirit Lasso for the enemy carry or a hero who just used their escape.",
      ],
      spike: "Recharging Rush around 12 minutes: heavy weapon damage refills a keg, so your gun and kegs feed each other.",
    },
    late: {
      where: "Behind your front line, on a ledge or flank where you can see the whole fight.",
      goal: "Remove one key enemy from the fight with your lasso, and zone the rest with kegs.",
      do: [
        "Lasso the backline carry into your team as the fight starts.",
        "Use Bounce Pad to bring your whole team onto the enemy, or out of a lost fight.",
        "Pile kegs on the target while the lasso holds them in place.",
      ],
      spike: "Superior Duration or Sharpshooter, depending on your build: your lasso or your headshots now decide fights.",
    },
  },
  playstyles: [
    {
      id: "spirit-keg",
      name: "Spirit keg bomber",
      idea: "Pile charges, spirit power and cooldowns onto Powder Keg, so you can bury fights in fire.",
      why: [
        "Powder Keg uses charges, so Extra Charge, Rapid Recharge and Recharging Rush all mean more kegs in a fight.",
        "Burns from overlapping kegs add together, and spirit power raises every tick.",
        "Duration and cooldown items make Spirit Lasso and Bounce Pad come back more often and last longer.",
      ],
      howToPlay: [
        "You're a zoner. Throw kegs where the enemy needs to stand, not only at heroes.",
        "Use your gun mainly to detonate kegs and trigger Recharging Rush.",
        "Stay at range. Holliday has no way to fight a diver up close except a keg at her own feet.",
      ],
      skillOrder: ["Powder Keg", "Crackshot", "Spirit Lasso", "Bounce Pad"],
      items: {
        laning: [
          { item: "Extra Charge", why: "One more keg. Every Holliday buys it by minute 3." },
          { item: "Extra Spirit", why: "Kegs and lasso scale with spirit power, and it builds into Improved Spirit." },
          { item: "Rapid Recharge", why: "Even more keg charges, and faster." },
        ],
        mid: [
          { item: "Enchanter's Emblem", why: "Spirit power and cooldowns while you're healthy, which you are when you stay at range." },
          { item: "Recharging Rush", why: "Heavy weapon damage refills a keg. Shooting kegs and heroes keeps you stocked." },
          { item: "Stamina Mastery", why: "Extra air dashes to stay on high ground and escape divers." },
        ],
        late: [
          { item: "Tankbuster", why: "Bonus damage based on current health on your big keg hits." },
          { item: "Superior Duration", why: "Longer lasso, longer Bounce Pad. The most-bought late item of this build." },
          { item: "Superior Cooldown", why: "More lassos and pads per fight." },
        ],
      },
      situational: [
        { item: "Duration Extender", why: "Imbue it on Spirit Lasso for a longer pull and stun." },
        { item: "Compress Cooldown", why: "Imbue it on Powder Keg so charges come back faster." },
        { item: "Cursed Relic", why: "Very late, to shut down an enemy carry for a whole fight window." },
      ],
      weakAgainst: [
        "Spirit resist and Counterspell, which blunt both kegs and lasso.",
        "Divers who reach you before your kegs are down.",
      ],
      coreItems: ["Enchanter's Emblem", "Tankbuster", "Superior Cooldown", "Compress Cooldown", "Duration Extender"],
    },
    {
      id: "headshot-sniper",
      name: "Headshot sniper",
      idea: "Build long-range gun damage and bullet resist shred, and win through headshots from far away.",
      why: [
        "Crackshot already rewards headshots at any range. Long Range and Sharpshooter add damage at the same distance.",
        "Kegs deal spirit damage, which triggers Bullet Resist Shredder: every keg makes your next shots hit harder.",
        "Weakening Headshot and Hollow Point keep stripping bullet resist, so even tanks melt.",
      ],
      howToPlay: [
        "Stay far away, on a ledge, and aim for heads with every shot.",
        "Open with a keg, then shoot while their bullet resist is down.",
        "This build takes real aim. If you're missing headshots, the spirit or gunslinger build is more forgiving.",
      ],
      skillOrder: ["Powder Keg", "Crackshot", "Spirit Lasso", "Bounce Pad"],
      items: {
        laning: [
          { item: "High-Velocity Rounds", why: "Faster bullets make long-range headshots easier." },
          { item: "Extra Charge", why: "A spare keg for poke and for triggering Bullet Resist Shredder." },
          { item: "Battle Vest", why: "Gun damage, fire rate and bullet resist while you stay healthy." },
        ],
        mid: [
          { item: "Bullet Resist Shredder", why: "Your kegs strip bullet resist for your shots and your team's." },
          { item: "Recharging Rush", why: "Your shots refill kegs, which feed the shredder again." },
          { item: "Long Range", why: "Big bonus gun damage at your usual distance." },
          { item: "Sharpshooter", why: "Even more long-range damage and faster bullets." },
        ],
        late: [
          { item: "Titanic Magazine", why: "More shots before each reload, important after the ammo cut." },
          { item: "Weakening Headshot", why: "Each headshot cuts their bullet resist further." },
          { item: "Hollow Point", why: "More gun damage and bullet resist shred while you're healthy." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "Against slows and stuns that let divers reach you." },
        { item: "Crippling Headshot", why: "Late: headshots also cut spirit resist and healing." },
      ],
      weakAgainst: [
        "Divers and flankers who close the distance, where your range items do nothing.",
        "Missed headshots: the build loses most of its damage if your aim is off.",
      ],
      coreItems: ["Bullet Resist Shredder", "Weakening Headshot", "Hollow Point", "Titanic Magazine", "Long Range"],
    },
    {
      id: "gunslinger",
      name: "Keg gunslinger",
      idea: "Weave kegs and shots together: every ability you cast reloads or speeds up your gun.",
      why: [
        "Holliday's magazine is small. Quicksilver Reload on Powder Keg refills it every time you throw a keg.",
        "Spellslinger stacks fire rate and reload speed with each ability or item you use, and kegs are cast often.",
        "Recharging Rush closes the loop: your shots give kegs back, and kegs reload your shots.",
      ],
      howToPlay: [
        "Shoot until your magazine runs low, throw a keg instead of reloading, then keep shooting.",
        "Stay in the fight for longer than a sniper would. Your damage keeps rising with Spellslinger stacks.",
        "Buy Dispel Magic before your big gun items. Most high-rank players of this build do.",
      ],
      skillOrder: ["Powder Keg", "Crackshot", "Spirit Lasso", "Bounce Pad"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "A heal from your gun every few seconds, to stay in lane." },
          { item: "Extra Charge", why: "A spare keg, so you can throw one just to reload." },
          { item: "Battle Vest", why: "Gun damage and fire rate while you stay healthy." },
        ],
        mid: [
          { item: "Quicksilver Reload", why: "Imbue it on Powder Keg: each throw reloads your gun and adds bonus damage." },
          { item: "Recharging Rush", why: "Heavy gun damage gives a keg back, so you can keep reloading." },
          { item: "Dispel Magic", why: "Cleanses the slow or stun that lets a diver reach you, then heals you." },
        ],
        late: [
          { item: "Sharpshooter", why: "Long-range damage and faster bullets." },
          { item: "Titanic Magazine", why: "A bigger magazine between keg reloads." },
          { item: "Spellslinger", why: "Fire rate and reload speed that stack with every keg you throw." },
        ],
      },
      situational: [
        { item: "Swift Striker", why: "More fire rate if your damage feels low in the mid game." },
        { item: "Spirit Resilience", why: "Against spirit burst heroes who catch you between kegs." },
      ],
      weakAgainst: [
        "Long silences and Counterspell, which shut off the kegs that keep your gun going.",
        "Tanks with high bullet resist, since this build has little shred.",
      ],
      coreItems: ["Quicksilver Reload", "Spellslinger", "Sharpshooter", "Battle Vest", "Dispel Magic"],
    },
  ],
  mistakes: [
    {
      mistake: "Emptying every keg charge in a lane trade.",
      why: "A keg at your own feet is your best answer to a gank. With no charges left, you have nothing.",
      instead: "Keep one charge in reserve while the enemy's roaming hero is missing from the map.",
    },
    {
      mistake: "Spending Spirit Lasso on the enemy tank.",
      why: "The tank survives the stun easily, and your ultimate is gone for minutes.",
      instead: "Lasso the carry or the support, whose death actually decides the fight.",
    },
    {
      mistake: "Body-shotting with Crackshot ready.",
      why: "Crackshot only triggers on headshots, so you waste the bonus damage and slow.",
      instead: "Make the first shot of every trade an aimed headshot.",
    },
    {
      mistake: "Lassoing an enemy toward yourself when you're alone.",
      why: "You just pulled a hero into your face with no one to help kill them.",
      instead: "Lasso when teammates are nearby, or pull the target into a pile of kegs.",
    },
    {
      mistake: "Lassoing into Unstoppable.",
      why: "The target is immune, and your ultimate is on a long cooldown.",
      instead: "Wait for their Unstoppable to end, or pick a different target.",
    },
    {
      mistake: "Using Bounce Pad only on yourself.",
      why: "It launches every ally who steps on it, and a team engage or escape is worth more than your own jump.",
      instead: "Drop it where your team will pass, and call it out.",
    },
    {
      mistake: "Spending Bounce Pad to engage with no other escape.",
      why: "Holliday has little health, and the pad is her only way out.",
      instead: "Keep it for escaping until you're sure the fight is won.",
    },
    {
      mistake: "Fighting on flat ground.",
      why: "Divers reach you easily, and you lose the angle for headshots and keg throws.",
      instead: "Take high ground before every fight, using Bounce Pad if needed.",
    },
    {
      mistake: "Reloading in the middle of a trade.",
      why: "Holliday's magazine is small, and reloading leaves you defenseless.",
      instead: "Throw a keg while you reload, or buy Quicksilver Reload to refill on keg throws.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lady Geist",
        why: "Life Drain out-heals your poke, and Soul Exchange can swap your health for hers. Trade only when her drain is on cooldown, and buy spirit resist.",
      },
    ],
    easy: [
      {
        hero: "Vindicta",
        why: "Flight makes her a slow, steady target for headshots, and Spirit Lasso pulls her out of the air into your team.",
      },
    ],
  },
  farming: [
    "Crackshot's cooldown halves on NPC hits, so headshots on troopers and camps keep it nearly always ready.",
    "Stack kegs on a camp and detonate them together to clear it fast.",
  ],
};
