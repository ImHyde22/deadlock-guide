import type { HeroGuide } from "../types";

export const greyTalon: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Poke enemies from further away than anyone else, then finish the ones who run with a long-range owl.",
  tldr: [
    "Lane: stay at long range and poke with Charged Shot whenever a charge is ready. Never trade up close.",
    "After lane: fight from high ground behind your team, and use Guided Owl to finish low enemies anywhere nearby.",
    "Your trick: a Charged Shot that hits your own Spirit Snare sets it off early with a bigger radius. Trap, then shoot the trap.",
  ],
  abilities: {
    1: [
      "Hold the button to keep the shot charged, then release when the target stops moving. A full charge does far more than a quick tap.",
      "It pierces, so line up two enemies, or an enemy behind troopers, and hit both.",
      "Your movement slows while you hold it. Charge from cover, step out, release, step back.",
      "Max it first. Extra Charge and the first upgrade give you more shots, and the last upgrade lets shots bounce off walls and floors.",
    ],
    2: [
      "While airborne your bow fires several arrows per shot. Shoot down at groups and troopers for huge damage.",
      "It's also your best escape. Divers on the ground can't reach you, but hitscan guns still can.",
      "Press jump to cancel the glide early and land somewhere safe instead of floating in the open.",
      "The last upgrade gives lifesteal and evasion while airborne, which turns it into a fight-winning tool late.",
    ],
    3: [
      "It takes 2 seconds to arm, so throw it where enemies will walk next: your flank, a doorway, or behind a low enemy.",
      "Its curse silences and disarms, which stops a diver's whole combo. Throw it at your own feet when someone jumps you.",
      "Shoot the trap with Charged Shot to set it off right away in a bigger area. That's how you catch people who would walk around it.",
      "The second upgrade cuts bullet resist for 10 seconds, so your team's guns finish the cursed enemy.",
    ],
    4: [
      "Hold forward to speed the owl up. The stun hits everyone in a wide area, so aim for the middle of a group.",
      "You stand still while steering it. Cast it from somewhere safe, not in the middle of a fight.",
      "Every hero it kills gives you permanent spirit power. Save it for a kill, not for chip damage.",
      "With the last upgrade it executes anyone it leaves below a small slice of health. Wait for a low enemy who thinks they're safe.",
    ],
  },
  phases: {
    laning: {
      where: "Far behind your troopers, at the longest range your bow is still accurate.",
      goal: "Win the lane through poke, not through trades.",
      do: [
        "Fire Charged Shot every time a charge is up, at whichever enemy stands still to shoot orbs.",
        "Keep Spirit Snare for when they try to all-in you, or throw it behind a low enemy to stop their retreat.",
        "Back off when your charges are empty. You have no reason to stay close.",
      ],
      spike: "Extra Charge and the first Charged Shot upgrade: two or three charged shots in a row can force a retreat.",
    },
    mid: {
      where: "Behind your team, ideally on a rooftop or ledge overlooking the fight.",
      goal: "Soften enemies before fights and pick off the ones who back away.",
      do: [
        "Watch the map for low enemies. Guided Owl can reach them from far away.",
        "Poke the enemy group before your team commits, so they start the fight at half health.",
        "Place Spirit Snare on the path the enemy will use to flank you before every fight.",
      ],
      spike: "Guided Owl with its second upgrade, when the cooldown is short enough to use it every fight.",
    },
    late: {
      where: "At the back of your team, never the first hero the enemy can see.",
      goal: "Deal damage from safety and finish the fights your front line starts.",
      do: [
        "Wait for your tank to engage, then fire everything at whoever is stuck in it.",
        "Keep Rain of Arrows as your escape unless you're sure no one can reach you.",
        "Owl the enemy who survives the fight and runs.",
      ],
      spike: "Boundless Spirit or Glass Cannon, depending on your build: now a full volley deletes a squishy hero.",
    },
  },
  playstyles: [
    {
      id: "long-range-hybrid",
      name: "Long-range hybrid",
      idea: "Charged Shot for burst plus a bow built for long range, so every shot at a distance hurts.",
      why: [
        "Talon already plays at long range. Long Range and Sharpshooter add the most damage exactly where he stands.",
        "Recharging Rush refills Charged Shot when your bow deals heavy damage, so the gun feeds the spirit nuke.",
        "Battle Vest adds bullet resist and gun damage, which suits a hero who stays healthy at a distance.",
      ],
      howToPlay: [
        "Stay beyond the minimum distance for Long Range and Sharpshooter. Up close you lose most of their bonus.",
        "Alternate: arrows to trigger Recharging Rush, then a Charged Shot, then arrows again.",
        "You can duel other snipers, but not divers. Back off as soon as someone closes in.",
      ],
      skillOrder: ["Charged Shot", "Rain of Arrows", "Spirit Snare", "Guided Owl"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Bonus damage on your next big hit, and a Charged Shot is a big hit." },
          { item: "Extra Charge", why: "A second Charged Shot. Every Talon build buys it in lane." },
          { item: "Long Range", why: "Big bonus gun damage at the distance you always fight from." },
        ],
        mid: [
          { item: "Sharpshooter", why: "Even more long-range damage, plus faster arrows that are easier to land." },
          { item: "Battle Vest", why: "Bullet resist plus gun damage and fire rate while you stay healthy." },
          { item: "Recharging Rush", why: "Heavy arrow damage refills a Charged Shot, so you shoot more of them." },
        ],
        late: [
          { item: "Rapid Recharge", why: "More Charged Shots, and they come back faster." },
          { item: "Tankbuster", why: "Bonus damage based on current health, so tanks can't ignore your shots." },
          { item: "Boundless Spirit", why: "More spirit power for Charged Shot and Guided Owl." },
        ],
      },
      situational: [
        { item: "Swift Striker", why: "Early fire rate if you want arrows to keep up in close trades." },
        { item: "Superior Cooldown", why: "Late, if you want more owls and traps per fight." },
      ],
      weakAgainst: [
        "Divers who reach you in close range, where your long-range items do nothing.",
        "Bullet resist on the enemy front line, which blunts half your damage.",
      ],
      coreItems: ["Long Range", "Sharpshooter", "Swift Striker", "Battle Vest", "Recharging Rush"],
    },
    {
      id: "spirit-nuke",
      name: "Spirit nuke",
      idea: "Pile spirit power and cooldowns onto Charged Shot and Guided Owl, and delete heroes from across the map.",
      why: [
        "Charged Shot and Guided Owl are both single big hits, which is exactly what Mystic Burst, Tankbuster and Spirit Burn reward.",
        "Cooldown items mean more owls, more traps and more charged shots per fight.",
        "Every owl kill adds permanent spirit power, so a few kills snowball this build.",
      ],
      howToPlay: [
        "You barely shoot your bow. Your damage comes in big hits every few seconds.",
        "Look for the enemy at half health: one Charged Shot plus an owl often finishes them.",
        "Step back behind cover between shots. You have little health and no gun damage to fight back with.",
      ],
      skillOrder: ["Charged Shot", "Rain of Arrows", "Spirit Snare", "Guided Owl"],
      items: {
        laning: [
          { item: "Extra Charge", why: "A second Charged Shot is the base of the build." },
          { item: "Mystic Burst", why: "Free bonus damage on every charged shot and owl." },
          { item: "Compress Cooldown", why: "Imbue it on Charged Shot so your main damage comes back faster." },
        ],
        mid: [
          { item: "Enchanter's Emblem", why: "Spirit power and cooldowns while you're healthy, and at long range you usually are." },
          { item: "Mystic Shot", why: "Your next arrow deals bonus spirit damage. A strong add-on to a charged shot." },
          { item: "Rapid Recharge", why: "Two more Charged Shots and a faster recharge." },
        ],
        late: [
          { item: "Superior Cooldown", why: "More owls and traps per fight." },
          { item: "Boundless Spirit", why: "A large spirit power boost for every hit." },
          { item: "Spirit Burn", why: "Big spirit hits trigger an extra burn and cut the target's healing." },
        ],
      },
      situational: [
        { item: "Tankbuster", why: "Against tanks: bonus damage based on their current health." },
        { item: "Mystic Reverb", why: "Late: imbue it on Charged Shot for lifesteal, a slow and a delayed hit on nearby enemies." },
        { item: "Spirit Resilience", why: "If enemy spirit heroes can reach you before you can escape." },
      ],
      weakAgainst: [
        "High spirit resist, Spellbreaker and Counterspell, which blunt your one big hit.",
        "Teams that stay grouped and heal back the damage between your hits.",
      ],
      coreItems: ["Enchanter's Emblem", "Mystic Shot", "Spirit Burn", "Compress Cooldown", "Superior Cooldown"],
    },
    {
      id: "gun-carry",
      name: "Bow carry",
      idea: "Put almost every soul into the bow and win fights with arrows, using Rain of Arrows for multishot volleys.",
      why: [
        "Rain of Arrows makes every shot several arrows while you're airborne, so gun damage items count several times over.",
        "Talon's bow hits hard per shot, so fire rate and Glass Cannon's damage give a big jump.",
        "Bullet Lifesteal and the last Rain of Arrows upgrade keep you alive while you shoot from the air.",
      ],
      howToPlay: [
        "Shoot all game. Charged Shot and the owl are bonus damage, not your main source.",
        "Open fights with Rain of Arrows over a grouped enemy, and shoot down into them.",
        "Glass Cannon costs max health. Pick your angle carefully, because divers kill you faster.",
      ],
      skillOrder: ["Charged Shot", "Rain of Arrows", "Spirit Snare", "Guided Owl"],
      items: {
        laning: [
          { item: "Rapid Rounds", why: "Fire rate for a bow that shoots slowly." },
          { item: "Long Range", why: "Big bonus damage at the range you lane from." },
          { item: "Swift Striker", why: "More fire rate, which almost every gun Talon buys by minute 6." },
        ],
        mid: [
          { item: "Sharpshooter", why: "More long-range damage and faster, easier arrows." },
          { item: "Bullet Lifesteal", why: "Your arrows heal you, which matters in long gun fights." },
          { item: "Burst Fire", why: "Extra fire rate and move speed whenever you hit a hero." },
        ],
        late: [
          { item: "Hollow Point", why: "More gun damage and bullet resist shred while you're healthy." },
          { item: "Glass Cannon", why: "A huge gun damage boost that grows with every kill." },
          { item: "Lucky Shot", why: "Very late: some arrows deal double damage." },
        ],
      },
      situational: [
        { item: "Weakening Headshot", why: "If you land headshots well: each one cuts their bullet resist for your whole team." },
        { item: "Battle Vest", why: "Bullet resist and damage if enemy snipers keep winning trades with you." },
      ],
      weakAgainst: [
        "Metal Skin and heavy bullet resist on the enemy carry.",
        "Burst heroes who catch you once Glass Cannon has cut your health.",
      ],
      coreItems: ["Bullet Lifesteal", "Glass Cannon", "Hollow Point", "Burst Fire", "Weakening Headshot"],
    },
  ],
  mistakes: [
    {
      mistake: "Charging a shot out in the open.",
      why: "You walk slowly while holding it, which makes you an easy target.",
      instead: "Charge behind cover, then step out only to release.",
    },
    {
      mistake: "Throwing Spirit Snare right at an enemy.",
      why: "It takes 2 seconds to arm, so they simply walk away from it.",
      instead: "Throw it on their path, or set it off early with a Charged Shot.",
    },
    {
      mistake: "Using Rain of Arrows to start a fight with no escape planned.",
      why: "It's your only escape. Once it's gone, divers reach you easily.",
      instead: "Keep it for when someone dives you, unless your team is already winning the fight.",
    },
    {
      mistake: "Gliding slowly in front of hitscan heroes.",
      why: "A slow, floating target is easy to shoot for any gun carry.",
      instead: "Press jump to cancel the glide and land behind cover.",
    },
    {
      mistake: "Casting Guided Owl while enemies can see you.",
      why: "You stand still during the cast and while steering, and anyone nearby gets a free kill.",
      instead: "Cast it from behind your team or from a hidden spot.",
    },
    {
      mistake: "Using the owl for chip damage.",
      why: "It has a long cooldown, and only kills give you permanent spirit power.",
      instead: "Save it for an enemy you can actually kill or a group you can stun.",
    },
    {
      mistake: "Fighting at close range.",
      why: "Your items and damage are built for distance, and you have little health.",
      instead: "Keep stepping back to your range. Let the front line take the close fights.",
    },
    {
      mistake: "Sitting on full Charged Shot charges.",
      why: "Charges only come back while you're spending them.",
      instead: "Fire a charge whenever an enemy is in range and you're about to cap.",
    },
    {
      mistake: "Standing on flat ground in team fights.",
      why: "On the ground, divers and front-liners reach you with one dash.",
      instead: "Find a ledge or rooftop before the fight starts.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Haze",
        why: "Smoke Bomb makes her invisible on the way to you, and Sleep Dagger stops your escape. Keep Spirit Snare at your feet and stay near teammates.",
      },
      {
        hero: "Kelvin",
        why: "Ice Path reaches you on high ground, and Frozen Shelter blocks your poke and heals his team. Poke before the dome, and owl after it fades.",
      },
    ],
    easy: [
      {
        hero: "Mo & Krill",
        why: "He has to Burrow all the way to you. Rain of Arrows lifts you out of his reach, and Spirit Snare's curse stops his Combo.",
      },
    ],
  },
};
