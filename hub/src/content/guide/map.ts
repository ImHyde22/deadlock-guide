import type { GuideChapter } from "../types";

export const map: GuideChapter = {
  id: "map",
  title: "The map",
  question: "Where is everything, and how do I get around fast?",
  tldr: [
    "Three lanes, four jungle districts between them, your base always at the bottom of the minimap.",
    "Ziplines, teleporters and jump pads beat running everywhere.",
    "Secret shops serve both teams and stay open all match.",
  ],
  sections: [
    {
      id: "overview",
      title: "The layout",
      blocks: [
        {
          kind: "visual",
          visual: "map-overview",
          caption: "Lanes first, then the four districts and two teleporter pairs.",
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
          body: "Both sides have similar routes and farm, but it's not an exact mirror.",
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
            { label: "The Hidden King", value: "Hidden King's Court, an orange run-down factory. York on its left." },
            { label: "The Archmother", value: "The Guided Hand, a blue museum. Greenwich on its left." },
          ],
        },
        {
          kind: "points",
          title: "Your spawn room",
          points: [
            "Heals 6% of max health plus 60 health per second.",
            "A shop covers the whole room.",
            "A Soul Well drips small [soul orbs](souls#sources) from around 2:30–3:00.",
            "Four turrets shoot any enemy who walks in.",
          ],
        },
        { kind: "pic", pic: "base", caption: "Your base: spawn, heal and shop in safety." },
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
            { label: "Lane shop (6)", cells: ["Next to each Lane Guardian", "That team only, until its [Guardian](objectives#guardian) dies"] },
            { label: "Secret shop (2)", cells: ["Underground between Broadway and each side lane, down stairs or an open manhole", "Both teams"] },
          ],
        },
        { kind: "pic", pic: "shop", caption: "Stand inside the yellow rectangle to buy." },
        { kind: "pic", pic: "secret-shop", caption: "The secret shop: your nearest buy point once lane shops close." },
      ],
    },
    {
      id: "getting-around",
      title: "Getting around",
      blocks: [
        {
          kind: "facts",
          id: "ziplines",
          title: "Ziplines",
          facts: [
            { label: "Route", value: "One per lane, base to base" },
            { label: "Reach", value: "Only as far as your troopers have pushed" },
            { label: "Boost (F)", value: "+80% speed for 32 s. Unlocks at 6:00, 6 min cooldown." },
          ],
        },
        { kind: "pic", pic: "zipline", caption: "Each lane's zipline is coloured like the lane." },
        {
          kind: "text",
          body: "**Any enemy hero hit in your first 3 s on a zipline knocks you off**: 15% max health and a 2.5 s stun on landing. After that you glow blue and are immune. Damage over time doesn't count.",
        },
        {
          kind: "points",
          id: "shortcuts",
          title: "Shortcuts",
          points: [
            "Teleporters: 2 linked pairs by the secret shops. Fastest way across the map; chasers can follow.",
            "Jump pads: 17. Often beat a zipline for short rotations.",
            "Ropes: 17, straight up to rooftops.",
            "Tunnel vents: only Rat King, Rem, Calico and Mo & Krill, through abilities.",
            "Steam vents: 47. Hide you and speed up regen. How to use them is in [fighting](fighting#steam-vents).",
          ],
        },
        { kind: "pic", pic: "teleporter", caption: "Step in, come out at its linked pair." },
        { kind: "pic", pic: "jump-pad", caption: "A jump pad (air vent) flings you sideways." },
        { kind: "pic", pic: "rope", caption: "Ropes hang from rooftops." },
        { kind: "pic", pic: "vent", caption: "A tunnel vent, for a few heroes only." },
      ],
    },
    {
      id: "districts",
      title: "The four districts",
      blocks: [
        {
          kind: "text",
          body: "The districts are the jungle: no troopers or Guardians, just [camps](farming#camps), boxes and Sinner's Sacrifices.",
        },
        {
          kind: "compare",
          columns: ["Side", "What's there"],
          rows: [
            { label: "Haunted Lot", cells: ["Hidden King, left", "A garage with two Sinner's Sacrifices; basketball court and Barrel Mimic camps"] },
            { label: "Chinatown", cells: ["Hidden King, right", "The [Bell Tower](sinners#bell-tower): three Sinner's Sacrifices on top, one rope up. The bell is heard map-wide."] },
            { label: "Theater District", cells: ["Archmother side", "Stage Hand camps, breakables, a Medium camp in a tunnel below"] },
            { label: "Plaza District", cells: ["Archmother side", "The Sunken Plaza: two Sinner's Sacrifice sites, two camps, and purple fog that blocks sight and sound and drains stamina"] },
          ],
        },
        {
          kind: "points",
          title: "Also worth knowing",
          points: [
            "The [Mid-Boss](midboss#where) lives in a sewer pit under Times Square, on Broadway.",
            "Two sky bridges near the Urn spots hold the [bridge buffs](farming#bridge-buffs).",
            "Juke rooms (dead ends with a shadowy figure in the doorway) help lose a chaser.",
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
          body: "About 36 floating heals sit up high, from 2:30, returning 2 minutes after use. **Learn the few near your lane**; one can save a trip to base.",
        },
      ],
    },
  ],
};
