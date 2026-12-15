import type { GuideChapter } from "../types";

export const mistakes: GuideChapter = {
  id: "mistakes",
  title: "Common mistakes",
  question: "What are new players doing wrong without realising it?",
  tldr: [
    "Most lost souls come from missed orbs, idle walking and dying with haunted souls.",
    "Most lost matches come from chasing kills, fighting one at a time and pushing without troopers.",
    "Spend your souls. Unspent souls do nothing.",
  ],
  sections: [
    {
      id: "laning",
      title: "Laning",
      blocks: [{ kind: "text", body: "Small leaks in the first ten minutes add up to a whole item." }],
    },
    {
      id: "farming",
      title: "Farming and moving around",
      blocks: [{ kind: "text", body: "Your income is souls per minute. Time spent walking or dead is time earning nothing." }],
    },
    {
      id: "objectives",
      title: "Objectives",
      blocks: [{ kind: "text", body: "Kills feel good, but buildings win matches." }],
    },
    {
      id: "items",
      title: "Items",
      blocks: [{ kind: "text", body: "A plain build bought on time beats a perfect build bought late." }],
    },
    {
      id: "fighting",
      title: "Fighting",
      blocks: [{ kind: "text", body: "Most fights are lost before the first shot, by where you stand and what you've used up." }],
    },
    {
      id: "teamwork",
      title: "Teamwork",
      blocks: [{ kind: "text", body: "Six average players together beat six good players apart." }],
    },
  ],
  mistakes: [
    // Laning
    {
      mistake: "Standing so far back you can't reach the floating orbs.",
      why: "Half of every trooper's souls are in that orb, and it pops after about a second.",
      instead: "Stand where you can shoot orbs the moment troopers die, with cover beside you.",
    },
    {
      mistake: "Hunting denies instead of taking your own orbs.",
      why: "Denies cost the enemy very little. Each orb you miss costs you its full value.",
      instead: "Confirm your green orbs first. Deny orange ones only when nothing of yours is waiting.",
    },
    {
      mistake: "Three heroes in one lane early on.",
      why: "The third hero adds nothing to the lane's total, and another lane is left short-handed.",
      instead: "Stay 2-2-2 until around 10:00, then group for objectives.",
    },
    {
      mistake: "Trading shots with heroes right next to the enemy Guardian.",
      why: "It lasers anyone who shoots its heroes close by.",
      instead: "Trade when they walk up to your side, or when their wave has pulled them forward.",
    },
    {
      mistake: "Only clearing enemy waves once they reach your Walker.",
      why: "Their troopers chip your buildings for free, and you lose the orbs and lane space in between.",
      instead: "Meet each wave in front of your Guardian, or as far forward as is safe.",
    },
    // Farming
    {
      mistake: "Running everywhere on foot.",
      why: "You earn nothing while walking, and the map is big.",
      instead: "Zipline with Boost, take the teleporters for long trips and jump pads for short ones.",
    },
    {
      mistake: "Taking a fight right after a big jungle run.",
      why: "Those souls are still haunted. Die and you lose them, or hand the enemy a soul bag.",
      instead: "Buy something first, and give your souls a minute to secure.",
    },
    {
      mistake: "Supports clearing the Large camps their carry needs.",
      why: "Those souls make a much bigger difference on your carry's items.",
      instead: "Take boxes, Small camps and leftover waves. Leave Large camps to your carries.",
    },
    {
      mistake: "Not watching the clock.",
      why: "Bridge buffs, the Urn, the Rift and Mid-Boss respawns are free value if you're early and a lost fight if you're late.",
      instead: "Glance at the timer around :45 before each 5-minute mark and push your wave then.",
    },
    // Objectives
    {
      mistake: "Chasing low enemies into their base after a won fight.",
      why: "Their base turrets and respawning teammates turn your win into deaths.",
      instead: "Take the nearest building instead, then reset.",
    },
    {
      mistake: "Hitting Walkers and base buildings without troopers.",
      why: "Backdoor protection makes them take far less damage and heal.",
      instead: "Wait for your wave to arrive, then hit together.",
    },
    {
      mistake: "Standing next to a Walker the whole fight.",
      why: "Its Stomp stuns everyone within 15 m and can't be parried.",
      instead: "Fight at range or step back when it winds up.",
    },
    {
      mistake: "Trading a Walker for an early Mid-Boss.",
      why: "A Walker gives your whole team a flex slot for the rest of the match. The Mid-Boss respawns, and its revives last only 3 minutes.",
      instead: "Defend the Walker first. The Mid-Boss will still be there.",
    },
    {
      mistake: "Sitting in base with Rejuvenator credits.",
      why: "They expire after 3 minutes, unused.",
      instead: "Push the nearest objective straight after the Mid-Boss.",
    },
    // Items
    {
      mistake: "Sitting on thousands of unspent souls.",
      why: "Unspent souls give no stats, and the haunted part can be lost.",
      instead: "Buy whenever you pass a shop. Components count toward the bigger item later.",
    },
    {
      mistake: "Buying only damage.",
      why: "Dead heroes deal no damage. Rich heroes who die also give a bigger bounty and respawn slower.",
      instead: "Get a sustain item early and some health or resist in every build.",
    },
    {
      mistake: "Selling items after you've left the shop.",
      why: "You get only half the price back, and lose that item's share of your category bonus.",
      instead: "Decide before stepping out. Sell only to make room for a clear upgrade.",
    },
    {
      mistake: "Owning active items you never press.",
      why: "An unused active is an empty slot.",
      instead: "Bind actives to keys you can reach mid-fight, and use them early in the fight.",
    },
    {
      mistake: "Forgetting to spend ability points.",
      why: "An unspent point is an upgrade you've earned and aren't using.",
      instead: "Spend points as soon as you level, starting with the ability you use most.",
    },
    // Fighting
    {
      mistake: "Heavy meleeing an enemy who's waiting to parry.",
      why: "A parry stuns you for 2.75 s and you take 25% extra damage.",
      instead: "Bait the parry first (see Fighting), or just shoot.",
    },
    {
      mistake: "Jumping on a zipline while being shot.",
      why: "A hit in the first 3 s knocks you off for 15% health and a 2.5 s stun.",
      instead: "Break line of sight first, then zipline.",
    },
    {
      mistake: "Spending all your stamina to get into a fight.",
      why: "Dashes are also your escape. With none left, you can't get out.",
      instead: "Keep one dash in reserve until the fight turns your way.",
    },
    // Teamwork
    {
      mistake: "Running into fights one at a time.",
      why: "Each of you fights 1v3 and dies, and the enemy collects every bounty.",
      instead: "Wait the few seconds it takes to arrive together.",
    },
    {
      mistake: "Letting your richest player take risky fights.",
      why: "Killing a rich hero pays the enemy up to 92% extra and adds to their respawn timer.",
      instead: "Let others go first. The rich player follows up.",
    },
    {
      mistake: "Giving up when you're behind.",
      why: "The trailing team gets extra souls, and the Urn and Rift pay it more.",
      instead: "Farm safely, contest the Urn and Rift, and wait for the enemy to overextend.",
    },
  ],
};
