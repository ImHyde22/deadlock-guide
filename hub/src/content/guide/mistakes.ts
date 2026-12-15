import type { GuideChapter } from "../types";

export const mistakes: GuideChapter = {
  id: "mistakes",
  title: "Common mistakes",
  question: "What are new players doing wrong without realising it?",
  tldr: [
    "Lost souls: missed orbs, idle walking, dying with haunted souls.",
    "Lost matches: chasing kills, fighting one at a time, pushing without troopers.",
    "Unspent souls do nothing. Spend them.",
  ],
  sections: [
    {
      id: "laning",
      title: "Laning",
      blocks: [{ kind: "text", body: "Small early leaks add up to a whole item. Basics: [Laning](laning)." }],
    },
    {
      id: "farming",
      title: "Farming and moving around",
      blocks: [{ kind: "text", body: "Walking or dead, you earn nothing. See [Farming](farming) and [getting around](map#getting-around)." }],
    },
    {
      id: "objectives",
      title: "Objectives",
      blocks: [{ kind: "text", body: "Kills feel good, but buildings win matches. See [Objectives](objectives)." }],
    },
    {
      id: "items",
      title: "Items",
      blocks: [{ kind: "text", body: "A plain build bought on time beats a perfect build bought late. See [Items](items)." }],
    },
    {
      id: "fighting",
      title: "Fighting",
      blocks: [{ kind: "text", body: "Most fights are lost before the first shot: where you stand, what you've used up. See [Fighting](fighting)." }],
    },
    {
      id: "teamwork",
      title: "Teamwork",
      blocks: [{ kind: "text", body: "Six average players together beat six good players apart. See [Roles and teamwork](roles#teamwork)." }],
    },
  ],
  mistakes: [
    // Laning
    {
      mistake: "Standing too far back to shoot the floating orbs.",
      why: "Half a trooper's souls are in it, and it pops after about a second.",
      instead: "Stand within reach, next to cover. [How orbs work](souls#orbs).",
    },
    {
      mistake: "Hunting denies instead of taking your own orbs.",
      why: "A deny costs them little; a missed orb costs you all of it.",
      instead: "Confirm your green orbs first.",
    },
    {
      mistake: "Three heroes in one lane early on.",
      why: "The third hero adds nothing, and another lane is left short.",
      instead: "Stay [2-2-2](laning#setup) until around 10:00, then group.",
    },
    {
      mistake: "Trading shots right next to the enemy Guardian.",
      why: "It lasers anyone who shoots its heroes nearby.",
      instead: "Trade when they come to your side. [How the Guardian behaves](laning#guardian).",
    },
    {
      mistake: "Only clearing enemy waves once they reach your Walker.",
      why: "Their troopers chip your buildings and you lose the orbs.",
      instead: "Meet waves in front of your Guardian, or as far forward as is safe.",
    },
    // Farming
    {
      mistake: "Running everywhere on foot.",
      why: "You earn nothing while walking, and the map is big.",
      instead: "Ziplines with Boost, teleporters for long trips, jump pads for short ones.",
    },
    {
      mistake: "Fighting right after a big jungle run.",
      why: "Those souls are still haunted. Die and you lose them.",
      instead: "Buy first, or give them a minute. [Haunted souls](souls#haunted).",
    },
    {
      mistake: "Supports clearing the Large camps their carry needs.",
      why: "Those souls do more on your carry's items.",
      instead: "Take boxes, Small camps and leftover waves. [Haunt camps](farming#camps).",
    },
    {
      mistake: "Not watching the clock.",
      why: "Timed objectives are free when you're early, a lost fight when late.",
      instead: "Check the timer at :45 before each 5-minute mark and push your wave. [The timeline](match#timeline).",
    },
    // Objectives
    {
      mistake: "Chasing low enemies into their base after a won fight.",
      why: "Base turrets and respawns turn your win into deaths.",
      instead: "Take the nearest building, then reset.",
    },
    {
      mistake: "Hitting Walkers and base buildings without troopers.",
      why: "They take far less damage and heal.",
      instead: "Wait for your wave. [Backdoor protection](objectives#backdoor).",
    },
    {
      mistake: "Standing next to a Walker the whole fight.",
      why: "Its Stomp stuns everyone close and can't be parried.",
      instead: "Step back when it winds up. [The Walker](objectives#walker).",
    },
    {
      mistake: "Trading a Walker for an early Mid-Boss.",
      why: "A Walker's flex slot is permanent. The Mid-Boss respawns.",
      instead: "Defend the Walker first. [When to do the Mid-Boss](midboss#decide).",
    },
    {
      mistake: "Sitting in base with Rejuvenator credits.",
      why: "They expire after 3 minutes.",
      instead: "Push the nearest objective straight away. [Using the window](midboss#revive-window).",
    },
    // Items
    {
      mistake: "Sitting on thousands of unspent souls.",
      why: "They give no stats, and the haunted part can be lost.",
      instead: "Buy whenever you pass a shop. [Components](items#components) are never wasted.",
    },
    {
      mistake: "Buying only damage.",
      why: "Dead heroes deal no damage, and rich ones are worth more to kill.",
      instead: "Get early sustain and some health or resist in every build.",
    },
    {
      mistake: "Selling items after leaving the shop.",
      why: "You get half back and lose their share of your category bonus.",
      instead: "Decide before stepping out. [Selling rules](items#slots).",
    },
    {
      mistake: "Owning active items you never press.",
      why: "An unused active is an empty slot.",
      instead: "Bind them to reachable keys and use them early in fights.",
    },
    {
      mistake: "Forgetting to spend ability points.",
      why: "It's a free upgrade left unused.",
      instead: "Spend on level-up, starting with your most-used ability.",
    },
    // Fighting
    {
      mistake: "Heavy meleeing an enemy who's waiting to parry.",
      why: "You're stunned 2.75 s and take 25% extra damage.",
      instead: "[Bait the parry](fighting#bait-parry) first, or shoot.",
    },
    {
      mistake: "Jumping on a zipline while being shot.",
      why: "A hit in the first 3 s knocks you off and stuns you.",
      instead: "Break line of sight first. [Zipline rules](map#getting-around).",
    },
    {
      mistake: "Spending all your stamina to get into a fight.",
      why: "Dashes are also your escape.",
      instead: "Keep one dash until the fight turns your way.",
    },
    // Teamwork
    {
      mistake: "Running into fights one at a time.",
      why: "Each of you fights 1v3 and feeds a bounty.",
      instead: "Wait a few seconds and arrive together.",
    },
    {
      mistake: "Letting your richest player take risky fights.",
      why: "A rich hero pays the enemy up to 92% extra.",
      instead: "Let others go first. [Kill bounties](souls#kills).",
    },
    {
      mistake: "Giving up when you're behind.",
      why: "The trailing team gets extra souls, and more from the Urn and Rift.",
      instead: "Farm safely, contest the Urn and Rift. [Comeback help](souls#comeback).",
    },
  ],
};
