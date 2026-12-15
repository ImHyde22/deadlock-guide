import type { GuideChapter } from "../types";

export const items: GuideChapter = {
  id: "items",
  title: "Items and building",
  question: "How does the shop work, and how do I pick items that actually work together?",
  tldr: [
    "Three colours (Weapon, Vitality, Spirit), each with four price tiers.",
    "Pick one plan that fits your hero (gun, spirit or tank) and put most souls into it.",
    "4,800 in one colour unlocks a big bonus. Spreading out never reaches it.",
  ],
  sections: [
    {
      id: "categories",
      title: "Categories and tiers",
      blocks: [
        {
          kind: "visual",
          visual: "item-categories",
          caption: "Pick the colour that matches how your hero deals damage.",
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
          title: "Tier prices",
          facts: [
            { label: "Tier 1", value: "800" },
            { label: "Tier 2", value: "1,600" },
            { label: "Tier 3", value: "3,200" },
            { label: "Tier 4", value: "6,400" },
          ],
        },
        {
          kind: "tip",
          body: "The shop's Popular Items tab shows what others buy on your hero, and when. Shop locations: [the map](map#shops).",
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
            "9 slots. Each enemy [Walker](objectives#walker) your team kills adds a flex slot, up to 3 more.",
            "Up to 4 active items. Hold Tab or Alt and drag to rebind them.",
            "Selling refunds 50%, or 100% if you haven't left the shop area since buying. It also removes those souls from your category bonus.",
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
          body: "Many items build from a cheaper one, and **the upgrade costs only the difference.** Buy components as soon as you can.",
        },
      ],
    },
    {
      id: "investment",
      title: "Category bonuses and the 4.8k spike",
      blocks: [
        {
          kind: "text",
          body: "Souls spent in a colour give a free bonus for it, jumping sharply at 4,800.",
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
          body: "4,800 in Weapon: +46% weapon damage. The same 4,800 split three ways: +12% weapon, +11 spirit, +12% health.",
        },
      ],
    },
    {
      id: "cohesive",
      title: "Building cohesively",
      blocks: [
        {
          kind: "text",
          body: "**Your hero's kit decides the plan**, not the item that looks strongest.",
        },
        {
          kind: "compare",
          columns: ["Your hero if...", "Spend most souls on", "Example"],
          rows: [
            { label: "Gun", cells: ["Abilities use bullets; high fire rate or damage per shot", "Weapon, plus Vitality to live", "[Haze](hero:haze): Fixation and Bullet Dance use her gun"] },
            { label: "Spirit", cells: ["Abilities do the damage and scale with spirit power", "Spirit, plus Vitality", "[Seven](hero:seven): Lightning Ball, Storm Cloud"] },
            { label: "Tank / bruiser", cells: ["Kit heals, shields or grows stronger mid-fight", "Vitality, plus one damage colour", "[Abrams](hero:abrams): Siphon Life, Infernal Resilience"] },
          ],
        },
        {
          kind: "points",
          title: "Why mixing three directions fails",
          points: [
            "You never reach the 4.8k bonus in any colour.",
            "Gun items do nothing for abilities, and the other way round.",
            "Each half-build loses to someone who committed.",
          ],
        },
        {
          kind: "steps",
          title: "Spotting your hero's plan",
          steps: [
            { name: "Read the abilities", detail: "Numbers that grow with spirit power point to Spirit." },
            { name: "Check the gun", detail: "High DPS, a big magazine or bullet-boosting abilities point to Weapon." },
            { name: "Look for self-sustain", detail: "Heals, barriers and resist buffs point to a tank build." },
            { name: "Use this site", detail: "Hero pages list builds with the reason for each item." },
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
          body: "Stay on plan for damage. Adjust your defence to the match, with one or two counter items at most.",
        },
        {
          kind: "points",
          points: [
            "Check the death recap: dying to guns means bullet resist, dying to abilities means [spirit resist](fighting#resists).",
            "Heavy healers: buy one [anti-heal](fighting#anti-heal) item.",
            "Lots of stuns and silences: consider a [cleanse](fighting#debuffs).",
          ],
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
