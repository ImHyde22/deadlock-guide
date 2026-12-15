import type { HeroGuide } from "../types";

export const dynamo: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hold the enemy team in place with Singularity so your team's damage lands, and keep everyone alive with group healing and teleports.",
  tldr: [
    "Lane: stay next to your partner, poke with Kinetic Pulse, and heal you both with Rejuvenating Aurora after trades.",
    "After lane: stick with your team and start fights at objectives. Every fight you join should begin or end with Singularity.",
    "Your trick: Singularity pulls only enemies close to you. Teleport into the middle of their team first, then cast it.",
  ],
  abilities: {
    1: [
      "Line it up so it runs through several enemies: it travels along the ground and knocks up everyone in its path.",
      "The second upgrade cuts bullet resist and move speed on hit. Pulse first, then your team shoots.",
      "Pulse as Singularity ends, so enemies stay locked a moment longer while your team finishes them.",
      "Max it first: the last upgrade adds a lot of damage and range, which makes it your main poke all game.",
    ],
    2: [
      "You're untargetable while teleporting, so it dodges targeted stuns and grabs, not just bullets.",
      "Its ally cast brings nearby teammates with you. Pull a friend out of a hook or a dive, or take your team into a fight.",
      "It restores stamina, so you can dash again straight after the teleport, in or out.",
      "The range is short (10m). It's a blink, not a long escape, so don't wait until you're almost dead.",
    ],
    3: [
      "It heals everyone close to you. Pull your team together before channeling, not after they scatter.",
      "Dashing and meleeing don't break the channel. Dash away from divers while it heals.",
      "Maxed second: the second upgrade cuts 20 seconds off the cooldown, so you heal far more often.",
      "The last upgrade frees your movement and abilities during the channel, so you can heal in the middle of a fight.",
    ],
    4: [
      "It's a channel: any stun or Knockdown on you cancels it. Wait for their stuns, or use Unstoppable first.",
      "Pick the moment by enemy count. Three or more caught is a won fight; one is a wasted ultimate.",
      "Tell your team before you go. The hold only wins the fight if their area damage lands on the pile.",
    ],
  },
  phases: {
    laning: {
      where: "Next to your lane partner, close enough that Aurora reaches you both.",
      goal: "Win trades with Pulse and your partner's damage, then out-heal the enemy duo.",
      do: [
        "Pulse when both enemies stand in a line, then shoot whoever it knocked up.",
        "Heal after a trade, not during it. Until the last upgrade you can't shoot while channeling.",
        "Once Singularity unlocks, play for an enemy duo that chases you or your partner too far.",
      ],
      spike: "Singularity unlocked plus a second Kinetic Pulse charge.",
    },
    mid: {
      where: "With your team, on the side of the next objective, out of the enemy's view.",
      goal: "Start fights on your terms with Singularity, then keep your team alive afterwards.",
      do: [
        "Move with at least two teammates. Your heal and your ultimate do little alone.",
        "Approach from the flank, so they see you only when you teleport in.",
        "Watch for a teammate caught out and bring them home with an ally teleport.",
      ],
      spike: "Warp Stone: a blink plus Quantum Entanglement reaches the middle of a team from out of sight.",
    },
    late: {
      where: "On the flank of the fight, hidden until you go in.",
      goal: "Land Singularity on three or more enemies at the Mid-Boss or on high ground.",
      do: [
        "Wait until they group tightly, often while hitting the Mid-Boss or pushing into your base.",
        "After the ultimate, heal your team with Aurora instead of chasing kills.",
        "If they hold their stuns for you, let your tank engage first and go in second.",
      ],
      spike: "Refresher: a second Singularity, a second heal and full Pulse charges in one fight.",
    },
  },
  playstyles: [
    {
      id: "ult-initiator",
      name: "Cooldown ult initiator",
      idea: "Build cooldown, duration and range so Singularity catches more enemies, holds them longer and comes back twice per fight.",
      why: [
        "Mystic Expansion and Duration Extender imbued on Singularity make the pull bigger and the hold longer.",
        "Arcane Surge rewards a dash-jump before a cast, and Quantum Entanglement refills the stamina for it.",
        "Refresher resets everything, so one fight gets two Singularities and two heals.",
      ],
      howToPlay: [
        "Play as the team's playmaker. Your job is the opening, not the kills.",
        "Join every fight you can reach: assists stack Trophy Collector and keep you on par in souls.",
        "Teleport in, dash-jump for Arcane Surge, then Singularity. Practise the chain until it's one motion.",
      ],
      skillOrder: ["Kinetic Pulse", "Rejuvenating Aurora", "Singularity", "Quantum Entanglement"],
      items: {
        laning: [
          { item: "Extra Charge", why: "A second Kinetic Pulse in lane: two knock-ups per trade." },
          { item: "Arcane Surge", why: "More range, duration and spirit on the next cast after a dash-jump, which is how you enter fights." },
          { item: "Trophy Collector", why: "Support souls: every kill or assist adds soul income, and you get a lot of assists." },
        ],
        mid: [
          { item: "Mystic Expansion", why: "Imbue it on Singularity: a bigger pull catches enemies who weren't standing close." },
          { item: "Duration Extender", why: "Imbue it on Singularity too: every extra moment of hold is free damage for your team." },
          { item: "Warp Stone", why: "A second blink after Quantum Entanglement, with bullet resist as you arrive." },
        ],
        late: [
          { item: "Refresher", why: "The signature item: a full reset means a second Singularity in the same fight." },
          { item: "Unstoppable", why: "Stuns can't cancel your channel while it's active." },
          { item: "Superior Cooldown", why: "Shorter cooldowns on everything, including your 250-second ultimate." },
        ],
      },
      situational: [
        { item: "Compress Cooldown", why: "Imbue it on Singularity instead of Duration Extender when you'd rather have the ultimate more often." },
        { item: "Greater Expansion", why: "Against teams that spread out: more pull radius and longer Pulses." },
      ],
      weakAgainst: [
        "Teams with Knockdown and quick stuns held back for your channel.",
        "Spread-out, long-range teams that never group for Singularity.",
      ],
      coreItems: ["Trophy Collector", "Arcane Surge", "Duration Extender", "Refresher", "Compress Cooldown"],
    },
    {
      id: "pulse-skirmisher",
      name: "Pulse spam skirmisher",
      idea: "Mix headshots with Kinetic Pulse charges: your bullets refill the pulses, so you knock enemies up again and again in small fights.",
      why: [
        "Rapid Recharge gives Pulse more charges that come back faster, so it stops being a once-a-fight ability.",
        "Recharging Rush gives back a Pulse charge whenever your gun deals a burst of damage.",
        "Headhunter's headshot heal keeps you in fights between Auroras, and knocked-up enemies are easy heads to hit.",
      ],
      howToPlay: [
        "Fight early and often. This version wins skirmishes before 20 minutes, not just big team fights.",
        "Pulse, shoot the knocked-up target's head, then Pulse again as the charge comes back.",
        "Keep Singularity for groups of three or more, even when Pulse spam is winning small fights.",
      ],
      skillOrder: ["Kinetic Pulse", "Rejuvenating Aurora", "Singularity", "Quantum Entanglement"],
      items: {
        laning: [
          { item: "Headshot Booster", why: "Bonus damage on your next headshot. Most players on this build buy it first." },
          { item: "Extra Charge", why: "The first extra Pulse charge, and the base the rest of this build multiplies." },
          { item: "Headhunter", why: "Bigger headshot bonus plus a heal and a speed burst on each one." },
        ],
        mid: [
          { item: "Recharging Rush", why: "A burst of gun damage refills your Pulse charges. Three in four players on this build buy it." },
          { item: "Rapid Recharge", why: "Two more Pulse charges and faster recharge: the build's main spike." },
          { item: "Warp Stone", why: "Reach the fight or leave it, since this version is in more small fights." },
        ],
        late: [
          { item: "Debuff Reducer", why: "Slows and stuns on you end sooner, so you get back to pulsing." },
          { item: "Unstoppable", why: "Protects your Singularity channel from stuns." },
          { item: "Greater Expansion", why: "Longer Pulses and a bigger Singularity for late fights." },
        ],
      },
      situational: [
        { item: "Refresher", why: "If the game goes long: refills every Pulse charge and gives a second Singularity." },
        { item: "Duration Extender", why: "Imbue on Singularity when late fights matter more than skirmishes." },
      ],
      weakAgainst: [
        "Heroes who are hard to headshot, like flyers and fast divers, so Recharging Rush triggers less.",
        "Slow, defensive teams that avoid small fights and wait for their late game.",
      ],
      coreItems: ["Headhunter", "Recharging Rush", "Rapid Recharge", "Debuff Reducer", "Warp Stone"],
    },
    {
      id: "gun-frontliner",
      name: "Gun frontliner",
      idea: "Put your souls into gun damage and fire rate so you're a real damage threat between Pulses, with Aurora keeping you healthy enough to stay in front.",
      why: [
        "Aurora keeps your health high, so Battle Vest's bonus for staying healthy is almost always active.",
        "Kinetic Pulse's spirit damage triggers Bullet Resist Shredder and its upgrade cuts bullet resist, so your bullets land harder after every pulse.",
        "Spirit Resilience covers the burst casters throw at you while you channel.",
      ],
      howToPlay: [
        "Stand at the front at mid range and keep shooting. You're a second damage source, not just support.",
        "Pulse, then empty your magazine into the knocked-up targets.",
        "Still hold Singularity for a group. The gun is what you do while it's on cooldown.",
      ],
      skillOrder: ["Kinetic Pulse", "Rejuvenating Aurora", "Singularity", "Quantum Entanglement"],
      items: {
        laning: [
          { item: "Opening Rounds", why: "Extra gun damage on healthy enemies: the start of every lane trade." },
          { item: "Titanic Magazine", why: "Double ammo and more damage, so you keep shooting through a long brawl." },
          { item: "Swift Striker", why: "Fire rate and sprint speed to stick to fights on foot." },
        ],
        mid: [
          { item: "Battle Vest", why: "Bullet resist and gun damage while healthy, which Aurora keeps you." },
          { item: "Bullet Resist Shredder", why: "Your Pulse applies it to everyone it hits, so the whole team shoots harder." },
          { item: "Rapid Recharge", why: "More Pulse charges, so more shredding and more knock-ups." },
          { item: "Spirit Resilience", why: "Spirit resist when you drop low, the moment casters try to finish you." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Faster Aurora and Singularity once your gun items are done." },
          { item: "Superior Duration", why: "Longer heals and a longer hold." },
        ],
      },
      situational: [
        { item: "Warp Stone", why: "When you need a way into the enemy backline for Singularity." },
        { item: "Refresher", why: "Very late, when one Singularity isn't enough to win fights." },
      ],
      weakAgainst: [
        "Bullet resist and Metal Skin, which blank your main damage.",
        "Kiting long-range teams that never come into your range.",
      ],
      coreItems: ["Titanic Magazine", "Swift Striker", "Opening Rounds", "Battle Vest", "Spirit Resilience"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Singularity on one or two enemies.",
      why: "It has a very long cooldown. The next big fight starts without it.",
      instead: "Wait for three or more to bunch up. Use Pulse and your gun for small fights.",
    },
    {
      mistake: "Ulting when your team is too far away.",
      why: "You hold them in place, but no one is there to damage them, and you're stuck in the middle.",
      instead: "Check your team is in range and ready before you teleport in.",
    },
    {
      mistake: "Walking up to the enemy team in plain sight.",
      why: "They see you coming and spread out, so Singularity catches only one.",
      instead: "Approach from the flank or around a corner, then teleport in.",
    },
    {
      mistake: "Channeling Aurora in the open while being shot.",
      why: "Before the last upgrade you can't shoot back, and the healing can't keep up with focused fire.",
      instead: "Step behind a wall first, then heal.",
    },
    {
      mistake: "Spending Quantum Entanglement and Warp Stone just to get in.",
      why: "If the ultimate gets cancelled, you have no way out of their team.",
      instead: "Keep one of them for the escape unless the fight is already won.",
    },
    {
      mistake: "Forgetting the ally teleport.",
      why: "A teammate who is hooked or dived dies when you could have pulled them out.",
      instead: "Stay near your carry in fights and teleport them out with you when they get caught.",
    },
    {
      mistake: "Counting on Aurora against heavy anti-heal.",
      why: "Healbane, Toxic Bullets and Decay cut the healing you rely on.",
      instead: "Play for short fights decided by Singularity, and back off to heal outside their range.",
    },
    {
      mistake: "Laning far away from your partner.",
      why: "Aurora only heals allies close to you, so your partner loses every long trade.",
      instead: "Stay on the same side of the lane and heal both of you after each trade.",
    },
    {
      mistake: "Chasing kills after Singularity.",
      why: "Your team needs the heal right after the hold, and chasing puts you alone in front.",
      instead: "Channel Aurora on your team while they clean up.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Vindicta",
        why: "She stays far away in Flight, out of Singularity's reach, and Assassinate punishes you for standing still to heal. Channel Aurora behind cover.",
      },
      {
        hero: "Lady Geist",
        why: "Life Drain out-heals your poke, and Soul Exchange swaps her low health with yours. Pulse her when Soul Exchange is down.",
      },
      {
        hero: "Lash",
        why: "Grapple lets him reach your backline from far away, and Death Slam punishes your team for grouping up, which Aurora needs. Spread out while his ultimate is ready.",
      },
    ],
    easy: [
      {
        hero: "Yamato",
        why: "She has to fight up close, right in Singularity's range. Pulse her while she charges Power Slash, and keep your ultimate until Shadow Transformation ends: it makes her immune.",
      },
      {
        hero: "The Doorman",
        why: "He needs to stand close for Hotel Guest, which is where Singularity hits. Ult his team as they group up around him.",
      },
      {
        hero: "Grey Talon",
        why: "He sits alone at the back. Teleport onto him with Quantum Entanglement and Warp Stone, and your team follows.",
      },
    ],
  },
};
