import type { GuideChapter } from "../types";

export const items: GuideChapter = {
  id: "items",
  title: "Items and building",
  question: "How does the shop work, and how do I pick items that actually work together?",
  tldr: [
    "Three colours: Weapon (orange), Vitality (green), Spirit (purple). Prices are fixed per tier: 800, 1,600, 3,200, 6,400.",
    "Pick one plan that fits your hero (gun, spirit or tank) and put most of your souls into it.",
    "Spending 4,800 in one colour gives a big bonus. Spreading across all three never reaches it.",
  ],
  sections: [
    {
      id: "categories",
      title: "Categories and tiers",
      blocks: [
        {
          kind: "visual",
          visual: "item-categories",
          caption: "Each colour boosts one thing. Look at which colour matches how your hero deals damage.",
        },
        {
          kind: "compare",
          columns: ["Boosts"],
          rows: [
            { label: "Weapon (orange)", cells: ["Gun damage, fire rate, ammo, on-hit effects"] },
            { label: "Vitality (green)", cells: ["Health, resists, healing, movement"] },
            { label: "Spirit (purple)", cells: ["Ability damage, cooldowns, ability effects"] },
          ],
        },
        {
          kind: "facts",
          title: "Tiers",
          facts: [
            { label: "Tier 1", value: "800" },
            { label: "Tier 2", value: "1,600" },
            { label: "Tier 3", value: "3,200" },
            { label: "Tier 4", value: "6,400" },
          ],
        },
        {
          kind: "text",
          body: "The shop's Popular Items tab shows what other players buy on your hero, and when.",
        },
      ],
    },
    {
      id: "slots",
      title: "Slots, actives and selling",
      blocks: [
        {
          kind: "points",
          points: [
            "You have 9 slots. Each enemy Walker your team kills adds one flex slot, up to 3 more.",
            "You can own up to 4 active items. Hold Tab or Alt and drag to rebind them.",
            "Selling refunds 50%, or 100% if you haven't left the shop area since buying.",
            "Selling also removes that item's souls from your category bonus.",
          ],
        },
      ],
    },
    {
      id: "components",
      title: "Components",
      blocks: [
        {
          kind: "text",
          body: "Many higher-tier items are built from a cheaper one. You keep the component's value: **the upgrade costs only the difference.**",
        },
        {
          kind: "text",
          body: "So buy a component as soon as you can afford it. It's never wasted.",
        },
      ],
    },
    {
      id: "investment",
      title: "Category bonuses and the 4.8k spike",
      blocks: [
        {
          kind: "text",
          body: "Every soul you spend in a colour also gives a free bonus for that colour. The bonus jumps sharply at 4,800 souls.",
        },
        {
          kind: "compare",
          columns: ["Weapon damage", "Spirit power", "Health"],
          rows: [
            { label: "800", cells: ["+9%", "+7", "+9%"] },
            { label: "1,600", cells: ["+12%", "+11", "+12%"] },
            { label: "3,200", cells: ["+18%", "+19", "+20%"] },
            { label: "4,800", cells: ["+46%", "+38", "+38%"] },
            { label: "6,400", cells: ["+54%", "+45", "+42%"] },
            { label: "11,200", cells: ["+74%", "+59", "+50%"] },
            { label: "16,000", cells: ["+86%", "+66", "+54%"] },
            { label: "28,800 (cap)", cells: ["+115%", "+100", "+66%"] },
          ],
        },
        {
          kind: "tip",
          body: "4,800 in Weapon gives +46% weapon damage. The same 4,800 split evenly across all three colours gives +12% weapon, +11 spirit and +12% health.",
        },
      ],
    },
    {
      id: "cohesive",
      title: "Building cohesively",
      blocks: [
        {
          kind: "text",
          body: "**Pick one plan and stick to it.** Your hero's kit decides the plan, not the item that looks strongest.",
        },
        {
          kind: "compare",
          columns: ["Your hero if...", "Spend most souls on", "Example"],
          rows: [
            { label: "Gun", cells: ["Abilities boost or depend on bullets; high fire rate or damage per shot", "Weapon, plus enough Vitality to stay alive", "Haze: Fixation and Bullet Dance both work through her gun"] },
            { label: "Spirit", cells: ["Most damage comes from abilities, and they scale with spirit power", "Spirit, plus Vitality", "Seven: Lightning Ball and Storm Cloud do the damage"] },
            { label: "Tank / bruiser", cells: ["Kit heals, shields or gets stronger when you're in the middle of the fight", "Vitality, plus one damage colour", "Abrams: Siphon Life and Infernal Resilience reward staying alive up close"] },
          ],
        },
        {
          kind: "points",
          title: "Why mixing three directions fails",
          points: [
            "You never reach the 4.8k bonus in any colour.",
            "Gun items do nothing for a spirit hero's abilities, and the other way round.",
            "You end up with half a tank, half a gunner and half a caster. Each half loses to someone who committed.",
          ],
        },
        {
          kind: "steps",
          title: "Spotting your hero's plan",
          steps: [
            { name: "Read the abilities", detail: "Hover them in game. Numbers that grow with spirit power point to Spirit." },
            { name: "Check the gun", detail: "High damage per second, big magazine, or abilities that boost bullets point to Weapon." },
            { name: "Look for self-sustain", detail: "Heals, barriers and resist buffs in the kit point to a tank or bruiser build." },
            { name: "Use this site", detail: "Every hero page here has playstyle builds with the reasons behind each item." },
          ],
        },
      ],
    },
    {
      id: "deviate",
      title: "When to change the plan",
      blocks: [
        {
          kind: "text",
          body: "Stay on plan for your damage. Adjust your defence to the match.",
        },
        {
          kind: "points",
          points: [
            "Check the death recap. Dying to guns means bullet resist. Dying to abilities means spirit resist.",
            "Facing heroes who heal a lot: buy one anti-heal item.",
            "Facing a lot of stuns and silences: consider a cleanse.",
            "One or two counter items is enough. Swapping your whole build each fight leaves you without a plan.",
          ],
        },
        {
          kind: "text",
          body: "How resists, anti-heal and cleanses work is in Fighting. Each item has its own page in the Items section.",
        },
      ],
    },
    {
      id: "other",
      title: "Other item systems",
      blocks: [
        {
          kind: "text",
          body: "Corrupted items from the Broker are not in normal or Ranked matches right now. Street Brawl uses its own item draft.",
        },
      ],
    },
  ],
};
