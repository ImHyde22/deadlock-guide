import type { HeroGuide } from "../types";

export const calico: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Sneak up on a lone target, burst them with bombs and slashes, then vanish into the shadows before help arrives.",
  tldr: [
    "Lane: trade with melee and Gloom Bombs, and heal back with Melee Lifesteal between trades.",
    "After lane: roam as Ava, hidden from the minimap, and pick off heroes who are alone.",
    "Your trick: Return to Shadows with its last upgrade refunds every cooldown when it ends. Spend everything, vanish, then do your combo again.",
  ],
  abilities: {
    1: [
      "Throw them where the target will be, not where they are: the bombs explode after a delay.",
      "With the second upgrade each bomb lowers their melee resist, so throw them right before you slash and melee.",
      "Land the whole cluster on one target for full damage. A single bomb on its edge does little.",
    ],
    2: [
      "It's a dash and a slash in one. Use it to reach the target, not just to hit them.",
      "With the last upgrade a hero hit refunds most of the cooldown, so you can slash again almost at once.",
      "The second upgrade pays extra souls if the hero dies within 3 seconds. Save the slash to finish kills.",
    ],
    3: [
      "Travel as Ava between fights. You get faster the longer you run and don't show on the enemy minimap.",
      "Damage from an enemy hero resets your speed and puts Ava on cooldown. Route around enemies, not through their sight lines.",
      "The last upgrade builds a damage boost over time that lingers after you leave Ava. Run in from far away and hit hard.",
    ],
    4: [
      "You're untargetable while in the shadows. Use it to dodge an ultimate, a stun or a burst you see coming.",
      "It deals damage when you vanish and again when you return. Cast it in the middle of the enemies, not away from them.",
      "Max it first. The last upgrade turns it from an escape into a second combo, with a big heal on top.",
    ],
  },
  phases: {
    laning: {
      where: "Close to the enemy duo, near the side of the lane you can flank from.",
      goal: "Win trades with melee and bombs, and look for an early kill with your ultimate.",
      do: [
        "Hit the enemy with a heavy melee whenever they come close to shoot an orb.",
        "Leave lane as Ava to gank a neighbour lane when your wave is safe.",
        "Go all-in once you have Return to Shadows: it's both your damage and your way out.",
      ],
      spike: "Return to Shadows unlocked plus Stalker.",
    },
    mid: {
      where: "Flanks and side paths, out of sight of the enemy team.",
      goal: "Kill one hero per rotation, then leave before the rest arrive.",
      do: [
        "Approach as Ava from behind or above, so the target doesn't see you coming.",
        "Pick heroes who are farming alone: supports, snipers and casters.",
        "After a kill, vanish or run. Don't stay for the next fight at low health.",
      ],
      spike: "Spirit Snatch around 12 to 13 minutes, the item most high-rank Calicos rush.",
    },
    late: {
      where: "Behind the enemy team, waiting for the fight to start.",
      goal: "Kill the enemy carry or support after they've used their escape.",
      do: [
        "Wait for the fight to start. Calico wins when the enemy is busy with your frontline.",
        "Drop Return to Shadows into the backline when it's ready, then combo whoever is left low.",
        "If you get caught first, vanish and leave. Your team needs you for the next fight.",
      ],
      spike: "Arctic Blast plus Superior Cooldown: a freeze for every combo and faster resets.",
    },
  },
  playstyles: [
    {
      id: "melee-assassin",
      name: "Melee flank assassin",
      idea: "Stack melee and spirit procs, slow the target so they can't escape, and kill them before their team can react.",
      why: [
        "Calico's damage is bombs, slashes and heavy melee, so items that add spirit damage to melee hits (Spirit Strike, Spirit Snatch) fit her perfectly.",
        "Cold Front and Arctic Blast keep a target in melee range. A slowed hero can't outrun your slash.",
        "Hunter's Aura is doubled when only one enemy is near you, and Calico fights one enemy at a time.",
      ],
      howToPlay: [
        "Slow, bomb, slash, then heavy melee. Keep that order.",
        "Only fight where no second enemy can walk in within a few seconds.",
        "Your heal comes from melee hits. If you stop hitting, you stop healing.",
      ],
      skillOrder: ["Return to Shadows", "Gloom Bombs", "Ava", "Leaping Slash"],
      items: {
        laning: [
          { item: "Melee Lifesteal", why: "Every Calico buys it first: heal off the melee you land in every trade." },
          { item: "Stalker", why: "Bonus speed and damage up close, and reveals the wounded target through walls." },
          { item: "Spirit Strike", why: "Extra spirit damage on your melee and lower spirit resist on the target for your bombs." },
        ],
        mid: [
          { item: "Cold Front", why: "A wide slow to stop the target running from your melee." },
          { item: "Spirit Snatch", why: "The core spike: melee hits steal spirit power and spirit resist." },
          { item: "Hunter's Aura", why: "Lowers bullet resist and fire rate on nearby enemies, doubled in a 1v1." },
          { item: "Lifestrike", why: "A bigger melee heal and a slow on every hit." },
        ],
        late: [
          { item: "Arctic Blast", why: "Upgrades Cold Front: a freeze, then a slow, so your full combo lands." },
          { item: "Superior Cooldown", why: "Bombs, slashes and Return to Shadows all come back faster." },
          { item: "Crushing Fists", why: "Melee hits stack armor loss and end in a stun." },
        ],
      },
      situational: [
        { item: "Enduring Speed", why: "Against slows and kiting teams: slow resist and extra move speed." },
        { item: "Dispel Magic", why: "Against stuns and silences: cleanse and keep fighting." },
        { item: "Scourge", why: "Late, against tanks: a damage aura based on their max health, plus spirit resist for you." },
      ],
      weakAgainst: [
        "Grouped teams with no lone targets to pick.",
        "Silences and Slowing Hex that catch you before you vanish.",
      ],
      coreItems: ["Enduring Speed", "Stalker", "Cold Front", "Spirit Snatch", "Hunter's Aura"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Return to Shadows to engage at full cooldowns.",
      why: "The cooldown refund is wasted if nothing is on cooldown.",
      instead: "Combo first, then vanish when your abilities are spent.",
    },
    {
      mistake: "Vanishing away from the enemies.",
      why: "It deals damage when you leave and when you return. Far from them, both hits miss.",
      instead: "Cast it while standing on top of the enemies.",
    },
    {
      mistake: "Walking up as Calico instead of as Ava.",
      why: "The enemy sees you on the minimap and gets ready.",
      instead: "Travel as Ava and only leave it right next to your target.",
    },
    {
      mistake: "Running as Ava through enemy sight lines.",
      why: "One hit from a hero resets your speed and puts Ava on cooldown.",
      instead: "Take side paths and rooftops where nobody is shooting.",
    },
    {
      mistake: "Diving a group of enemies.",
      why: "Your burst kills one hero. Against two or more, you die first.",
      instead: "Wait for one target to separate, or for the fight to start.",
    },
    {
      mistake: "Throwing Gloom Bombs at a hero who is moving.",
      why: "The bombs have a delay, so a moving target walks out of them.",
      instead: "Throw them after a slow or right on top of a target you're meleeing.",
    },
    {
      mistake: "Using Leaping Slash to open from far away.",
      why: "If it misses, there's no cooldown refund and you're stuck next to the enemy with nothing.",
      instead: "Get close as Ava first, then slash when it can't miss.",
    },
    {
      mistake: "Staying in the fight after a kill.",
      why: "You're often low and out of cooldowns, and the enemy team is arriving.",
      instead: "Vanish or run, heal up, and come back for the next pick.",
    },
    {
      mistake: "Melee into an enemy waiting to parry.",
      why: "A parried heavy melee stuns you and leaves you open to their burst.",
      instead: "Watch for the parry, then bait it with a light melee or a slash.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lady Geist",
        why: "Soul Exchange swaps her low health for your high health. Burst her from full, or kill her after she spends it.",
      },
      {
        hero: "Apollo",
        why: "Riposte deflects melee damage, including Leaping Slash, and counters you. Wait until he's used Riposte, then go in.",
      },
      {
        hero: "Kelvin",
        why: "Frozen Shelter saves the target you're about to kill. Bait the dome before you commit your ultimate.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "A fragile sniper who sits alone. Reach him unseen as Ava and kill him before he can glide away.",
      },
      {
        hero: "Bebop",
        why: "His hook needs a target in sight. Approach as Ava from behind and vanish if he lands the hook.",
      },
    ],
  },
};
