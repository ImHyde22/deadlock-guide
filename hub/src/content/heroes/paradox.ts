import type { HeroGuide } from "../types";

export const paradox: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Hit from long range, freeze one enemy in time, then swap them into your team for a free kill.",
  tldr: [
    "Lane: poke from long range with Kinetic Carbine and your gun, and heal with Restorative Shot.",
    "After lane: hunt picks with a teammate. Freeze a target, swap them over, then trap them with Time Wall.",
    "Your trick: Carbine first, Swap second. A time-stopped target can't dodge the Swap, and a missed Swap is a long wait.",
  ],
  abilities: {
    1: [
      "Throw it before your burst. Every pulse that hits adds a damage amp on that target for your own damage, for 8 seconds.",
      "Each pulse grows the area. Throw it at their feet in a corridor so they have to run far to escape.",
      "Your second point goes here for the cooldown cut. It makes it a cheap poke and wave clear in lane.",
    ],
    2: [
      "Your team's bullets that pass through it fly faster and hit harder. Shoot through your own wall.",
      "Enemy bullets and projectiles stop on it. Drop it between a sniper and your team, or in front of a carry who is shooting at you.",
      "Enemies who touch it are slowed hard. After the second upgrade they are also silenced.",
      "The last upgrade gives it charges: enough walls to box in one target.",
    ],
    3: [
      "Charge it behind cover. You move faster while charging and can hold the full charge for a few seconds, then peek and fire.",
      "Its damage grows with your weapon damage. That's why even spirit-leaning Paradox builds buy some gun items.",
      "Max it first: the second upgrade cuts 12 seconds off the cooldown, the last adds a lot of damage.",
    ],
    4: [
      "You land where they stood. Look at what is around the target before you press it.",
      "The first upgrade gives you a barrier on swap, so you survive landing in a bad spot.",
      "The last upgrade swaps every enemy near your target. Late, one Swap can drag two or three heroes into your team.",
    ],
  },
  phases: {
    laning: {
      where: "Back of the lane, behind your troopers, far from the enemy heroes.",
      goal: "Win trades from range and heal back up without leaving lane.",
      do: [
        "Fight from beyond 15 m. Long Range and Sharpshooter only add damage past that distance.",
        "Hit an enemy hero every time Restorative Shot is ready: the heal is much bigger than from troopers.",
        "Carbine an enemy who walks up for a last hit. Their partner can't save them during the time-stop.",
      ],
      spike: "Paradoxical Swap unlocked: you can now drag a lane enemy into your Guardian or your partner.",
    },
    mid: {
      where: "On high ground or behind cover near the fight, at long range.",
      goal: "Catch one enemy, swap them into your team, and turn the kill into an objective.",
      do: [
        "Take a teammate when you gank. A Swap only works if someone is waiting where the enemy lands.",
        "During Guardian and Walker pushes, put Time Wall between your team and the defenders.",
        "Farm side lanes between picks. Gun builds need souls to keep their range damage.",
      ],
      spike: "Kinetic Carbine fully upgraded and Express Shot: every peek is now a burst.",
    },
    late: {
      where: "Behind your front line, on a flank with long sight lines.",
      goal: "Remove one enemy carry or support at the start of each fight.",
      do: [
        "Pick your Swap target before the fight: the fragile hero standing at the back.",
        "After the swap, wall the path back to their team so they can't run home.",
        "If no pick is on, keep Time Wall to block the enemy's damage for your team.",
      ],
      spike: "Paradoxical Swap's last upgrade: one cast pulls a whole group into your team.",
    },
  },
  playstyles: [
    {
      id: "sturdy-sniper",
      name: "Sturdy long-range hybrid",
      idea: "Shoot from far away with gun items that also power Kinetic Carbine, and stay healthy so those items stay switched on.",
      why: [
        "Carbine's damage grows with weapon damage, so every gun item makes your main ability hit harder too.",
        "Hollow Point and Battle Vest only work above 65% health. Fortitude and Extra Health keep you there between peeks.",
        "A full Carbine hit is big enough to trigger Tankbuster, and Mystic Reverb on Carbine adds splash, a slow and lifesteal.",
      ],
      howToPlay: [
        "Peek, shoot, step back. Let Fortitude refill you before the next peek.",
        "Avoid chip damage. Losing a little health turns off part of your damage.",
        "Open every fight with Carbine on the target your team can reach, then keep shooting them.",
      ],
      skillOrder: ["Kinetic Carbine", "Paradoxical Swap", "Time Wall", "Pulse Grenade"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Heals you off your long-range pokes, so you never walk back to base." },
          { item: "Battle Vest", why: "Bullet resist for lane, plus gun damage while you're healthy." },
          { item: "Opening Rounds", why: "Extra damage on targets above half health, which is when your Carbine opens fights." },
          { item: "Long Range", why: "Big damage bonus past 15 m, exactly where Paradox fights." },
        ],
        mid: [
          { item: "Fortitude", why: "Nine in ten in this group buy it: health and regen that keep your health bonuses on." },
          { item: "Hollow Point", why: "More gun damage and bullet resist shred while you're healthy." },
          { item: "Express Shot", why: "A double shot every few seconds. Follow each Carbine with it." },
        ],
        late: [
          { item: "Tankbuster", why: "A full Carbine hit triggers it, and it ignores spirit resist." },
          { item: "Compress Cooldown", why: "Imbue it on Kinetic Carbine to freeze and burst more often." },
          { item: "Mystic Reverb", why: "Imbue it on Kinetic Carbine: slow, splash and lifesteal on every hit." },
        ],
      },
      situational: [
        { item: "Counterspell", why: "Against big spell engages: parry the ability and heal." },
        { item: "Bullet Resilience", why: "When enemy gun carries keep winning your long-range duels." },
        { item: "Spirit Burn", why: "Late, against healers: your Carbine plus Pulse Grenade can set it off." },
      ],
      weakAgainst: [
        "Divers who close the distance: your range damage does nothing up close.",
        "Constant poke that keeps you under 65% health.",
      ],
      coreItems: ["Fortitude", "Hollow Point", "Opening Rounds", "Mystic Reverb", "Extra Health"],
    },
    {
      id: "mobile-sniper",
      name: "Mobile marksman",
      idea: "The same long-range plan, but you swap the health for stamina and headshot damage, and win by dodging.",
      why: [
        "Charging Carbine in the air boosts your air jumps and dashes. Stamina Mastery gives you more of them.",
        "Carbine gets bonus damage on headshots, and Headshot Booster adds more for players who aim well.",
        "Sharpshooter's long range plus Express Shot's double shot gives the most burst per peek.",
      ],
      howToPlay: [
        "Never stand still. Shoot from the air or right after a dash, then move to a new angle.",
        "Take high ground and fight from places divers have to climb to reach.",
        "You have less health than the sturdy build, so leave a fight early once you are focused.",
      ],
      skillOrder: ["Kinetic Carbine", "Paradoxical Swap", "Time Wall", "Pulse Grenade"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Sustain from your pokes, still the first buy." },
          { item: "Headshot Booster", why: "A burst of extra damage on your next headshot, if you can land them." },
          { item: "Long Range", why: "Bought by seven in ten: more damage past 15 m." },
        ],
        mid: [
          { item: "Sharpshooter", why: "Huge long-range damage, faster bullets and zoom." },
          { item: "Extra Stamina", why: "One more dash, and the step toward Stamina Mastery." },
          { item: "Stamina Mastery", why: "An extra air jump or dash, the signature of this build." },
          { item: "Express Shot", why: "Fast, heavy double shot that's easy to land at long range." },
        ],
        late: [
          { item: "Tankbuster", why: "Bonus damage on your big Carbine hits against tanky targets." },
          { item: "Superior Cooldown", why: "More Carbines, more Swaps, more walls." },
          { item: "Mystic Reverb", why: "Imbue it on Kinetic Carbine: slow and splash so the target can't run." },
        ],
      },
      situational: [
        { item: "Spirit Resilience", why: "When spirit casters reach you, since this build skips health." },
        { item: "Crippling Headshot", why: "Late, if you're landing headshots and the enemy heals or stacks resist." },
      ],
      weakAgainst: [
        "Burst damage: one mistake and your low health is gone.",
        "Slows and stuns that take away your movement.",
      ],
      coreItems: ["Stamina Mastery", "Long Range", "Sharpshooter", "Express Shot", "Headshot Booster"],
    },
    {
      id: "spirit-pickmaker",
      name: "Stealth pick-maker",
      idea: "Sneak into Swap range, freeze a target twice, and lock them in longer Time Walls.",
      why: [
        "Superior Duration and Duration Extender make Time Wall and Pulse Grenade last longer, so trapped targets stay trapped.",
        "Shadow Weave gets you into Swap range unseen, and its ambush bonus boosts your opening burst.",
        "Echo Shard resets Kinetic Carbine: one freeze to land the Swap, a second to hold them after it.",
      ],
      howToPlay: [
        "Stealth to a side angle where your team can still reach the target, then Carbine and Swap.",
        "Slowing Hex stops the target from dashing out of your walls.",
        "Keep Warp Stone for after the Swap, when you've landed next to their team.",
      ],
      skillOrder: ["Kinetic Carbine", "Paradoxical Swap", "Time Wall", "Pulse Grenade"],
      items: {
        laning: [
          { item: "Restorative Shot", why: "Lane sustain, the same start as every Paradox." },
          { item: "Mystic Shot", why: "A spirit damage bullet every few seconds for lane poke." },
          { item: "Sprint Boots", why: "This build roams. Faster sprint gets you to ganks sooner." },
        ],
        mid: [
          { item: "Slowing Hex", why: "Seven in ten buy it: no dashes or movement items out of your trap." },
          { item: "Duration Extender", why: "Imbue it on Time Wall so your trap and its silence hold longer." },
          { item: "Superior Duration", why: "Everything lasts longer, including your walls and grenade." },
          { item: "Shadow Weave", why: "Stealth to reach Swap range, with bonus damage when you strike." },
        ],
        late: [
          { item: "Superior Cooldown", why: "More Swaps and more walls per fight." },
          { item: "Echo Shard", why: "Imbue it on Kinetic Carbine for a second freeze right away." },
          { item: "Compress Cooldown", why: "Imbue it on Paradoxical Swap so you get a pick nearly every fight." },
        ],
      },
      situational: [
        { item: "Warp Stone", why: "An escape after a Swap leaves you in the enemy team." },
        { item: "Greater Expansion", why: "Wider walls and a bigger grenade when the enemy fights grouped." },
      ],
      weakAgainst: [
        "Area damage that reveals you in stealth before you reach range.",
        "Dispel Magic and Counterspell, which free the target from your combo.",
      ],
      coreItems: ["Echo Shard", "Duration Extender", "Superior Duration", "Shadow Weave", "Warp Stone"],
    },
  ],
  mistakes: [
    {
      mistake: "Swapping into the middle of the enemy team.",
      why: "You land where the target stood, often surrounded, while they get a free walk to your team.",
      instead: "Swap targets standing at the edge of their team, and only when you can survive the landing spot.",
    },
    {
      mistake: "Swapping when your team isn't close.",
      why: "The enemy lands next to nobody and simply walks back, and you're now near their team.",
      instead: "Swap only when two or more teammates can hit the spot where the target lands.",
    },
    {
      mistake: "Swapping tanks.",
      why: "A tank in your team is what they want: they survive and start the fight for free.",
      instead: "Swap fragile carries and supports from the back of their team.",
    },
    {
      mistake: "Firing Kinetic Carbine half-charged.",
      why: "A short charge does less damage and a shorter time-stop.",
      instead: "Wait for the full charge before you fire, even if the target gets a second to move.",
    },
    {
      mistake: "Using Time Wall only as a shield.",
      why: "It also slows enemies who touch it, and silences them after the second upgrade.",
      instead: "Place it across the escape path of an enemy you've just frozen or swapped.",
    },
    {
      mistake: "Dropping Time Wall before the enemy starts shooting.",
      why: "It only lasts a few seconds, so an early wall is gone when their damage arrives.",
      instead: "Place it when their carry opens fire, or right after a Swap lands.",
    },
    {
      mistake: "Spending Kinetic Carbine on troopers.",
      why: "It's your kill threat and your Swap setup, on a 28-second cooldown.",
      instead: "Keep it for heroes. Clear waves with your gun and Pulse Grenade.",
    },
    {
      mistake: "Swapping into a waiting Counterspell.",
      why: "A parried Swap does nothing and your ultimate is gone.",
      instead: "Watch heroes who carry Counterspell, and swap them after their parry is used.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Abrams",
        why: "Swapping him into your team hands him the engage he wants. Keep your distance, Time Wall his charge path to slow him, and swap someone else.",
      },
      {
        hero: "Haze",
        why: "She reaches you invisible, and you're weak up close. Stand near teammates and keep Time Wall: a wall between you stops Bullet Dance's bullets.",
      },
    ],
    easy: [
      {
        hero: "Vindicta",
        why: "Time Wall stops her long-range shots, and Swap drags her out of her safe sniping spot into your team.",
      },
      {
        hero: "Grey Talon",
        why: "Fragile, and his long-range arrows stop on your Time Wall. Carbine him while he glides in Rain of Arrows, when he can't dodge.",
      },
    ],
  },
};
