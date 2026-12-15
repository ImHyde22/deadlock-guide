import type { HeroGuide } from "../types";

export const baba: HeroGuide = {
  writtenFor: "11-30-2026",
  job: "Walk into fights on your bench, steal the enemy's spirit with Threadsap, and turn their whole team into pigeons with your ultimate.",
  tldr: [
    "Lane: hit both enemies with Threadsap, then shoot. Your bullets only deal bonus spirit damage while you hold stolen spirit.",
    "After lane: brawl up close with Granny Long Legs and Torment Pulse, and throw Brew where it changes the fight.",
    "Your trick: Baba's Brew cycles between barrier, silence and burn. Pause it on the effect you need before you throw.",
  ],
  abilities: {
    1: [
      "The thread follows your crosshair before it bursts. Sweep it across several enemies instead of aiming at one.",
      "Max it first. Its second upgrade cuts the cooldown a lot, and the last one adds a charge and a pull.",
      "Dispel Magic removes the steal and your stolen spirit. If they use it, thread them again once it's on cooldown.",
    ],
    2: [
      "This is your fighting stance, not just a speed boost. Activate it as the fight starts, for the debuff and melee resist.",
      "Light melee kicks enemies away. Use it to peel a diver off you, or to kick a Soul Urn carrier: melee knocks the Urn loose.",
      "Heavy melee slams, knocks up and slows. Use it to keep a low enemy in reach instead of kicking them away.",
      "Hold crouch or slide to charge a high jump. It reaches high ground and gets you out of a bad spot.",
    ],
    3: [
      "Watch the pot as it brews. Pause on the effect you want, then throw.",
      "Silence is the best pick before a fight: thrown on an enemy caster, it stops their next combo or escape.",
      "The burn lowers spirit resist. Throw it first, then follow with Threadsap and your ultimate for more damage.",
      "Throw the barrier on allies who are about to be focused, not on yourself after you are already low.",
    ],
    4: [
      "Keep your crosshair on the targets. Damage and hex length grow with bread, and bread builds over about 4 seconds.",
      "A stun ends the channel early. Cast it from a flank, after the enemy's main stun is used.",
      "The hex is your team's window. Call it out so they burst the pigeons before they turn back.",
      "Divine Barrier blocks it and Indomitable prevents the pigeon hex. Pick other targets when you see those items.",
    ],
  },
  phases: {
    laning: {
      where: "Close behind your troopers, near enough to thread both enemy heroes at once.",
      goal: "Win trades with Threadsap plus bullets and keep your health up with regen.",
      do: [
        "Thread both enemies in one sweep, then shoot whoever is closer while the steal lasts.",
        "Secure your orbs between threads, and save your trades for when Threadsap is ready.",
        "Use Granny Long Legs to chase a low enemy, or to kick a diver off you.",
      ],
      spike: "Your second Threadsap upgrade: the much shorter cooldown means the steal is almost always up.",
    },
    mid: {
      where: "In the middle of small fights and around the Soul Urn, on your bench.",
      goal: "Brawl in close fights and win objectives with your silence and barrier.",
      do: [
        "Walk into the fight on Granny Long Legs. Torment Pulse, if you bought it, hits the two closest enemies on its own.",
        "Kick the Soul Urn carrier: light melee drops the Urn.",
        "Save Brew silence for the moment the enemy casters start their combo.",
      ],
      spike: "Torment Pulse around minute 10, the item that turns you into a real brawler.",
    },
    late: {
      where: "At the side of the fight, close enough to cover their team with Feed The Birds.",
      goal: "Start teamfights with a full-bread ultimate on as many enemies as possible.",
      do: [
        "Wait for the enemy team to group at an objective, then channel from a flank.",
        "Brew burn on the group first, then Feed The Birds, so the pigeons hit through lower spirit resist.",
        "If you are being focused, cancel the plan: Granny Long Legs out, then come back for the next fight.",
      ],
      spike: "Greater Expansion: a wider ultimate and Brew catch more heroes.",
    },
  },
  playstyles: [
    {
      id: "spirit-brawler",
      name: "Spirit brawler",
      idea: "The main build: a sturdy brawler whose aura, steals and brews do damage while you walk through the enemy team.",
      why: [
        "Torment Pulse does damage just by being near enemies, and Granny Long Legs keeps you near them with speed and melee resist.",
        "Cooldown and duration items keep Threadsap's steal up and Granny Long Legs active for more of each fight.",
        "Expansion items widen Threadsap, Brew and Feed The Birds, so each cast catches more heroes.",
      ],
      howToPlay: [
        "Be in the fight, not behind it. Your aura and kicks need you close.",
        "Spend Threadsap on as many heroes as you can, then keep shooting. Your bullets carry their stolen spirit.",
        "Late, stop chasing. Your ultimate and Brew decide fights from the side, so hold them for the grouped enemy.",
      ],
      skillOrder: ["Threadsap", "Baba's Brew", "Granny Long Legs", "Feed The Birds"],
      items: {
        laning: [
          { item: "Extra Charge", why: "A second Threadsap. Nearly every high-rank Baba buys it first." },
          { item: "Mystic Regeneration", why: "Each thread on two heroes stacks regen, so you out-trade the lane." },
          { item: "Mystic Expansion", why: "Imbue on Threadsap for a wider burst that hits both lane enemies." },
        ],
        mid: [
          { item: "Torment Pulse", why: "Free damage on the two closest enemies while you brawl. The build's big spike." },
          { item: "Reactive Barrier", why: "A shield when you get stunned or silenced, the usual answer to your engage." },
          { item: "Healbane", why: "Your steady spirit damage cuts the enemy's healing in every fight." },
        ],
        late: [
          { item: "Superior Duration", why: "Longer Granny Long Legs, so you stay sturdy for the whole fight." },
          { item: "Superior Cooldown", why: "More threads, more brews and more bench time." },
          { item: "Greater Expansion", why: "Bigger range and radius on every cast, most of all your ultimate." },
        ],
      },
      situational: [
        { item: "Compress Cooldown", why: "Imbue on Threadsap so your bullet bonus is up more often." },
        { item: "Escalating Exposure", why: "Late damage: your constant spirit ticks stack it fast." },
        { item: "Duration Extender", why: "A cheaper step toward Superior Duration in the mid game." },
      ],
      weakAgainst: [
        "Dispel Magic and debuff cleanses, which wipe your steal.",
        "Long-range teams that kite you while your bench is on cooldown.",
      ],
      coreItems: ["Torment Pulse", "Superior Cooldown", "Compress Cooldown", "Greater Expansion", "Healbane"],
    },
    {
      id: "bullet-brawler",
      name: "Bullet brawler",
      idea: "Lean on Threadsap's bullet bonus: more bullets, faster, so every second of stolen spirit turns into more damage.",
      why: [
        "While you hold stolen spirit, every bullet deals bonus spirit damage. Swift Striker and Titanic Magazine mean more bullets in that window.",
        "Spirit Lifesteal heals you off that bonus spirit damage, so long fights keep you topped up.",
        "Toxic Bullets adds a bleed and a healing cut, and Rapid Recharge gives more threads to keep the bonus active.",
      ],
      howToPlay: [
        "Thread, then shoot without stopping. Reloading during the steal wastes your best damage.",
        "Fight at shotgun-to-mid range on Granny Long Legs, where you can keep shooting while you move.",
        "This version has less free aura damage, so make sure every thread lands before you commit.",
      ],
      skillOrder: ["Threadsap", "Baba's Brew", "Granny Long Legs", "Feed The Birds"],
      items: {
        laning: [
          { item: "Extra Charge", why: "A second thread, still the first buy." },
          { item: "Mystic Regeneration", why: "Regen from your thread hits, to keep trading in lane." },
          { item: "Mystic Vulnerability", why: "Lowers spirit resist, so your bonus bullet damage hits harder." },
        ],
        mid: [
          { item: "Titanic Magazine", why: "Double ammo, so you don't reload in the middle of a steal." },
          { item: "Swift Striker", why: "Faster fire rate means more bonus spirit hits per thread." },
          { item: "Spirit Lifesteal", why: "Heals you off every bonus spirit hit from your bullets." },
        ],
        late: [
          { item: "Superior Duration", why: "Longer Granny Long Legs, so you keep shooting on the move." },
          { item: "Escalating Exposure", why: "Every bullet's spirit hit stacks more spirit damage on the target." },
        ],
      },
      situational: [
        { item: "Toxic Bullets", why: "Against healers and tanks: a bleed and a healing cut on top of your bullets." },
        { item: "Rapid Recharge", why: "Two more Threadsap charges, so the steal almost never drops." },
        { item: "Bullet Resilience", why: "Against gun teams, which this build fights at close range." },
      ],
      weakAgainst: [
        "Bullet resist and evasion items, which blunt your gun damage.",
        "Teams that wait out your steal before they fight back.",
      ],
      coreItems: ["Toxic Bullets", "Swift Striker", "Titanic Magazine", "Spirit Lifesteal", "Rapid Recharge"],
    },
  ],
  mistakes: [
    {
      mistake: "Aiming Threadsap like a normal shot.",
      why: "It bursts along the whole path it drew. A straight line at one hero wastes its reach.",
      instead: "Drag your crosshair through every enemy in range before it bursts.",
    },
    {
      mistake: "Threading and then not shooting.",
      why: "Half of Threadsap's value is the bullet bonus, and it fades when the steal ends.",
      instead: "Shoot right after every thread lands, and reload before you throw it.",
    },
    {
      mistake: "Throwing Brew without looking at it.",
      why: "The effect is random. A barrier thrown on the enemy, or silence on your own team, does nothing for you.",
      instead: "Pause on the effect you need, then throw it where it helps.",
    },
    {
      mistake: "Brewing out in the open.",
      why: "You can't shoot while you brew, so you are a free target.",
      instead: "Brew behind cover or behind your frontline, then step out to throw.",
    },
    {
      mistake: "Starting Feed The Birds while the enemy's stun is ready.",
      why: "A stun ends the channel early, and the cooldown is long.",
      instead: "Wait for their stun or pull to go out, or cast from a flank where they can't reach you.",
    },
    {
      mistake: "Switching targets during Feed The Birds.",
      why: "Bread builds per target over several seconds. Moving your aim around gives everyone a weak hex.",
      instead: "Hold your aim on the group, ideally three or more heroes standing together.",
    },
    {
      mistake: "Kicking a low enemy to safety.",
      why: "Light melee knocks them far away, often out of your reach.",
      instead: "Use heavy melee: it slows them and keeps them next to you.",
    },
    {
      mistake: "Using Granny Long Legs just to walk to lane.",
      why: "It's your fight stance. On cooldown, you lose your debuff and melee resist when you need them.",
      instead: "Use ziplines to travel and keep the bench for fights or real escapes.",
    },
    {
      mistake: "Ignoring Dispel Magic on the enemy team.",
      why: "It wipes your steal and your stolen spirit in one click.",
      instead: "Watch for it, let them use it, then thread again.",
    },
  ],
  matchups: {
    hard: [
      {
        hero: "Lash",
        why: "He drops on you from the air, and Death Slam lifts and stuns you, which ends your ultimate. Keep Reactive Barrier and don't channel Feed The Birds while his slam is ready.",
      },
      {
        hero: "Lady Geist",
        why: "Life Drain heals through your chip damage, and Soul Exchange swaps her low health for yours. Buy Healbane and silence her with Brew before she swaps.",
      },
    ],
    easy: [
      {
        hero: "Bebop",
        why: "Exploding Uppercut is melee damage, which Granny Long Legs resists. A Brew silence also shuts off his hook and bomb.",
      },
      {
        hero: "Wraith",
        why: "Full Auto and her cards lean on spirit, which Threadsap steals. A Brew silence stops Project Mind, her escape.",
      },
    ],
  },
};
