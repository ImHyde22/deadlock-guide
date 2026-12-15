import type { ItemNote } from "../types";

// Spirit (purple) item notes. Effects come from src/data/items.json; advice is hand-written.

export const spiritNotes: Record<string, ItemNote> = {
  /* ---------------------------------------------------------------- */
  /* Tier 1                                                            */
  /* ---------------------------------------------------------------- */

  "Extra Spirit": {
    plain: "A flat bump to Spirit Power, which makes every ability hit harder.",
    purposes: ["spirit-damage"],
    buyWhen: "Laning on any ability-damage hero; it is mainly a component for Improved Spirit and Surge of Power.",
    tip: "The cost carries into the upgrade, so it is never wasted.",
  },

  "Mystic Regeneration": {
    plain: "Hitting enemy heroes with ability damage gives you health regen for a few seconds, and it stacks when you hit several heroes.",
    purposes: ["sustain"],
    buyWhen: "Early in lane on a caster who trades with abilities and keeps getting chipped down.",
    lookFor: "You are going back to base often in lane even though you are winning the poke trades.",
    tip: "Hit both lane enemies with the same ability to stack it.",
  },

  "Mystic Expansion": {
    plain: "Pick one ability; it gets more range and a bigger area.",
    purposes: ["spirit-damage", "utility"],
    buyWhen: "Laning, when one ability is your main damage or crowd control and a bigger area means more hits.",
    tip: "Put it on the area ability you aim at groups, not on a single-target skill.",
  },

  "Extra Charge": {
    plain: "Abilities that use charges get one more charge and a little extra Spirit Power.",
    purposes: ["spirit-damage", "cooldowns"],
    buyWhen: "Laning, only if your hero has a charge-based ability; it builds into Rapid Recharge.",
    weakTo: "Does almost nothing on a hero without charged abilities.",
    tip: "Check your ability tooltips for charges before you buy it.",
  },

  "Mystic Burst": {
    plain: "Every so often, an ability that hits hard enough deals a chunk of extra damage on top.",
    purposes: ["spirit-damage"],
    buyWhen: "Laning on a burst caster whose abilities each hit for a decent amount; it builds into Tankbuster.",
    weakTo: "Wasted on heroes whose damage comes in many small ticks that never pass the threshold.",
    tip: "It recharges on a timer, so lead your combo with your biggest single hit.",
  },

  "Rusted Barrel": {
    plain: "Target an enemy to cut their fire rate and lower their bullet resist for a few seconds.",
    purposes: ["counter", "survival"],
    buyWhen: "In lane when the enemy laner is a gun hero who wins every shooting trade.",
    lookFor: "Your death recap is mostly bullet damage from one hero.",
    counters: ["Gun-focused laners like Vyper, Haze and Wraith", "Sustained bullet damage"],
    weakTo: "Little value against spirit casters.",
    tip: "The bullet resist drop also helps your team's guns, so call the target.",
  },

  "Spirit Strike": {
    plain: "Your melee hits on heroes deal extra spirit damage and lower the target's spirit resist for a few seconds.",
    purposes: ["spirit-damage"],
    buyWhen: "Laning on a melee brawler who lands heavy melee regularly; it builds into Spirit Snatch.",
    weakTo: "Light melee hits put it on a longer cooldown, so it is weak if you rarely heavy melee.",
    tip: "Open with a melee hit so the rest of your abilities land on lowered resist.",
  },

  "Golden Goose Egg": {
    plain: "You earn souls over time as long as you stay alive, but you deal less damage while you hold it.",
    purposes: ["farming"],
    buyWhen: "Very early, on a hero who can play safe in lane and plans to sell it later for a bigger item.",
    weakTo: "Dying stops the income, and the damage penalty hurts in an aggressive lane.",
    tip: "Buy it as early as possible; the longer you hold it, the more it pays back.",
  },

  /* ---------------------------------------------------------------- */
  /* Tier 2                                                            */
  /* ---------------------------------------------------------------- */

  "Improved Spirit": {
    plain: "More Spirit Power plus some health regen while out of combat.",
    purposes: ["spirit-damage"],
    buyWhen: "Early mid game on any spirit hero as a plain damage step; it builds into Boundless Spirit.",
  },

  "Bullet Resist Shredder": {
    plain: "Your ability damage lowers the target's bullet resist, so your bullets and your team's bullets hit harder. Also gives you some weapon damage and bullet resist.",
    purposes: ["gun-damage"],
    buyWhen: "Mid game on a hybrid hero who hits with an ability and then shoots.",
    lookFor: "Enemy frontliners with lots of bullet resist soaking your team's gunfire.",
    counters: ["Bullet resist stacking"],
    weakTo: "Pointless if neither you nor your team deals much gun damage.",
  },

  "Mystic Vulnerability": {
    plain: "Your spirit damage lowers the target's spirit resist for a few seconds, and you get some spirit resist yourself.",
    purposes: ["spirit-damage"],
    buyWhen: "Mid game on a spirit hero, especially when your team has other spirit damage that benefits too.",
    lookFor: "Enemies buying spirit resist items.",
    counters: ["Spirit resist stacking"],
    tip: "It upgrades into Escalating Exposure.",
  },

  "Mystic Slow": {
    plain: "Your spirit damage slows the target's movement and shortens their dashes for a couple of seconds.",
    purposes: ["crowd-control"],
    buyWhen: "Mid game on a hero with damage over time or repeated ability hits that keep the slow up.",
    lookFor: "Targets keep walking or dashing out of your damage.",
    counters: ["Kiting and mobile heroes"],
  },

  "Compress Cooldown": {
    plain: "Pick one ability; its cooldown gets shorter.",
    purposes: ["cooldowns"],
    buyWhen: "Early mid game, when one ability carries your damage or crowd control and you want it up more often.",
    tip: "It stacks with Superior Cooldown, so it is a good early step on a one-ability hero.",
  },

  "Slowing Hex": {
    plain: "Target an enemy to slow them, shorten their dashes and block their movement abilities and movement items for a few seconds.",
    purposes: ["crowd-control", "counter"],
    buyWhen: "Mid game when an enemy keeps escaping or diving with movement abilities.",
    lookFor: "A hero who dashes, teleports or flies away every time you get them low.",
    counters: [
      "Mobile heroes: Apollo, Calico, Lash, Pocket, Mina",
      "Deadman Danny's jetpack",
      "Movement items like Warp Stone",
    ],
    tip: "It upgrades into Vortex Web.",
  },

  "Spirit Sap": {
    plain: "Target an enemy to lower their spirit resist and their Spirit Power for a while.",
    purposes: ["counter", "spirit-damage"],
    buyWhen: "Mid game when one enemy caster is doing most of your team's damage taken.",
    lookFor: "One spirit hero topping the damage chart, or a fed caster you need to fight.",
    counters: ["Fed spirit casters"],
    weakTo: "Weak value against gun heroes who build little Spirit Power.",
    tip: "Cast it before the fight starts; the debuff lasts long enough to cover the whole exchange.",
  },

  "Arcane Surge": {
    plain: "After a dash-jump, your next ability within a few seconds gets more range, duration and Spirit Power. Also gives stamina.",
    purposes: ["spirit-damage", "mobility"],
    buyWhen: "Early mid game on a mobile caster who opens fights by jumping in.",
    weakTo: "Wasted if you forget to dash-jump before casting.",
    tip: "Dash-jump into position, then lead with your biggest ability.",
  },

  "Cold Front": {
    plain: "Release an ice blast around you that deals spirit damage and slows everyone it hits.",
    purposes: ["crowd-control", "spirit-damage"],
    buyWhen: "Mid game on a brawler who wants enemies to stay close.",
    lookFor: "Enemies backing out of your melee range or aura.",
    counters: ["Kiting", "Deadman Danny's jetpack"],
    tip: "It upgrades into Arctic Blast.",
  },

  "Duration Extender": {
    plain: "Pick one ability; it lasts longer.",
    purposes: ["utility"],
    buyWhen: "Mid game when one ability is a buff, stun, zone or damage-over-time that gets better the longer it lasts.",
    weakTo: "Does nothing on instant abilities.",
  },

  "Suppressor": {
    plain: "Your ability damage lowers the target's fire rate for a few seconds. Also gives some bullet resist.",
    purposes: ["counter", "survival"],
    buyWhen: "Laning into early mid game on a caster facing a gun hero.",
    lookFor: "An enemy gun carry winning trades or fights by shooting you.",
    counters: ["Gun carries like Vyper, Haze and Wraith"],
    weakTo: "No value against spirit casters.",
  },

  "Quicksilver Reload": {
    plain: "Your chosen ability charges up over time; when you cast it, it deals bonus damage, reloads your gun and boosts fire rate.",
    purposes: ["gun-damage", "spirit-damage"],
    buyWhen: "Early mid game on a hybrid hero who casts an ability and then shoots.",
    weakTo: "Pure casters who rarely shoot get only half the value.",
    tip: "It upgrades into Mercurial Magnum. Put it on an ability with a short cooldown so it is ready each time it charges.",
  },

  /* ---------------------------------------------------------------- */
  /* Tier 3                                                            */
  /* ---------------------------------------------------------------- */

  "Silence Wave": {
    plain: "Fire a wave that damages and silences the enemies it hits for a short time, so they can't use abilities.",
    purposes: ["counter", "crowd-control"],
    buyWhen: "Mid game when enemy abilities decide fights and you need to shut them off.",
    lookFor: "An enemy who flips fights with a single ability, such as an escape or a big area combo.",
    counters: ["Calico, Ivy, Pocket, Rem and Yamato", "Escape and engage abilities"],
    weakTo: "It does not interrupt an ability that is already being channeled.",
    tip: "Fire it as they commit, not after their combo has already landed.",
  },

  "Greater Expansion": {
    plain: "All your abilities and items get more range and a larger area. Also gives spirit resist.",
    purposes: ["spirit-damage", "utility"],
    buyWhen: "Mid to late game on a hero whose damage or control comes from area abilities.",
    lookFor: "Your area abilities keep catching one enemy when the team is grouped.",
    tip: "Ultimates with an area, like big holds or zones, gain the most.",
  },

  "Tankbuster": {
    plain: "Every so often, a strong ability hit deals extra damage based on the target's current health and ignores spirit resist.",
    purposes: ["spirit-damage"],
    buyWhen: "Mid game on a burst caster, especially when the enemy has tanks or stacks spirit resist.",
    lookFor: "Big health pools or spirit resist making your combos fall short.",
    counters: ["High-health tanks like Abrams and Warden", "Spirit resist stacking"],
    weakTo: "Weak against low-health targets you already kill in one combo.",
    tip: "Lead with it on a full-health target; the current-health part shrinks as they lose health.",
  },

  "Rapid Recharge": {
    plain: "Abilities with charges get more charges, recharge faster and get extra Spirit Power.",
    purposes: ["cooldowns", "spirit-damage"],
    buyWhen: "Mid game, only on a hero whose main ability uses charges.",
    weakTo: "Close to useless without a charged ability.",
    tip: "Buy Extra Charge first; it is the component.",
  },

  "Superior Cooldown": {
    plain: "All your abilities come back faster. Also gives out-of-combat regen.",
    purposes: ["cooldowns"],
    buyWhen: "Mid game on any hero whose plan is ability uptime rather than one big combo.",
    tip: "It upgrades into Transcendent Cooldown, which also speeds up item cooldowns.",
  },

  "Disarming Hex": {
    plain: "Target an enemy so they can't shoot for a few seconds, and lower their bullet resist.",
    purposes: ["counter", "crowd-control"],
    buyWhen: "Mid game when one gun hero is winning fights for the enemy team.",
    lookFor: "One gun carry topping the damage chart.",
    counters: ["Gun carries: Vyper, Venator, Silver, Drifter, Haze, Wraith"],
    weakTo: "Spirit casters barely notice it.",
    tip: "Save it for when the carry starts shooting, not before they commit.",
  },

  "Decay": {
    plain: "Target an enemy to drain a percentage of their current health over time and cut their healing hard. It cannot kill on its own.",
    purposes: ["anti-heal", "counter"],
    buyWhen: "Mid game when an enemy heals through your damage and you want anti-heal you can aim.",
    lookFor: "A healer or lifesteal hero getting back to full mid-fight.",
    counters: ["Healing and lifesteal: Abrams, Nurse Harrow, Shiv", "High-health tanks"],
    weakTo: "Pointless if your team already has anti-heal on the same target.",
    tip: "It does not trigger your other on-hit items, so don't expect it to stack Mystic Vulnerability.",
  },

  "Knockdown": {
    plain: "Mark an enemy; two seconds later they are stunned, longer if they are in the air.",
    purposes: ["crowd-control", "counter"],
    buyWhen: "Mid game when an enemy ultimate or flight ability keeps wiping your team.",
    lookFor: "Channeled or airborne ultimates like Seven's storm, Dynamo's hold or Lash's slam.",
    counters: [
      "Channeled ultimates: Seven, Dynamo, Bebop, McGinnis",
      "Airborne heroes: Lash, Grey Talon, Ivy, Mo & Krill's Combo",
    ],
    weakTo: "The two-second delay gives a warning, so cast it on targets that are committed.",
    tip: "Cast it just before they jump into their ultimate so the stun lands mid-cast.",
  },

  "Torment Pulse": {
    plain: "Automatically deals spirit damage to the two closest enemies every second or so. Also gives health and melee resist.",
    purposes: ["spirit-damage", "survival"],
    buyWhen: "Mid game on a sticky brawler who spends fights up close.",
    lookFor: "You stand next to enemies for most of each fight.",
    weakTo: "Useless on ranged heroes who stay back.",
    tip: "It stacks with other aura damage and spirit amp items for steady pressure.",
  },

  "Superior Duration": {
    plain: "All your abilities and items last longer. Also gives bullet resist.",
    purposes: ["utility"],
    buyWhen: "Mid to late game when several of your abilities are buffs, zones, stuns or damage over time.",
    weakTo: "Little value on a kit made of instant hits.",
  },

  "Spirit Snatch": {
    plain: "Your melee hits on heroes deal extra spirit damage and steal some of their spirit resist and Spirit Power for a while.",
    purposes: ["spirit-damage", "survival"],
    buyWhen: "Mid game on a melee brawler who already lands heavy melee often.",
    lookFor: "Enemy casters you melee in fights.",
    counters: ["Spirit casters who end up in melee range"],
    weakTo: "Light melee hits give a reduced effect.",
    tip: "Buy Spirit Strike in lane; it is the component.",
  },

  "Radiant Regeneration": {
    plain: "While fighting, each ability cast heals you and gives a short burst of move speed. Also gives bonus health and regen.",
    purposes: ["sustain", "mobility"],
    buyWhen: "Mid game on a hero who casts often in long fights.",
    lookFor: "You lose long fights by slowly running out of health.",
    weakTo: "Anti-heal cuts it down.",
    tip: "It has a short internal cooldown, so cast steadily rather than all at once.",
  },

  "Surge of Power": {
    plain: "Pick one ability; it gets permanent Spirit Power, and casting it gives move speed and fire rate for a few seconds.",
    purposes: ["spirit-damage", "gun-damage", "mobility"],
    buyWhen: "Mid game on a hybrid hero who opens a fight with one ability and then shoots.",
    tip: "Put it on the ability you cast right before you start shooting.",
  },

  /* ---------------------------------------------------------------- */
  /* Tier 4                                                            */
  /* ---------------------------------------------------------------- */

  "Mystic Reverb": {
    plain: "Pick one ability; its hits heal you, slow the target and deal splash damage to enemies around them a few seconds later.",
    purposes: ["spirit-damage", "sustain", "crowd-control"],
    buyWhen: "Late game on a caster with one big ability that hits several enemies.",
    lookFor: "Enemies grouping up close together in fights.",
    tip: "It has its own cooldown, so pick an ability you cast every fight, not your spam skill.",
  },

  "Escalating Exposure": {
    plain: "Your spirit damage stacks a debuff that makes the target take more and more spirit damage from you. Also gives spirit resist.",
    purposes: ["spirit-damage"],
    buyWhen: "Late game on a spirit hero who hits the same targets repeatedly over a long fight.",
    lookFor: "Fights that last long enough for stacks to build.",
    counters: ["Tanky frontliners that outlast your combos"],
    weakTo: "Weak for one-shot burst heroes who can't keep stacks up.",
    tip: "Upgrade from Mystic Vulnerability.",
  },

  "Transcendent Cooldown": {
    plain: "Big reduction to both ability and item cooldowns. Also gives out-of-combat regen.",
    purposes: ["cooldowns"],
    buyWhen: "Late game, once your kit and active items are bought and you want them up more often.",
    tip: "Item cooldowns count too, so it gets better the more active items you carry.",
  },

  "Focus Lens": {
    plain: "Target an enemy to silence them; when the silence ends, a portion of the damage they took during it hits them again. Also lowers their spirit resist and Spirit Power.",
    purposes: ["counter", "spirit-damage"],
    buyWhen: "Late game when you need to shut down one key caster and burst them.",
    lookFor: "A fed enemy caster who decides fights with abilities.",
    counters: ["Fed spirit casters"],
    tip: "Dump your whole combo during the silence so the payoff at the end is bigger.",
  },

  "Scourge": {
    plain: "Cast on yourself or an ally to give spirit resist and debuff resist, and an aura that burns nearby enemies for a share of their max health.",
    purposes: ["survival", "support", "spirit-damage"],
    buyWhen: "Late game on a frontliner or brawler, or a support who wants to protect a diving teammate.",
    lookFor: "Your frontline is getting melted by spirit damage and slows.",
    counters: ["Burst spirit damage", "Debuffs and crowd control"],
    tip: "It also shrinks debuffs already on the target, so it works as a partial cleanse.",
  },

  "Vortex Web": {
    plain: "Throw a grenade that pulls all nearby enemies into a small area and hits them with Slowing Hex.",
    purposes: ["crowd-control"],
    buyWhen: "Late game when your team has area damage or ultimates that want enemies bunched up.",
    lookFor: "Allies with big area combos that keep missing spread-out enemies.",
    counters: ["Spread-out teams", "Mobile heroes: Billy, Celeste, Rat King"],
    tip: "Alt cast targets one enemy directly when you need a guaranteed hit.",
  },

  "Refresher": {
    plain: "Instantly resets all your ability cooldowns and restores all charges, on a very long cooldown.",
    purposes: ["cooldowns"],
    buyWhen: "Late game on a hero whose ultimate wins fights, so a second cast wins them twice.",
    lookFor: "Your ultimate is the reason your team wins fights.",
    weakTo: "Weak on heroes whose damage is spread across short cooldowns anyway.",
    tip: "Hold it until after you have used your ultimate and main combo in the same fight.",
  },

  "Echo Shard": {
    plain: "Pick one non-ultimate ability; activate Echo Shard to reset its cooldown, so you can cast it twice in a row.",
    purposes: ["cooldowns"],
    buyWhen: "Late game when one non-ultimate ability is your main burst or control.",
    weakTo: "Its own cooldown grows with the ability's cooldown, so long-cooldown picks make it slow.",
    tip: "Short-cooldown abilities that hit hard get the most from it.",
  },

  "Arctic Blast": {
    plain: "Release a big ice blast that deals spirit damage, freezes enemies briefly, then slows them and stops their stamina from recovering.",
    purposes: ["crowd-control", "spirit-damage"],
    buyWhen: "Late game on a brawler who wants to lock several enemies in place.",
    lookFor: "Enemies dashing out of your fights.",
    counters: ["Kiting and dashing", "Deadman Danny's jetpack"],
    tip: "Upgrade from Cold Front.",
  },

  "Ethereal Shift": {
    plain: "Become invulnerable for a few seconds. Afterward you get a short burst of Spirit Power, spirit resist and move speed.",
    purposes: ["survival"],
    buyWhen: "Late game when you are the main focus target or need a safe way to dodge a big ultimate.",
    lookFor: "You die to the same burst combo or ultimate every fight.",
    counters: ["Burst combos", "Big ultimates from Dynamo, Lash, Paradox and The Doorman"],
    weakTo: "You can't act while in the void, so it buys time rather than winning the fight.",
    tip: "Time it to the enemy ultimate's cast, then come out and fight with the bonus.",
  },

  "Cursed Relic": {
    plain: "Curse an enemy: they are interrupted, can't use abilities, guns or items for a few seconds, and lose their buffs. Your own damage is reduced while it lasts.",
    purposes: ["counter", "crowd-control"],
    buyWhen: "Late game when one enemy carry or ultimate decides every fight.",
    lookFor: "A fed enemy you can't kill, or a channeled ultimate that wipes your team.",
    counters: ["Seven's Storm Cloud", "Deadman Danny's jetpack", "Fed carries: Apollo, Calico, Rem, Solomon, Venator"],
    weakTo: "It cuts your own damage, so it is for shutting someone down while your team kills them.",
    tip: "It removes buffs, so cast it after they pop a defensive item.",
  },

  "Boundless Spirit": {
    plain: "A large chunk of Spirit Power plus a percentage boost, some health and out-of-combat regen.",
    purposes: ["spirit-damage"],
    buyWhen: "Late game on any spirit hero once your core is done.",
    tip: "Upgrade from Improved Spirit.",
  },

  "Mercurial Magnum": {
    plain: "Your chosen ability charges up over time; casting it deals bonus damage, reloads your gun and boosts fire rate, and your bullets deal extra spirit damage until you reload.",
    purposes: ["gun-damage", "spirit-damage"],
    buyWhen: "Late game on a hybrid gun hero who casts and then empties a magazine.",
    weakTo: "Pure casters who rarely shoot waste most of it.",
    tip: "Upgrade from Quicksilver Reload; the bullet bonus scales with your Spirit Power.",
  },

  "Magic Carpet": {
    plain: "Summon a carpet that flies you away and makes you immune to slows; any action ends the flight.",
    purposes: ["mobility", "survival"],
    buyWhen: "Late game when you get caught out often or need to rotate across the map fast.",
    lookFor: "You keep dying to slows while trying to run.",
    counters: ["Slows"],
    weakTo: "It takes a moment to summon and you can't use abilities during that, so summon it before you are caught.",
  },

  "Spirit Burn": {
    plain: "When you deal a big amount of spirit damage to an enemy in a short time, they explode, take burn damage and receive much less healing.",
    purposes: ["anti-heal", "spirit-damage"],
    buyWhen: "Late game on a burst caster when the enemy has healing or lifesteal.",
    lookFor: "Enemies surviving your combo and healing back up.",
    counters: ["Healing and lifesteal: Abrams, Nurse Harrow, Victor, Rat King, Paige"],
    weakTo: "Each enemy can only be burned once per cooldown.",
  },

  "Lightning Scroll": {
    plain: "Damage from your ultimate stuns the target and deals bonus spirit damage a few seconds later.",
    purposes: ["crowd-control", "spirit-damage"],
    buyWhen: "Late game on a hero whose ultimate deals damage to several enemies.",
    weakTo: "Useless if your ultimate deals no damage.",
    tip: "Follow up with area damage while they are stunned.",
  },
};
