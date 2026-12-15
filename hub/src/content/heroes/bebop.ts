import type { HeroGuide } from "../types";

export const bebop: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hook one enemy out of position, punch them into your team, and make every fight start a player down for them.",
  tldr: [
    "Lane: land Sticky Bombs on enemy heroes from the first minute, and threaten the hook so they can't step up.",
    "After lane: wait around corners and hook whoever walks past, then fight on your terms.",
    "Your trick: hook, then Exploding Uppercut. With its last upgrade a landed Uppercut resets Grapple Arm, so you get a second hook right away.",
  ],
  abilities: {
    1: [
      "Face your team when you punch: the knockback sends the enemy that way, not back to safety.",
      "A hero hit doubles your gun range and boosts weapon damage for a few seconds (second upgrade). Start shooting right after.",
      "It works on allies too. Punch a teammate out of a Singularity or away from a diver.",
      "It deals melee damage, so it knocks the Soul Urn out of the carrier's hands.",
    ],
    2: [
      "Every bomb that hits a hero makes Sticky Bomb stronger for the rest of the game. Throw it at heroes, not troopers.",
      "Its range is short. Hook first, then stick the bomb on the target you just pulled in.",
      "The last upgrade gives move speed and debuff resist on cast: use it to escape as well as to attack.",
    ],
    3: [
      "It grabs the first thing it touches, troopers included. Throw it from an angle or from above the wave.",
      "It counts as a light melee hit, so it triggers Spirit Strike and Spirit Snatch.",
      "Hook allies too: pull a stunned or low teammate out of the enemy team.",
      "Pull the enemy carry or support, never the tank. A tank in your team is still a tank.",
    ],
    4: [
      "A long channel. Stuns, silences and Knockdown cancel it, so cast it after the enemy's crowd control is used.",
      "It slows everything it hits. Sweep it across a group that's pushing through a choke.",
      "With the last upgrade it heals you for most of its damage on heroes, so a long beam keeps you alive too.",
    ],
  },
  phases: {
    laning: {
      where: "Behind your troopers, with a clear line to the enemy duo.",
      goal: "Win trades with bomb and punch, and make the hook a constant threat.",
      do: [
        "Stand where the enemy has to walk past you to reach their orbs. The hook threat alone keeps them back.",
        "Pull anyone who oversteps under your own Guardian, then punch them toward it.",
        "Put your first points into Exploding Uppercut: the extra range and damage on hit wins most lane trades.",
      ],
      spike: "Grapple Arm unlocked with a point in Exploding Uppercut: now any hook can become a kill.",
    },
    mid: {
      where: "Around corners and pillars next to the lane your team is pushing.",
      goal: "Pick off one hero, then take the objective while they're dead.",
      do: [
        "Hide out of sight and hook the first hero who walks past. They can't dodge what they can't see.",
        "Bring a teammate. A hooked enemy in a 1v2 dies, in a 1v1 they often walk away.",
        "Pull the Soul Urn carrier toward your team, then punch the Urn out of their hands.",
      ],
      spike: "Hyper Beam unlocked plus your first 3,200-soul item.",
    },
    late: {
      where: "Edge of the fight, close to cover.",
      goal: "Remove one key enemy from each fight before it starts, or save your own carry.",
      do: [
        "Hook the enemy carry into your team just before your side engages.",
        "If your carry gets dived, hook or punch them out of it instead of attacking.",
        "Beam from cover once their stuns are used, and keep it on the group, not one fleeing target.",
      ],
      spike: "A 6,400-soul defensive item and the last Uppercut upgrade.",
    },
  },
  playstyles: [
    {
      id: "headshot-tank",
      name: "Hook-and-headshot bruiser",
      idea: "Pull an enemy in, then finish them with headshots and melee procs while your health soaks their reply.",
      why: [
        "Hook and Uppercut bring the target close and stop them shooting back, which is the perfect moment for Headhunter headshots.",
        "Grapple Arm counts as a melee hit, so Spirit Strike and Spirit Snatch fire on every hook for free.",
        "Veil Walker lets you walk unseen to a corner and hook from somewhere the enemy isn't watching.",
      ],
      howToPlay: [
        "Hook, punch, then aim at the head. Your burst comes from those first few seconds.",
        "Use veils to reposition between fights, so every hook comes from a new angle.",
        "You're tanky enough to stay in the fight after the hook. Keep shooting, don't back off right away.",
      ],
      skillOrder: ["Exploding Uppercut", "Grapple Arm", "Sticky Bomb", "Hyper Beam"],
      items: {
        laning: [
          { item: "Headshot Booster", why: "Bonus damage on your next headshot. Almost every Bebop starts with it." },
          { item: "Spirit Strike", why: "Procs on the hook and on melee: free spirit damage and lower spirit resist on your target." },
          { item: "Battle Vest", why: "Gun damage, fire rate and bullet resist while you stay healthy." },
          { item: "Stalker", why: "Wounds and reveals the enemy you just pulled to point-blank range." },
        ],
        mid: [
          { item: "Headhunter", why: "Big headshot damage plus a heal, and your targets are always right in front of you." },
          { item: "Spirit Snatch", why: "The upgrade of Spirit Strike: your hook now also steals spirit power and spirit resist." },
          { item: "Veil Walker", why: "Stealth and a heal from map veils: set up surprise hooks and recover between fights." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Spirit resist when you drop low, against casters who punish your dive." },
          { item: "Siphon Bullets", why: "Your bullets steal max health from the hooked target, so you grow as they shrink." },
          { item: "Enduring Speed", why: "Slow resist, so kiting heroes can't walk away from your follow-up." },
        ],
      },
      situational: [
        { item: "Bullet Resist Shredder", why: "Sticky Bomb and Spirit Strike apply it, so your gun and your team's guns hit harder." },
        { item: "Juggernaut", why: "Against gun carries: cuts the fire rate of anyone shooting you." },
      ],
      weakAgainst: [
        "Spirit casters who stay out of hook range.",
        "Reactive Barrier on the enemy you hook: they get a barrier the moment you stun them.",
      ],
      coreItems: ["Veil Walker", "Bullet Resist Shredder", "Headhunter", "Battle Vest"],
    },
    {
      id: "health-tank",
      name: "Health-stack tank",
      idea: "The same hook-and-punch opening, but you buy raw health and regen to become the frontline your team fights behind.",
      why: [
        "Fortitude gives a big block of health and regen when you're not taking damage, so you're full again for every hook.",
        "Slowing Hex stops the hooked target from dashing away, which matters when you buy less damage.",
        "Health makes the hook safer: you can pull someone into a 1v1 and survive their whole team turning on you.",
      ],
      howToPlay: [
        "Stand in front of your team and take the first hits. Your damage matters less than your space.",
        "Back out of combat for a few seconds between fights so Fortitude's regen kicks in.",
        "Hex the target right after the hook, so your team has time to finish them.",
      ],
      skillOrder: ["Exploding Uppercut", "Grapple Arm", "Sticky Bomb", "Hyper Beam"],
      items: {
        laning: [
          { item: "Headshot Booster", why: "Still the standard first buy for lane trades." },
          { item: "Spirit Strike", why: "Procs on the hook and every punch." },
          { item: "Stalker", why: "Wounds and reveals hooked targets at close range." },
        ],
        mid: [
          { item: "Fortitude", why: "The core of this build: a lot of health, and regen between fights." },
          { item: "Slowing Hex", why: "Slows the hooked enemy and stops their dashes and movement abilities." },
          { item: "Enduring Speed", why: "Slow resist and speed, so you can keep up with the fight you started." },
        ],
        late: [
          { item: "Spirit Snatch", why: "Upgrades Spirit Strike: more damage and stolen spirit resist on every hook." },
          { item: "Spirit Resilience", why: "Covers your spirit side once your health pool is big." },
        ],
      },
      situational: [
        { item: "Headhunter", why: "If you're hitting your headshots, add it for damage and healing." },
        { item: "Hunter's Aura", why: "When you're always in the middle of fights: cuts nearby enemies' bullet resist and fire rate." },
      ],
      weakAgainst: [
        "Anti-heal, which shrinks Fortitude's regen.",
        "Long-range teams who never come close enough to hook.",
      ],
      coreItems: ["Fortitude", "Slowing Hex", "Stalker", "Spirit Resilience"],
    },
    {
      id: "bomb",
      name: "Sticky Bomb carry",
      idea: "Stack Sticky Bomb all game and buy spirit power, so one hook and one bomb delete a hero.",
      why: [
        "Sticky Bomb grows with every hero hit, so a Bebop who lands bombs all game ends up with a nuke on a short cooldown.",
        "Trophy Collector pays you for kills and assists, and a hook hero gets many of those.",
        "Mystic Burst and spirit power make the bomb and the punch hit hard, while Enchanter's Emblem shortens the cooldowns between them.",
      ],
      howToPlay: [
        "Try to finish kills with the bomb: kills add stacks on top of hits.",
        "Hook, stick the bomb, punch them toward your team, then let the bomb finish them.",
        "Stay healthy between fights: Enchanter's Emblem only works above 65% health.",
      ],
      skillOrder: ["Exploding Uppercut", "Grapple Arm", "Sticky Bomb", "Hyper Beam"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Bonus damage on every bomb, since it's a big hit." },
          { item: "Spirit Strike", why: "Procs on the hook and lowers spirit resist right before your bomb lands." },
          { item: "Trophy Collector", why: "Bought early so it has time to stack from every assist." },
        ],
        mid: [
          { item: "Improved Spirit", why: "Raw spirit power for the bomb, punch and beam." },
          { item: "Enchanter's Emblem", why: "Spirit power, spirit resist and shorter cooldowns while you're healthy." },
          { item: "Spirit Snatch", why: "Every hook steals the enemy's spirit resist, so the bomb right after hits harder." },
        ],
        late: [
          { item: "Tankbuster", why: "Few high-rank bomb games reach late items. When they do, this adds damage based on the target's health." },
          { item: "Boundless Spirit", why: "The big spirit power item once you can afford it." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers: your bomb cuts their healing." },
        { item: "Superior Cooldown", why: "More hooks and bombs per fight once your damage is high enough." },
      ],
      weakAgainst: [
        "Spirit resist stacking teams.",
        "Falling behind early: fewer bomb hits means fewer stacks.",
      ],
      coreItems: ["Improved Spirit", "Trophy Collector", "Enchanter's Emblem", "Spirit Snatch", "Mystic Burst"],
    },
  ],
  mistakes: [
    {
      mistake: "Hooking the enemy tank.",
      why: "They want to be in your team. You've pulled in the hero you can't kill.",
      instead: "Hook the carry or the support behind them.",
    },
    {
      mistake: "Hooking with no teammate nearby.",
      why: "You pull them into a 1v1 they can often win or walk out of.",
      instead: "Hook when someone can follow up, or when the target is already low.",
    },
    {
      mistake: "Punching the enemy away from your team.",
      why: "You knock them back to safety and waste your hook.",
      instead: "Turn to face your team before you Uppercut.",
    },
    {
      mistake: "Throwing the hook through a trooper wave.",
      why: "It grabs the first thing it touches, so you pull a trooper.",
      instead: "Hook from an angle, from high ground, or after the wave dies.",
    },
    {
      mistake: "Starting Hyper Beam while the enemy still has stuns.",
      why: "Any stun or silence cancels the channel and the cooldown is long.",
      instead: "Wait for their crowd control to be spent, or beam from cover.",
    },
    {
      mistake: "Hooking when Uppercut is on cooldown.",
      why: "Without the punch, the target just turns and shoots you, or walks back out.",
      instead: "Check that both are ready before you throw the hook.",
    },
    {
      mistake: "Forgetting the hook and punch work on allies.",
      why: "Saving a teammate is often worth more than a kill.",
      instead: "When your carry is caught, pull them out or punch the enemy off them.",
    },
    {
      mistake: "Spraying at bodies with a headshot build.",
      why: "Headshot Booster and Headhunter only trigger on headshots.",
      instead: "Aim at the head after every hook, when the target is close and stunned.",
    },
    {
      mistake: "Standing in the open waiting to hook.",
      why: "Enemies see you and stay out of range.",
      instead: "Wait around a corner where they have to walk past you.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Dynamo",
        why: "Quantum Entanglement teleports his team out of your hook, and Singularity cancels your Hyper Beam. Hook him first, or bait out his ultimate before you beam.",
      },
      {
        hero: "Victor",
        why: "He wants to be close, so hooking him pulls Aura of Suffering into your team, and he stuns you when he revives. Hook someone else.",
      },
    ],
    easy: [
      {
        hero: "Grey Talon",
        why: "Fragile and slow to escape on the ground. Hook him when Rain of Arrows is on cooldown, or pull him out of the air.",
      },
      {
        hero: "Wraith",
        why: "A fragile gun hero who stands still to shoot. Hook her when Project Mind is on cooldown and she can't teleport away.",
      },
    ],
  },
};
