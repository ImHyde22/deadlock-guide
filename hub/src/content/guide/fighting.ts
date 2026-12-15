import type { GuideChapter } from "../types";

export const fighting: GuideChapter = {
  id: "fighting",
  title: "Fighting",
  question: "What should I know to win more fights?",
  tldr: [
    "Heavy melee hits hard but telegraphs. A good parry stuns the attacker.",
    "Buy the resist that matches what kills you: bullet or spirit.",
    "Dashes, slides and steam vents get you in and out of fights.",
  ],
  sections: [
    {
      id: "melee",
      title: "Light and heavy melee",
      blocks: [
        {
          kind: "compare",
          columns: ["How", "Use it for"],
          rows: [
            { label: "Light melee", cells: ["Tap Q. Instant.", "Finishing troopers, quick hits, knocking the Urn loose"] },
            { label: "Heavy melee", cells: ["Hold Q. 0.55 s wind-up, lunges forward.", "Big damage. Claims [bridge buffs](farming#bridge-buffs), crystals, soul bags, Tough Crates, [Sinner's jackpots](sinners#heavy)."] },
          ],
        },
        {
          kind: "points",
          points: [
            "Melee gets half your weapon damage bonuses.",
            "Meleeing interrupts your reload.",
            "Hitting someone climbing a ledge or rope slows them heavily.",
          ],
        },
      ],
    },
    {
      id: "parry",
      title: "Parry",
      blocks: [
        {
          kind: "facts",
          facts: [
            { label: "Key", value: "F" },
            { label: "Window", value: "First 0.75 s of a 1 s animation" },
            { label: "Success", value: "Attacker stunned 2.75 s, takes 25% more damage" },
            { label: "Miss", value: "4.5 s cooldown" },
            { label: "Works on", value: "Hero melee, troopers, Guardians, melee Haunts. Not Walker Stomp or most abilities." },
          ],
        },
        {
          kind: "points",
          id: "bait-parry",
          title: "Baiting a parry",
          points: [
            "Heavy melee's wind-up is easy to read, so a waiting enemy will parry it.",
            "Hesitate up close or light melee first. If they parry early, you have 4.5 s to heavy melee freely.",
            "Someone standing still facing you up close is probably holding parry. Shoot them.",
          ],
        },
      ],
    },
    {
      id: "movement",
      title: "Movement",
      blocks: [
        {
          kind: "compare",
          columns: ["How", "Cost"],
          rows: [
            { label: "Dash", cells: ["Shift. Once per jump in the air.", "1 stamina"] },
            { label: "Dash-jump", cells: ["Jump in the dash's blue window: long, fast leap", "2 stamina"] },
            { label: "Slide", cells: ["Crouch while moving fast, or on slopes and stairs", "Free"] },
            { label: "Wall jump", cells: ["Jump off a wall mid-air", "First free, then 0.5"] },
            { label: "Mantle", cells: ["Hold jump at a ledge. Crouch to glide off it.", "Free"] },
            { label: "Down-dash", cells: ["Double-tap crouch mid-air", "0.5 stamina"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Riding a [zipline](map#getting-around) refreshes your air jump and dash. Drop off with Ctrl to keep your speed.",
            "You sprint automatically after 5 s out of combat. No fall damage.",
          ],
        },
      ],
    },
    {
      id: "headshots",
      title: "Headshots",
      blocks: [
        {
          kind: "points",
          points: [
            "1.65x bullet damage on heroes, troopers, Haunts and Lane Guardians. No bonus on Walkers and Base Guardians.",
            "[Deadman Danny](hero:deadman-danny), [Graves](hero:graves) and [Paige](hero:paige) can't crit. Drifter, Doorman and Vyper get less.",
            "Bullets fall off over distance, down to 10% damage.",
          ],
        },
      ],
    },
    {
      id: "resists",
      title: "Resists and shred",
      blocks: [
        {
          kind: "compare",
          columns: ["Reduces", "Buy it against"],
          rows: [
            { label: "Bullet resist", cells: ["Gun and melee damage", "Gun heroes"] },
            { label: "Spirit resist", cells: ["Ability damage", "Casters"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Resists stack multiplicatively: 40% plus 20% gives 52%, not 60%.",
            "Shred lowers enemy resist, even below zero.",
            "Shred items: [Crippling Headshot](item:Crippling Headshot), [Disarming Hex](item:Disarming Hex), Weakening Headshot, Hollow Point, Hunter's Aura, [Bullet Resist Shredder](item:Bullet Resist Shredder).",
          ],
        },
      ],
    },
    {
      id: "anti-heal",
      title: "Anti-heal",
      blocks: [
        {
          kind: "points",
          points: [
            "Cuts enemy healing. Get it against big healers or lifesteal.",
            "Items: [Toxic Bullets](item:Toxic Bullets), [Healbane](item:Healbane), Decay, [Inhibitor](item:Inhibitor), Spirit Burn, Crippling Headshot.",
            "Built into some kits, such as Vyper's Lethal Venom and Infernus's upgraded Napalm.",
          ],
        },
      ],
    },
    {
      id: "debuffs",
      title: "Debuffs and cleanses",
      blocks: [
        {
          kind: "compare",
          columns: ["What it stops"],
          rows: [
            { label: "Stun", cells: ["Everything"] },
            { label: "Silence", cells: ["Abilities"] },
            { label: "Curse", cells: ["Abilities and items"] },
            { label: "Disarm", cells: ["Your gun"] },
            { label: "Sleep", cells: ["Everything, until you take damage"] },
            { label: "Immobilize", cells: ["Moving"] },
            { label: "Movement silence", cells: ["Movement abilities"] },
          ],
        },
        {
          kind: "points",
          points: [
            "Unstoppable: immune to stun, silence, sleep and immobilize.",
            "Cleanse items: [Dispel Magic](item:Dispel Magic), and [Divine Barrier](item:Divine Barrier), which also clears ultimate debuffs.",
            "Ability cleanses: Haze's Smoke Bomb, Kelvin's Frozen Shelter, Viscous's Cube, Dynamo's Quantum Entanglement at its top upgrade.",
            "[Debuff Reducer](item:Debuff Reducer) only shortens debuffs.",
          ],
        },
      ],
    },
    {
      id: "steam-vents",
      title: "Steam vents",
      blocks: [
        {
          kind: "text",
          body: "47 across the map. Standing on one makes you invisible, blocks targeted abilities and items, and boosts health and stamina regen.",
        },
        { kind: "pic", pic: "steam-vent", caption: "Look for the rising steam: anyone standing in it is hidden." },
        {
          kind: "points",
          points: [
            "Escape: break line of sight, step on, recover.",
            "Ambush: wait on one beside an enemy route.",
            "Chase: if an enemy vanishes near a vent, don't waste a targeted ability.",
          ],
        },
      ],
    },
  ],
};
