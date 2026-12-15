import type { HeroGuide } from "../types";

export const lash: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Drop on the enemy from above, burst whoever you land on, and slam the whole team with Death Slam.",
  tldr: [
    "Lane: whip with Flog to heal and slow, and win trades by shooting heads with Headshot Booster.",
    "After lane: roam from roof to roof, gank side lanes from above, and start fights with Death Slam.",
    "Your trick: Ground Strike hits harder the further you fall. Get high first, then dive.",
  ],
  abilities: {
    1: [
      "Height is damage. Jump, air dash or Grapple upward before you press it, never cast it from ground level.",
      "Past about 25m of fall, extra height adds less damage. Very high drops are for reaching a target, not for more damage.",
      "It's also your fastest way down. Dive onto an enemy who is trying to escape on foot.",
      "The second upgrade knocks enemies up and slows them, which sets up Death Slam and your gun.",
    ],
    2: [
      "It resets your air jumps and dashes. Grapple, then air jump and dash again to gain height for Ground Strike.",
      "You can grapple to allies as well as enemies. Grappling a teammate is a safe way out of a fight.",
      "Don't open with it on a full-health enemy. Keep one Grapple to chase or to escape.",
      "The last upgrade adds a second charge and extra stamina, so you get one Grapple to go in and one to leave.",
    ],
    3: [
      "Your heal: you get back a large share of the damage you deal to heroes, less from troopers.",
      "Maxed first because the second upgrade cuts its cooldown a lot and slows enemy fire rate. Whip the gun carry shooting you.",
      "It hits everything in a cone in front of you. Whip two heroes at once for double healing.",
    ],
    4: [
      "Aim at each enemy for a moment to latch a whip on. Up to six can be grabbed if they stay in sight and in range.",
      "Look where you want them thrown before the channel ends: into your team, or off a ledge into the lane.",
      "Press the ability again to throw early if someone is about to break line of sight or stun you.",
      "A stun or silence on you during the channel can stop it. Wait until their key stun is used before you cast.",
    ],
  },
  phases: {
    laning: {
      where: "On ledges and high ground next to your lane, not down in the trooper wave.",
      goal: "Win trades with headshots and Flog heals, and punish anyone who walks up without cover.",
      do: [
        "Last-hit troopers and secure your orbs between trades. Lash is a hungry hero.",
        "Trade when an enemy reloads: jump, dive with Ground Strike, whip with Flog, then shoot.",
        "Keep Grapple for when they chase you. Running away with a full Grapple is easy for Lash.",
      ],
      spike: "Quicksilver Reload and Mystic Burst, both bought by about minute 5: every dive from height now takes a big chunk.",
    },
    mid: {
      where: "On rooftops between two lanes, ready to drop into whichever has a lone enemy.",
      goal: "Gank side lanes from above and turn each pick into a Guardian or Walker.",
      do: [
        "Approach from the roof behind the target so they don't see you until you land.",
        "Group with your team for the Mid-Boss and Urn fights, then look for a Death Slam on three or more.",
        "Hit boxes and statues along the roofs you travel on. You pass most of them anyway.",
      ],
      spike: "Death Slam's second upgrade (much shorter cooldown) and your first 3,200-soul item.",
    },
    late: {
      where: "Above and to the side of your team, out of the enemy's line of sight.",
      goal: "Open the fight with a Death Slam on as many heroes as possible, or finish the ones who are running.",
      do: [
        "Wait for the enemy to clump at a choke or on an objective, then slam them into your team.",
        "If you can't slam many, dive the backline carry with Ground Strike and Flog instead.",
        "Don't get caught walking alone late. Your death time is long and you are the team's engage.",
      ],
      spike: "Unstoppable or Refresher, depending on your build: either your slam can't be stopped, or you get two.",
    },
  },
  playstyles: [
    {
      id: "gun-diver",
      name: "Headshot gun diver",
      idea: "Use your abilities to reach the target and strip their armor, then kill them with headshots from the burst rifle.",
      why: [
        "Lash's three-round burst gun rewards headshots, and Headshot Booster into Headhunter turns that into big bonus hits and healing.",
        "Ground Strike and Flog deal spirit damage, so Bullet Resist Shredder lowers their bullet resist right before you shoot.",
        "Extra Charge plus Recharging Rush: a solid burst of gun damage gives back a charge, so you dive again sooner.",
      ],
      howToPlay: [
        "Shoot first from a rooftop more than 15m away, where Long Range and Sharpshooter add their bonus.",
        "Dive only once the target is weakened, then whip and finish with headshots at close range.",
        "Stay above 65% health between fights so Battle Vest keeps its bonus damage on.",
      ],
      skillOrder: ["Flog", "Grapple", "Death Slam", "Ground Strike"],
      items: {
        laning: [
          { item: "Headshot Booster", why: "Lash wins lane on headshots. Almost every high-rank gun Lash buys it first." },
          { item: "Quicksilver Reload", why: "Imbue it on Ground Strike: you land with a full magazine and faster fire rate." },
          { item: "Mystic Burst", why: "A Ground Strike from height easily passes its damage threshold, so every dive hits harder." },
        ],
        mid: [
          { item: "Headhunter", why: "Bigger headshot bonus, plus a heal and speed boost to stay in or leave the fight." },
          { item: "Recharging Rush", why: "With Extra Charge on Ground Strike, a burst of gun damage hands you another dive." },
          { item: "Battle Vest", why: "Bullet resist for the dive, and extra gun damage while you're healthy." },
        ],
        late: [
          { item: "Sharpshooter", why: "Big damage from range. Shoot from the roof before you drop in." },
          { item: "Siphon Bullets", why: "Steals max health from the hero you focus, so long fights favor you." },
          { item: "Tankbuster", why: "Your dives hit for a lot, and this adds damage based on the target's current health." },
        ],
      },
      situational: [
        { item: "Dispel Magic", why: "When slows and silences stop your dives. It cleanses, heals and speeds you up." },
        { item: "Crippling Headshot", why: "Very late, against tanks and healers: headshots cut their resists and healing." },
        { item: "Slowing Hex", why: "Against a slippery carry who dashes away after you land." },
      ],
      weakAgainst: [
        "Heavy bullet resist and tanks who shrug off your headshots.",
        "Teams that stay grouped, so you can never find a lone target to dive.",
      ],
      coreItems: ["Sharpshooter", "Long Range", "Bullet Resist Shredder", "Battle Vest", "Siphon Bullets"],
    },
    {
      id: "cooldown-slam",
      name: "Spirit slam with gun spike",
      idea: "A spirit build that dives with Ground Strike over and over, with a cheap gun spike early and cooldown reduction late.",
      why: [
        "Mystic Shot and Headshot Booster keep your gun dangerous in lane without spending much on weapon items.",
        "Compress Cooldown and Superior Cooldown bring back Ground Strike, Flog and Death Slam faster, so you dive more often.",
        "Boundless Spirit adds raw spirit power to every slam, whip and Death Slam once your core is done.",
      ],
      howToPlay: [
        "Fight in short, repeated dives: drop in, whip, jump out, then dive again when Ground Strike is back.",
        "Imbue Compress Cooldown on Death Slam so your teamfight opener is ready for almost every fight.",
        "Use your gun to finish, not to start. Your opening damage comes from the dive.",
      ],
      skillOrder: ["Flog", "Grapple", "Death Slam", "Ground Strike"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Nearly every spirit Lash buys it. Bonus damage on your next big dive." },
          { item: "Extra Spirit", why: "More damage on every ability, and it builds into Improved Spirit." },
          { item: "Extra Charge", why: "Two Ground Strikes. More dives per fight is the whole idea of the build." },
        ],
        mid: [
          { item: "Mystic Shot", why: "Your gun spike: a spirit damage bullet every few seconds, cheap and strong in lane." },
          { item: "Extra Stamina", why: "More air jumps means more height before each Ground Strike." },
          { item: "Tankbuster", why: "Adds a chunk of damage to each big dive, and ignores spirit resist." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Every ability back faster. The signature late item of this build." },
          { item: "Boundless Spirit", why: "A large spirit power boost for every slam and whip." },
          { item: "Refresher", why: "Resets everything: two Death Slams in one fight." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Against healers and lifesteal: your spirit hits cut their healing." },
        { item: "Unstoppable", why: "When the enemy keeps stunning you out of Death Slam." },
        { item: "Greater Expansion", why: "Wider Ground Strike and longer Death Slam range, to catch more heroes." },
      ],
      weakAgainst: [
        "Spirit resist stacked on the enemy carry.",
        "Long, drawn-out poke fights where you can't find a safe dive.",
      ],
      coreItems: ["Mystic Shot", "Superior Cooldown", "Compress Cooldown", "Boundless Spirit"],
    },
    {
      id: "carpet-slam",
      name: "Pure spirit slam",
      idea: "All-in spirit Lash: get as high as possible, nuke a group with Ground Strike, then lock them down with Death Slam.",
      why: [
        "Ground Strike scales with fall height and spirit power, so stamina, range and spirit items turn it into a nuke.",
        "Magic Carpet lifts you high, and Ground Strike ends the flight in a dive from far above the fight.",
        "Healbane and Enchanter's Emblem give you anti-heal and spirit resist while you sit in the middle of their team.",
      ],
      howToPlay: [
        "Play for the teamfight, not the duel. One dive into a clump is worth more than chasing one hero.",
        "Climb before every fight: ledges, Grapple resets and stamina. Never dive from the ground.",
        "This build has no gun. If your dive misses, back off and wait for cooldowns instead of shooting it out.",
      ],
      skillOrder: ["Flog", "Grapple", "Death Slam", "Ground Strike"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you on each hero shot, the sustain this build has in lane without Headshot Booster." },
          { item: "Mystic Burst", why: "Bonus damage on the dive. Almost every spirit Lash buys it by minute 3." },
          { item: "Quicksilver Reload", why: "Extra spirit damage on the dive. Imbue it on Ground Strike." },
          { item: "Improved Spirit", why: "Bought early: raw spirit power for every Ground Strike." },
        ],
        mid: [
          { item: "Healbane", why: "Your dive hits several heroes, and every one of them heals less afterwards." },
          { item: "Mystic Expansion", why: "Imbue it on Ground Strike for a wider landing that hits the whole clump." },
          { item: "Stamina Mastery", why: "One more air jump or dash, so you dive from higher every time." },
          { item: "Enchanter's Emblem", why: "Spirit resist, spirit power and shorter cooldowns while you stay above 65% health." },
        ],
        late: [
          { item: "Greater Expansion", why: "Bigger Ground Strike and longer Death Slam range. Half of these Lashes buy it." },
          { item: "Magic Carpet", why: "Fly high above the fight, then Ground Strike down. It also gets you out." },
          { item: "Refresher", why: "Two full combos in one fight, including Death Slam." },
        ],
      },
      situational: [
        { item: "Counterspell", why: "Against one big spell that ruins your dive, like Soul Exchange: parry it as you land." },
        { item: "Unstoppable", why: "Very late, when their stuns keep cancelling your Death Slam." },
        { item: "Tankbuster", why: "Against tanky teams, where your dives must hurt high-health heroes." },
      ],
      weakAgainst: [
        "Spread-out teams: a slam that hits one hero isn't enough.",
        "Anti-air crowd control that stops you in the air, like Knockdown or a stun on landing.",
      ],
      coreItems: ["Magic Carpet", "Enchanter's Emblem", "Healbane", "Improved Spirit", "Greater Expansion"],
    },
  ],
  mistakes: [
    {
      mistake: "Using Ground Strike from the ground.",
      why: "Its damage comes from fall height. On the ground it barely hurts.",
      instead: "Jump, air dash or Grapple up first. Ledges count too.",
    },
    {
      mistake: "Spending both Grapple and your stamina on the way in.",
      why: "You land in the enemy team with no way out.",
      instead: "Keep one Grapple or a full stamina bar to leave, or grapple back to an ally.",
    },
    {
      mistake: "Casting Death Slam on one hero.",
      why: "It has a very long cooldown and can grab up to six. One target wastes most of it.",
      instead: "Finish single targets with dive, whip and gun. Save the ultimate for three or more.",
    },
    {
      mistake: "Starting Death Slam in front of an enemy stun.",
      why: "You channel for over two seconds, and a stun or silence can break it.",
      instead: "Wait for their stun to be used, or buy Unstoppable before the channel.",
    },
    {
      mistake: "Throwing your Death Slam victims away from your team.",
      why: "They land safe, and the stun is wasted on nobody's damage.",
      instead: "Look at your team, a wall or a ledge before the channel ends.",
    },
    {
      mistake: "Losing line of sight during Death Slam.",
      why: "Enemies that leave sight or range during the latch aren't grabbed.",
      instead: "Cast from above, where walls don't block your view, and throw early if one is leaving.",
    },
    {
      mistake: "Whipping with Flog at troopers when a hero is near.",
      why: "Flog heals you much more off heroes, and the slow matters on heroes.",
      instead: "Keep Flog for hero trades unless you need it to clear a wave fast.",
    },
    {
      mistake: "Diving the tank.",
      why: "A tank survives your combo, and the enemy carry shoots you while you stand there.",
      instead: "Dive the backline carry or support, the heroes who die to one Ground Strike plus Flog.",
    },
    {
      mistake: "Walking along the lane floor.",
      why: "You give up height, the source of both your damage and your surprise.",
      instead: "Travel on rooftops and ledges so every fight starts with you above them.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lady Geist",
        why: "You dive her, and Soul Exchange swaps her low health for your high health. Bait it out before you commit, and buy spirit resist.",
      },
      {
        hero: "Seven",
        why: "Static Charge stuns you as you land and can stop Death Slam. Dive him only after he spends it, and fight away from his Storm Cloud.",
      },
      {
        hero: "Abrams",
        why: "He out-sustains your dive and his Shoulder Charge and Seismic Impact can interrupt Death Slam. Ignore him and dive his backline.",
      },
    ],
    easy: [
      {
        hero: "Sinclair",
        why: "Fragile and slow to escape. Dive him when his Spectral Assistant is far away, so he can't swap out.",
      },
      {
        hero: "Infernus",
        why: "His burn builds up from his gun, and Flog cuts his fire rate. Whip him early in every trade.",
      },
      {
        hero: "Deadman Danny",
        why: "He spends a lot of time flying in the open. Grapple reaches him in the air, and Death Slam can pull him out of the sky.",
      },
    ],
  },
};
