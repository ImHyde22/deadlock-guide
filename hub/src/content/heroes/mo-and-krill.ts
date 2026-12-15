import type { HeroGuide } from "../types";

export const moAndKrill: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Burrow under the enemy, spin them up, and hold their most dangerous hero in Combo while your team kills them.",
  tldr: [
    "Lane: stay close and trade with Scorn and your shotgun. Scorn's heal keeps you in lane.",
    "After lane: gank side lanes with Burrow and turn every Combo kill into permanent max health.",
    "Your trick: Burrow, pop out on top of the enemy, then Combo while they're still in the air from the spin.",
  ],
  abilities: {
    1: [
      "The cooldown is short. In a fight, cast it every time it comes back: it's most of your sustain.",
      "Its range is wide, so it hits divers around your carry too. Use it while peeling, not just while diving.",
      "The last upgrade adds a stacking damage debuff. Cast it early in a fight so your Combo and spin hit harder.",
    ],
    2: [
      "Pop out right under enemies: the spin only damages what's near you when you emerge.",
      "Hero damage slows you while underground. Tunnel behind cover, not across their line of fire.",
      "The last upgrade cuts the cooldown a lot and adds speed. That's why it's maxed first.",
      "The second upgrade makes you stay under much longer, so you can come from far away or from behind.",
    ],
    3: [
      "Disarm stops guns, not spells. Spray it on the gun carry who's shooting you or your team.",
      "Use it to save an ally: a disarmed carry can't finish them.",
      "The slow from the second upgrade stops heroes from dashing out of your spin.",
    ],
    4: [
      "Short range: you must be right next to the target. Get in with Burrow or Warp Stone first.",
      "The second upgrade gives big bullet resist during the hold, so you survive Comboing inside their team.",
      "Your team does the killing. Call the Combo so they shoot the held target.",
      "The first upgrade gives full lifesteal during the hold, so Combo heals you too.",
    ],
  },
  phases: {
    laning: {
      where: "Right on the enemy heroes, near the troopers so Scorn hits both.",
      goal: "Out-heal the enemy lane with Scorn and grab a kill once Burrow has two points.",
      do: [
        "Scorn when an enemy hero and the wave are both in range: you farm and heal at once.",
        "Shoot when the enemy reloads. Your shotgun hurts up close, so stay at short range.",
        "When your partner can follow up, Burrow under the enemy and spin them.",
      ],
      spike: "Quicksilver Reload plus your Combo unlock: Burrow, spin, Combo can kill a lane hero.",
    },
    mid: {
      where: "Under the side lanes, moving between ganks.",
      goal: "Catch lone heroes and stack Combo kills for max health.",
      do: [
        "Burrow toward a hero who's farming alone, then pop out beside them.",
        "Before a team fight, take a pick on whoever wanders off the group.",
        "Use Combo to drop the Soul Urn carrier: the stun knocks it out of their hands.",
      ],
      spike: "Torment Pulse: your spin and aura now chip everyone around you.",
    },
    late: {
      where: "Front of the team, close to the enemy carry.",
      goal: "Remove one key enemy from the fight with Combo, then peel for your own carry.",
      do: [
        "Pop out of Burrow on their backline, not on their front line.",
        "If you're the only peel, stay near your carry and disarm or Combo whoever dives them.",
        "After the fight, keep Burrow ready to escape or to chase a fleeing enemy.",
      ],
      spike: "Superior Duration: longer spin, longer disarm, longer burrow.",
    },
  },
  playstyles: [
    {
      id: "cooldown-roamer",
      name: "Cooldown roamer",
      idea: "Roam the map for picks, and shrink every cooldown so you Burrow and Combo again before the enemy recovers.",
      why: [
        "Trophy Collector pays for every kill and assist, and Mo joins most ganks.",
        "Compress Cooldown and Superior Cooldown bring Burrow back faster: more ganks, more escapes.",
        "Phantom Strike gives a second way to reach a target from far away, then Combo them.",
      ],
      howToPlay: [
        "Rotate after every wave. Your value is in kills on other lanes, not farming your own.",
        "Look for heroes alone in the jungle or at a side Guardian.",
        "Late, use Phantom Strike onto the carry, then Combo while they're disarmed.",
      ],
      skillOrder: ["Burrow", "Scorn", "Combo", "Sand Blast"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Almost every high-rank Mo starts with it: bonus damage on a big Scorn or spin hit." },
          { item: "Quicksilver Reload", why: "Imbue it on Scorn: extra damage, so more healing, plus a full reload." },
          { item: "Trophy Collector", why: "Every assist stacks souls and sprint. Buy it early, before the ganks start." },
        ],
        mid: [
          { item: "Torment Pulse", why: "Free damage on the two closest enemies while you spin and Combo." },
          { item: "Healbane", why: "Your spin and Scorn cut the enemy's healing, so your picks don't heal back up." },
          { item: "Warp Stone", why: "A short, cheap gap closer for when Burrow is on cooldown." },
          { item: "Compress Cooldown", why: "Imbue it on Burrow so you can gank again sooner." },
        ],
        late: [
          { item: "Superior Cooldown", why: "Every ability back sooner: more Burrows, Scorns and Combos per fight." },
          { item: "Superior Duration", why: "Longer spin and longer disarm for the same cooldown." },
          { item: "Phantom Strike", why: "Teleport to a backline carry from far away and disarm them before your Combo." },
        ],
      },
      situational: [
        { item: "Duration Extender", why: "Imbue it on Burrow if you want a longer spin before Superior Duration." },
        { item: "Scourge", why: "Against heavy spirit damage: spirit resist on you and an aura that burns tanks." },
        { item: "Transcendent Cooldown", why: "Late, when you have souls to spare: abilities and items both come back faster." },
      ],
      weakAgainst: [
        "Teams that group up and never leave a hero alone.",
        "Stuns ready on the target's allies, which break your Combo.",
      ],
      coreItems: ["Trophy Collector", "Compress Cooldown", "Phantom Strike", "Superior Cooldown", "Duration Extender"],
    },
    {
      id: "sticky-frontline",
      name: "Sticky frontline",
      idea: "Buy health, spirit resist and slow resist so you can stay on top of enemies and keep spinning.",
      why: [
        "Enduring Speed stops kiting heroes from slowing you before you reach them.",
        "Enchanter's Emblem gives spirit resist and shorter cooldowns while you're healthy, and Scorn keeps you healthy.",
        "Spirit Resilience covers your weak side. Casters are what usually melt a Mo in the middle of their team.",
      ],
      howToPlay: [
        "Be first in. You're the one who takes the stuns so your team doesn't.",
        "Stay inside the fight and keep Scorn on cooldown. It's your heal and your damage.",
        "Fewer players in this group reach late items, so make your mid-game fights count.",
      ],
      skillOrder: ["Burrow", "Scorn", "Combo", "Sand Blast"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Your standard first item, for one big hit every few seconds." },
          { item: "Quicksilver Reload", why: "Almost every player in this group buys it by minute 4." },
          { item: "Sprint Boots", why: "Get to the next lane and back into fights faster." },
        ],
        mid: [
          { item: "Enduring Speed", why: "Seven in ten in this group buy it. Slows don't stop you reaching your target." },
          { item: "Torment Pulse", why: "Health, melee resist and constant damage while you stand in the enemy team." },
          { item: "Enchanter's Emblem", why: "Spirit resist plus cooldowns and spirit while you stay above 65% health." },
        ],
        late: [
          { item: "Spirit Resilience", why: "Big spirit resist, and more when you drop under half health." },
          { item: "Superior Duration", why: "Longer spin and disarm once your defense is in place." },
        ],
      },
      situational: [
        { item: "Healbane", why: "Most players in this group buy it mid game. Rush it against healers." },
        { item: "Warp Stone", why: "When kiting heroes keep escaping even with Enduring Speed." },
      ],
      weakAgainst: [
        "Gun carries with anti-heal: little bullet resist here, and your healing gets cut.",
        "Long games where the spirit damage builds fall off less than you do.",
      ],
      coreItems: ["Enduring Speed", "Enchanter's Emblem", "Spirit Resilience", "Quicksilver Reload", "Healbane"],
    },
    {
      id: "spirit-spin",
      name: "Spirit spin",
      idea: "Stack spirit power so every spin, Scorn and Combo hits hard, and kill heroes, not just hold them.",
      why: [
        "Burrow's spin, Scorn and the last Combo upgrade all scale with spirit power.",
        "Cold Front slows everyone near you, so they stay inside the spin for its whole duration.",
        "Tankbuster hits for a share of current health, so tanks can't ignore your spin.",
      ],
      howToPlay: [
        "Pop out in the middle of two or three enemies, then Cold Front so they can't walk out.",
        "Your Combo now kills alone more often. Use it on squishy heroes for the max health.",
        "Pick fights where the enemy is grouped. This build is at its best hitting many heroes at once.",
      ],
      skillOrder: ["Burrow", "Scorn", "Combo", "Sand Blast"],
      items: {
        laning: [
          { item: "Mystic Burst", why: "Bonus damage on your first big hit, and it builds into Tankbuster." },
          { item: "Quicksilver Reload", why: "Extra damage on Scorn, the base of this build's damage." },
          { item: "Cold Front", why: "Half the players in this group buy it in lane: a slow that keeps them in the spin." },
        ],
        mid: [
          { item: "Torment Pulse", why: "The most-bought mid item here: more spirit damage on everyone near you." },
          { item: "Healbane", why: "Spirit damage that cuts healing: your many hits apply it to everyone." },
          { item: "Improved Spirit", why: "Raw spirit power for the spin, Scorn and Combo." },
          { item: "Warp Stone", why: "A second way in once Burrow is used." },
        ],
        late: [
          { item: "Superior Duration", why: "A longer spin means every spirit point does more damage." },
          { item: "Boundless Spirit", why: "The Improved Spirit upgrade: a big spirit power boost." },
          { item: "Tankbuster", why: "Bonus damage based on current health that ignores spirit resist." },
        ],
      },
      situational: [
        { item: "Superior Cooldown", why: "If you'd rather spin more often than harder." },
        { item: "Arctic Blast", why: "Cold Front's upgrade: a short freeze for when enemies keep dashing out." },
      ],
      weakAgainst: [
        "Spirit resist stacking on the enemy front line.",
        "Spread-out teams that never stand close enough for the spin to hit several heroes.",
      ],
      coreItems: ["Boundless Spirit", "Tankbuster", "Improved Spirit", "Cold Front"],
    },
  ],
  mistakes: [
    {
      mistake: "Popping out of Burrow too early.",
      why: "The spin only hits what's next to you, so emerging at range wastes your main damage.",
      instead: "Tunnel all the way under the enemy before you jump out.",
    },
    {
      mistake: "Using Combo while the enemy still has a stun ready.",
      why: "One stun on you ends the channel, and the cooldown is very long.",
      instead: "Wait for their stuns to go out, or buy Unstoppable late.",
    },
    {
      mistake: "Combo on the enemy tank.",
      why: "The tank survives the hold and you get no max health from it.",
      instead: "Hold the carry or the support, the hero your team can kill in time.",
    },
    {
      mistake: "Comboing with no teammate nearby.",
      why: "Combo holds the target, but your own damage rarely finishes them.",
      instead: "Use it when an ally can shoot the held target, and call it.",
    },
    {
      mistake: "Spending Scorn on troopers when a hero is close.",
      why: "Scorn heals much more off heroes, and it's on a short cooldown.",
      instead: "Line it up so an enemy hero is inside the radius.",
    },
    {
      mistake: "Disarming a caster.",
      why: "Sand Blast only stops guns. Spells still come at you.",
      instead: "Save it for the gun carry or for whoever is shooting your carry.",
    },
    {
      mistake: "Burrowing in with no plan to get out.",
      why: "Burrow is your escape too. Once it's used, you walk.",
      instead: "Go in when your team follows, or keep Warp Stone to leave.",
    },
    {
      mistake: "Tunneling across open ground under fire.",
      why: "Hero damage slows your burrow, so you arrive late or not at all.",
      instead: "Route behind walls and buildings, and use tunnel vents to travel.",
    },
    {
      mistake: "Chasing a kiting hero on foot.",
      why: "You need to be close for everything. At range, they shoot you for free.",
      instead: "Wait for Burrow, cut them off at a corner, or buy Cold Front or Enduring Speed.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Seven",
        why: "Static Charge stuns you out of Combo and he hits you from range. Combo only after his stun is used.",
      },
      {
        hero: "Warden",
        why: "Last Stand heals him and hurts you while you stand close. Back off during it, then go in once it ends.",
      },
      {
        hero: "Billy",
        why: "He brawls at your range and Chain Gang stops movement abilities. Fight him only after he spends his chain.",
      },
    ],
    easy: [
      {
        hero: "Venator",
        why: "His damage is all weapon damage, so Sand Blast shuts him off. Burrow past his traps and Combo him.",
      },
      {
        hero: "Victor",
        why: "He wants to stand next to you, which is where Scorn and your spin work. Healbane cuts his regen.",
      },
    ],
  },
  farming: [
    "Scorn clears troopers and camps in a wide radius while healing you, so you rarely need to go back.",
    "Burrow can use tunnel vents to cross the map, and is faster than walking between side lanes.",
  ],
};
