import type { GuideChapter } from "../types";

export const map: GuideChapter = {
  id: "map",
  title: "The map",
  question: "Where is everything, and how do I get around fast?",
  tldr: [
    "Three lanes: York (yellow), Broadway (blue, the middle) and Greenwich (green). Your base is always at the bottom of the minimap.",
    "Between the lanes are four districts full of camps, boxes and Sinner's Sacrifices.",
    "Ziplines, teleporters and jump pads move you far faster than running.",
  ],
  sections: [
    {
      id: "overview",
      title: "The layout",
      blocks: [
        {
          kind: "visual",
          visual: "map-overview",
          caption: "Find the three coloured lanes first, then the four districts between them and the two teleporter pairs.",
        },
        {
          kind: "facts",
          title: "Lanes",
          facts: [
            { label: "York", value: "Yellow side lane" },
            { label: "Broadway", value: "Blue middle lane, the shortest route to the enemy base" },
            { label: "Greenwich", value: "Green side lane" },
          ],
        },
        {
          kind: "text",
          body: "The map is mirrored in spirit but not exactly. Both sides have similar routes and farm.",
        },
      ],
    },
    {
      id: "teams",
      title: "Teams and bases",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "The Hidden King", value: "Base: Hidden King's Court, an orange run-down factory. Sees York on the left, Greenwich on the right." },
            { label: "The Archmother", value: "Base: The Guided Hand, a blue museum. Sees Greenwich on the left, York on the right." },
          ],
        },
        {
          kind: "points",
          title: "Your spawn room",
          points: [
            "Heals you for 6% of max health plus 60 health every second.",
            "Has a shop that covers the whole room.",
            "Has a Soul Well that drips small soul orbs from around 2:30–3:00.",
            "Four turrets shoot any enemy who walks in.",
          ],
        },
      ],
    },
    {
      id: "shops",
      title: "Shops",
      blocks: [
        {
          kind: "compare",
          columns: ["Where", "Who can use it"],
          rows: [
            { label: "Base shop (2)", cells: ["Your spawn room", "Your team"] },
            { label: "Lane shop (6)", cells: ["Next to each Lane Guardian", "That team only. Closes for good when its Guardian dies."] },
            { label: "Secret shop (2)", cells: ["Underground, between Broadway and each side lane. Look for stairs or an open manhole.", "Both teams"] },
          ],
        },
        {
          kind: "text",
          body: "Stand inside the yellow rectangle to buy. Once your lane shops close, the secret shops are your closest buy point away from base.",
        },
      ],
    },
    {
      id: "getting-around",
      title: "Getting around",
      blocks: [
        {
          kind: "facts",
          title: "Ziplines",
          facts: [
            { label: "Route", value: "One per lane, base to base, coloured like the lane" },
            { label: "Reach", value: "Only as far as your troopers have pushed" },
            { label: "Boost (F)", value: "+80% speed for 32 s. Unlocks at 6:00, 6 min cooldown." },
          ],
        },
        {
          kind: "text",
          body: "**Getting hit by an enemy hero in your first 3 s on a zipline knocks you off.** You take 15% of your max health and are stunned for 2.5 s when you land. After 3 s you're immune (blue glow). Damage over time doesn't knock you off.",
        },
        {
          kind: "points",
          title: "Shortcuts",
          points: [
            "Teleporters: 4, in 2 linked pairs next to the secret shops. Fastest way across the map. Enemies chasing you can follow.",
            "Jump pads (air vents): 17. Fling you sideways, often faster than a zipline for short rotations.",
            "Ropes: 17. Take you straight up to rooftops.",
            "Tunnel vents: only Rat King, Rem, Calico and Mo & Krill can use them, through abilities.",
            "Steam vents: 47. Hide you and speed up regen. How to use them is in Fighting.",
          ],
        },
      ],
    },
    {
      id: "districts",
      title: "The four districts",
      blocks: [
        {
          kind: "text",
          body: "The districts are the jungle: no troopers, no Guardians, just camps, boxes and Sinner's Sacrifices.",
        },
        {
          kind: "compare",
          columns: ["Side", "What's there"],
          rows: [
            { label: "Haunted Lot", cells: ["Hidden King, left", "A garage with two Sinner's Sacrifices, a basketball court camp, a Barrel Mimic camp"] },
            { label: "Chinatown", cells: ["Hidden King, right", "The Bell Tower: three Sinner's Sacrifices on top, reached by one central rope. Ringing the bell is heard map-wide."] },
            { label: "Theater District", cells: ["Archmother side", "Stage Hand camps, breakables, a Medium camp in a tunnel below"] },
            { label: "Plaza District", cells: ["Archmother side", "The Sunken Plaza: two Sinner's Sacrifice sites, two camps, and purple fog that blocks sight and sound and drains stamina"] },
          ],
        },
        {
          kind: "points",
          title: "Also worth knowing",
          points: [
            "The Mid-Boss lives in a sewer pit under Times Square, on Broadway.",
            "Two sky bridges near the Urn spots hold the bridge buffs.",
            "Juke rooms are dead-end rooms with a shadowy figure in the doorway, good for losing a chaser.",
          ],
        },
      ],
    },
    {
      id: "snacks",
      title: "Healing snacks",
      blocks: [
        {
          kind: "text",
          body: "About 36 floating heals sit in high places. They appear at 2:30 and come back 2 minutes after someone takes one.",
        },
        {
          kind: "tip",
          body: "Learn the two or three snacks near your lane. Grabbing one can save a trip to base during laning.",
        },
      ],
    },
  ],
};
