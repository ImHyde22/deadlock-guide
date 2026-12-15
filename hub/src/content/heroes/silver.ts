import type { HeroGuide } from "../types";

export const silver: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Trade with your gun until a fight starts, then turn into a werewolf and stay glued to one target until they die.",
  tldr: [
    "Lane: Boot Kick to mark, shoot the mark for bonus damage, and heal off melee with Melee Lifesteal.",
    "After lane: gank side lanes and fight near objectives. Every fight should end with you in wolf form.",
    "Your trick: wolf form lasts longer with every hit you land. Keep meleeing and it doesn't run out.",
  ],
  abilities: {
    1: [
      "It reloads instantly, so cast it when your clip is empty instead of reloading.",
      "The bonus shots deal current-health damage, so save it for a healthy tank or a full-health carry.",
      "Accuracy drops during the burst. Use it up close, where the pellets still land.",
      "In wolf form it becomes Go For The Throat: a short-cooldown cone slash that heals you and hits harder on low targets. Use it every time it's up.",
    ],
    2: [
      "Kick the target, then shoot them right away: the mark only lasts a few seconds.",
      "The kick pushes you back off the target. Use it to peel a diver, or to escape after a bad trade.",
      "Last upgrade: the kicked enemy deals much less damage for 5 seconds. Kick the enemy carry before you trade with them.",
      "In wolf form it becomes Mauling Leap, a longer gap closer that lowers bullet resist. Open every wolf fight with it.",
    ],
    3: [
      "It stops dashes, movement abilities and stamina. Throw it the moment a target tries to escape, not before.",
      "Hit the bola, then Boot Kick or Mauling Leap. They can't jump or dash away from the follow-up.",
      "In wolf form it becomes Tail Whack: a disarm around you. Use it when a gun carry is shooting you up close.",
    ],
    4: [
      "Transform when the fight is already decided to start, not before you reach anyone. The clock starts on cast.",
      "Transforming also heals part of your missing health, so it doubles as an emergency heal.",
      "Bloodlust builds faster at low health and can transform you on its own. A low Silver is often about to heal and turn.",
      "The last upgrade refreshes your abilities and the duration on a kill. In teamfights, go for the lowest enemy first.",
    ],
  },
  phases: {
    laning: {
      where: "Next to your troopers, close enough to kick an enemy who steps up for a last hit.",
      goal: "Win short trades with kick, mark and melee, and stay healthy through melee heals.",
      do: [
        "Melee last-hit troopers when you're close: melee last hits give souls at once and can't be denied.",
        "Kick an enemy into your troopers, shoot the mark, then heavy melee. Back off before they answer.",
        "Use Slam Fire on the wave when you need to push and leave lane, not only in fights.",
      ],
      spike: "Stalker plus Lycan Curse unlocked: now any trade that goes long can become a kill.",
    },
    mid: {
      where: "The side lanes, and the jungle paths behind enemy Guardians and Walkers.",
      goal: "Find heroes alone, kill them in wolf form, and take the objective they left.",
      do: [
        "Gank from the side or behind, so the enemy has to run past you to escape.",
        "Bola the hero with the best escape first. Without it they can't get away from a werewolf.",
        "Track wolf form's cooldown. Don't take a fight you would have to finish as a human.",
      ],
      spike: "Hunter's Aura, then Warp Stone: now you reach and beat almost anyone alone.",
    },
    late: {
      where: "On a flank, close to the enemy backline, with your team in sight.",
      goal: "Dive their carry in wolf form once the first stuns are spent, and chain kills to refresh it.",
      do: [
        "Let your tank start the fight. Then Mauling Leap onto the carry or support.",
        "Save Tail Whack for the carry trying to shoot you. Two seconds of disarm decides the duel.",
        "If the enemy kites well, wait for them to use their escape before you transform.",
      ],
      spike: "Berserker or Greater Expansion: you either hit harder the longer you brawl, or reach further with every ability.",
    },
  },
  playstyles: [
    {
      id: "werewolf-diver",
      name: "Werewolf diver",
      idea: "Build reach and gap closers so the werewolf can jump on anyone, then stack damage that grows in long fights.",
      why: [
        "Warp Stone and Mauling Leap give you two ways in, so backline heroes can't stay out of claw range.",
        "Mystic Expansion and Greater Expansion lengthen every leap and widen Tail Whack. Imbues on the human ability carry over to its wolf version.",
        "Slowing Bullets and Weighted Shots work on claw hits too, so a target you reach can't walk away again.",
      ],
      howToPlay: [
        "Look for the furthest-back enemy, not the closest. This build exists to reach them.",
        "Engage with Mauling Leap, follow with Warp Stone if they escape, and only Bola when they try to run.",
        "Late, stay in the fight even when hurt: Berserker stacks from damage taken, and bloodlust from low health.",
      ],
      skillOrder: ["Lycan Curse", "Boot Kick", "Slam Fire", "Entangling Bola"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Every kick-and-melee trade heals you. Almost every high-rank Silver buys it." },
          { item: "Stalker", why: "Close-range hits wound, speed you up and reveal the target, so chases last longer." },
          { item: "Battle Vest", why: "Gun damage and bullet resist while you're above two-thirds health." },
        ],
        mid: [
          { item: "Hunter's Aura", why: "Cuts the bullet resist and fire rate of everyone near you, and you're always near them." },
          { item: "Slowing Bullets", why: "Pellets and claw hits stack slow fast, which keeps a target in melee range." },
          { item: "Mystic Expansion", why: "Imbue Boot Kick: the extra range carries over to Mauling Leap." },
          { item: "Warp Stone", why: "A second gap closer, with bullet resist as you land on the carry." },
        ],
        late: [
          { item: "Greater Expansion", why: "Longer leaps and a wider Tail Whack: you reach the backline and disarm more of them." },
          { item: "Berserker", why: "Wolf form soaks damage on purpose. Every hit you take adds gun damage." },
          { item: "Weighted Shots", why: "Upgrades Slowing Bullets into a big damage item that still slows." },
        ],
      },
      situational: [
        { item: "Tankbuster", why: "Against tanky frontliners: adds current-health damage to your bigger ability hits." },
        { item: "Debuff Reducer", why: "Against slows and stuns that stop your dive." },
        { item: "Phantom Strike", why: "Late, when the enemy carry hides too far back for Warp Stone." },
      ],
      weakAgainst: [
        "Heavy crowd control: a stun in the middle of a leap wastes your wolf form.",
        "Teams that group tightly, so your dive lands in all five of them.",
      ],
      coreItems: ["Greater Expansion", "Warp Stone", "Berserker", "Slowing Bullets", "Mystic Expansion"],
    },
    {
      id: "melee-bruiser",
      name: "Melee sustain bruiser",
      idea: "Skip the reach items and stack melee healing, close-range damage and resist, to win every brawl you're in.",
      why: [
        "Lifestrike heals on every melee hit, and melee hits also extend wolf form. Your healing and your time in wolf grow together.",
        "Point Blank adds big damage and a slow inside 15 meters, where claws and your gun both live.",
        "Spirit Resilience and Debuff Reducer cover what kills melee heroes: spirit burst and crowd control.",
      ],
      howToPlay: [
        "Stay in the middle of the fight, not on a flank. You're the one soaking damage up front.",
        "Alternate heavy melee and claws in wolf form. Each melee heals you and adds wolf time.",
        "Fight near objectives and let the enemy come to you: you win long fights, so make them happen there.",
      ],
      skillOrder: ["Lycan Curse", "Boot Kick", "Slam Fire", "Entangling Bola"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Heals on your melee after every kick. It upgrades into Lifestrike later." },
          { item: "Close Quarters", why: "More damage inside 15 meters and melee resist against other brawlers." },
          { item: "Stalker", why: "Wounds on close-range hits, bonus damage over time and move speed for the chase." },
        ],
        mid: [
          { item: "Weighted Shots", why: "Heavy gun and claw damage plus slow, and debuff resist against kiting teams." },
          { item: "Lifestrike", why: "Bigger melee heals plus a strong slow. The signature item of this build." },
          { item: "Hunter's Aura", why: "Doubled against one enemy, which is who you usually fight." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Extra spirit resist when you drop low, right when casters try to finish you." },
          { item: "Berserker", why: "You take lots of damage in this build, so it stacks to full in every brawl." },
          { item: "Debuff Reducer", why: "Shorter stuns and slows, so you keep swinging." },
        ],
      },
      situational: [
        { item: "Point Blank", why: "When most fights are close range anyway: more damage and a slow inside 15 meters." },
        { item: "Unstoppable", why: "Very late, against teams with several stuns: immune to stuns and disarms for your whole dive." },
        { item: "Healbane", why: "Against healers and lifesteal heroes trying to outlast you." },
      ],
      weakAgainst: [
        "Anti-heal: Healbane, Decay or Toxic Bullets cut the melee healing this build pays for.",
        "Long-range heroes who never walk into melee range.",
      ],
      coreItems: ["Lifestrike", "Point Blank", "Debuff Reducer", "Spirit Resilience", "Weighted Shots"],
    },
    {
      id: "ice-brawler",
      name: "Ice-slow brawler",
      idea: "The same melee start, then Opening Rounds and ice items to burst full-health targets and freeze them in place.",
      why: [
        "Opening Rounds adds big gun damage while the target is above half health, which is when Slam Fire's opening burst lands.",
        "Cold Front, then Arctic Blast, slow and freeze everyone around you after a leap, so the whole fight stays in claw range.",
        "Battle Vest rewards the human-form phase: trade with your gun while healthy, then transform when you get low.",
      ],
      howToPlay: [
        "Open with Slam Fire from full health, then transform for the second half of the fight.",
        "Fire Cold Front or Arctic Blast right after you land, when two or more enemies are close.",
        "It's usually bought by Silvers who fight early. Push your mid-game lead before the enemy carry gets their items.",
      ],
      skillOrder: ["Lycan Curse", "Boot Kick", "Slam Fire", "Entangling Bola"],
      items: {
        laning: [
          { item: "Close Quarters", why: "Your gun and claws deal most damage up close." },
          { item: "High-Velocity Rounds", why: "Cheap gun damage early, for a build that opens with your gun." },
          { item: "Opening Rounds", why: "Huge damage on targets above half health: the start of every trade." },
        ],
        mid: [
          { item: "Battle Vest", why: "Gun damage and fire rate while you stay healthy in human form." },
          { item: "Cold Front", why: "A wide slow right after Mauling Leap. Nobody walks out of claw range." },
          { item: "Warp Stone", why: "A gap closer for the human phase, before wolf form is ready." },
        ],
        late: [
          { item: "Hunter's Aura", why: "Lower bullet resist and fire rate for everyone near you." },
          { item: "Arctic Blast", why: "Freezes the whole fight around you after a dive. The signature late item here." },
        ],
      },
      situational: [
        { item: "Spirit Resilience", why: "Against spirit burst heroes, once your damage items are in." },
        { item: "Dispel Magic", why: "Against slows and anti-heal that stop you finishing a target." },
      ],
      weakAgainst: [
        "Long games: this build leans on early damage, and its items fall off against high resists.",
        "Spirit damage heroes, since it buys little spirit resist.",
      ],
      coreItems: ["Arctic Blast", "Cold Front", "Opening Rounds", "Battle Vest"],
    },
  ],
  mistakes: [
    {
      mistake: "Transforming before you reach anyone.",
      why: "The duration runs while you walk, and enemies just back off until it ends.",
      instead: "Close the gap in human form first, or transform and Mauling Leap at once.",
    },
    {
      mistake: "Shooting the target instead of meleeing in wolf form.",
      why: "Melee hits add far more wolf time than claw hits, and your melee items only heal on melee.",
      instead: "Weave a heavy or light melee between claw attacks.",
    },
    {
      mistake: "Throwing the bola at the start of a fight.",
      why: "It's short. The target waits it out, then uses their dash when it ends.",
      instead: "Hold it until they try to dash, jump or run.",
    },
    {
      mistake: "Kicking and not shooting the mark.",
      why: "The mark's bonus spirit damage is wasted, and it only lasts 3 seconds.",
      instead: "Shoot right after the kick lands, every time.",
    },
    {
      mistake: "Using Boot Kick as your opener when you need it to escape.",
      why: "It's your only self-push. Once spent, you have no way out in human form.",
      instead: "In risky fights, open with your gun and keep the kick for peel or escape.",
    },
    {
      mistake: "Diving a group of enemies in wolf form.",
      why: "You have no ranged damage and no escape there. Focused fire kills even a werewolf.",
      instead: "Pick the hero at the edge of the group, or the one who's alone.",
    },
    {
      mistake: "Throwing a heavy melee into someone waiting to parry.",
      why: "A parried heavy melee stuns you and makes you take extra damage. Silver relies on melee, so players expect it.",
      instead: "Bait the parry with a light melee or claws, or wait until they're slowed or disarmed.",
    },
    {
      mistake: "Running from a fight at low health.",
      why: "Bloodlust builds fastest at low health. You often turn back into a werewolf and heal just as you leave.",
      instead: "Check your bloodlust before you retreat. If it's close to full, keep fighting.",
    },
    {
      mistake: "Using Slam Fire from long range.",
      why: "The burst reduces your accuracy, so most pellets miss.",
      instead: "Cast it point-blank, or on the wave and jungle camps to farm.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lady Geist",
        why: "Soul Exchange swaps her low health for your full werewolf health. Buy spirit resist early and fight her after she uses it.",
      },
      {
        hero: "McGinnis",
        why: "Spectral Wall splits you from your target, and turrets hit you while you melee. Kill the turrets first, and go around the wall instead of through it.",
      },
    ],
    easy: [
      {
        hero: "Drifter",
        why: "He wants you alone and low, which is when bloodlust fills fastest. Boot Kick's last upgrade also cuts his damage while he's on you.",
      },
      {
        hero: "Rem",
        why: "Fragile once you reach him. Mauling Leap lands on him behind his carry, and Bola keeps him from walking away.",
      },
    ],
  },
  farming: [
    "Slam Fire deals bonus damage to troopers and neutral camps. Cast it on every camp you clear.",
    "Go For The Throat's short cooldown also clears camps fast while wolf form is up.",
  ],
};
