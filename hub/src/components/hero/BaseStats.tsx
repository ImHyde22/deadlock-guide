import { heroes, type Hero, type HeroBaseStats } from "@/lib/data";

type Key = Exclude<keyof HeroBaseStats, "perBoon" | "pellets" | "reloadSingle">;
type Row = {
  label: string;
  /** Number used to compare heroes. */
  get: (s: HeroBaseStats) => number | null;
  show: (s: HeroBaseStats) => string;
  note?: (s: HeroBaseStats) => string | null;
  /** Lower is better (reload time). */
  low?: boolean;
};

const n = (v: number | null, d = 0) => (v == null ? "?" : v.toLocaleString("en-US", { maximumFractionDigits: d }));
const pick = (k: Key) => (s: HeroBaseStats) => s[k];

const GROUPS: { name: string; cls: string; rows: Row[] }[] = [
  {
    name: "Gun",
    cls: "weapon",
    rows: [
      {
        label: "Bullet damage",
        get: (s) => (s.bulletDamage == null ? null : s.bulletDamage * s.pellets),
        show: (s) => (s.pellets > 1 ? `${n(s.bulletDamage, 1)} × ${s.pellets}` : n(s.bulletDamage, 1)),
        note: (s) => (s.pellets > 1 ? "pellets per shot" : null),
      },
      { label: "Damage per second", get: pick("dps"), show: (s) => n(s.dps), note: (s) => `${n(s.dpsSustained)} counting reloads` },
      { label: "Fire rate", get: pick("fireRate"), show: (s) => `${n(s.fireRate, 1)}/s`, note: () => "shots per second" },
      { label: "Magazine", get: pick("clip"), show: (s) => n(s.clip) },
      {
        label: "Reload",
        get: pick("reload"),
        show: (s) => `${n(s.reload, 1)}s`,
        note: (s) => (s.reloadSingle ? "from empty, one shell at a time" : null),
        low: true,
      },
      { label: "Headshot bonus", get: pick("headshot"), show: (s) => `+${n(s.headshot)}%` },
      {
        label: "Damage falloff",
        get: pick("falloffStart"),
        show: (s) => `${n(s.falloffStart)}m`,
        note: (s) => `full damage up to here, weakest past ${n(s.falloffEnd)}m`,
      },
    ],
  },
  {
    name: "Body",
    cls: "vitality",
    rows: [
      { label: "Health", get: pick("health"), show: (s) => n(s.health) },
      { label: "Health regen", get: pick("healthRegen"), show: (s) => `${n(s.healthRegen, 1)}/s` },
      { label: "Move speed", get: pick("moveSpeed"), show: (s) => `${n(s.moveSpeed, 1)} m/s` },
      { label: "Sprint", get: pick("sprint"), show: (s) => `+${n(s.sprint, 1)} m/s`, note: () => "extra speed out of combat" },
      { label: "Stamina", get: pick("stamina"), show: (s) => n(s.stamina), note: () => "dashes before you wait" },
      { label: "Heavy melee", get: pick("heavyMelee"), show: (s) => n(s.heavyMelee), note: (s) => `light melee ${n(s.lightMelee)}` },
    ],
  },
  {
    name: "Each level-up (boon)",
    cls: "soul",
    rows: [
      { label: "Bullet damage", get: (s) => s.perBoon.bulletDamage, show: (s) => `+${n(s.perBoon.bulletDamage, 2)}` },
      { label: "Health", get: (s) => s.perBoon.health, show: (s) => `+${n(s.perBoon.health)}` },
      { label: "Spirit power", get: (s) => s.perBoon.spiritPower, show: (s) => `+${n(s.perBoon.spiritPower, 1)}` },
    ],
  },
];

const all = heroes.map((h) => h.stats).filter((s): s is HeroBaseStats => !!s);

function place(row: Row, s: HeroBaseStats) {
  const v = row.get(s);
  const vals = all.map(row.get).filter((x): x is number => x != null);
  if (v == null || !vals.length) return null;
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const frac = max === min ? 0.5 : (v - min) / (max - min);
  const better = vals.filter((x) => (row.low ? x < v : x > v)).length;
  // Ties count against a "Top 5" or "Bottom 5" label: it must be true for every hero sharing the value.
  const atLeast = vals.filter((x) => (row.low ? x <= v : x >= v)).length;
  const atMost = vals.filter((x) => (row.low ? x >= v : x <= v)).length;
  const tag = atLeast <= 5 ? "Top 5" : atMost <= 5 ? "Bottom 5" : null;
  return { frac: row.low ? 1 - frac : frac, rank: better + 1, of: vals.length, same: vals.every((x) => x === v), tag };
}

export function BaseStats({ hero }: { hero: Hero }) {
  const s = hero.stats;
  if (!s) return null;
  return (
    <div className="base-stats">
      {GROUPS.map((g) => (
        <div key={g.name} className={`bs-group bs-${g.cls}`}>
          <h3>{g.name}</h3>
          <dl>
            {g.rows.map((row) => {
              const p = place(row, s);
              const note = row.note?.(s);
              const tag = p && !p.same ? p.tag : null;
              return (
                <div key={row.label} className="bs-row">
                  <dt>
                    {row.label}
                    {note && <small>{note}</small>}
                  </dt>
                  <dd>
                    <b>{row.show(s)}</b>
                    {tag && <em className={tag === "Top 5" ? "hi" : "lo"}>{tag}</em>}
                  </dd>
                  {p && !p.same && (
                    <span
                      className="bs-bar"
                      role="img"
                      aria-label={`${p.rank} of ${p.of} heroes`}
                      title={`${p.rank} of ${p.of} heroes`}
                    >
                      <span style={{ width: `${Math.max(4, p.frac * 100)}%` }} />
                    </span>
                  )}
                </div>
              );
            })}
          </dl>
        </div>
      ))}
    </div>
  );
}
