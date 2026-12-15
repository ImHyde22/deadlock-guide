import "./guide-diagrams.css";

const Floor = ({ h = 220 }: { h?: number }) => (
  <>
    <rect className="dg-ink" width="360" height={h} />
    {Array.from({ length: Math.floor(h / 40) }, (_, i) => (
      <line key={i} className="dg-floor" x1="0" x2="360" y1={(i + 1) * 40} y2={(i + 1) * 40} />
    ))}
  </>
);

/** A trooper dies, its soul orb floats up; shooting it secures the souls, the enemy can shoot it to deny. */
export function SoulOrb() {
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="An enemy trooper dies and drops a soul orb. You shoot the orb to secure its souls before the enemy shoots it to deny you.">
      <Floor />
      <circle className="dg-hero" cx="60" cy="170" r="12" />
      <text className="dg-label" x="47" y="202">You</text>
      <circle className="dg-enemy" cx="300" cy="170" r="12" />
      <text className="dg-label" x="282" y="202">Enemy</text>
      <path className="so-trooper" d="M180 150 l10 10 l-10 10 l-10 -10z" />
      <text className="dg-label so-tlabel" x="150" y="194">Trooper dies</text>
      <circle className="so-orb" cx="180" cy="150" r="9" />
      <line className="so-shot" x1="72" y1="166" x2="180" y2="92" />
      <text className="so-plus" x="165" y="70">+ souls</text>
      <text className="dg-label" x="12" y="24">Last hit, then shoot the orb as it rises</text>
    </svg>
  );
}

/** Souls from a kill are split between allies close by. */
export function SoulSharing() {
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="Souls from a trooper kill are shared with allies standing nearby. An ally far away gets nothing.">
      <Floor />
      <circle className="ss-radius" cx="170" cy="120" r="78" />
      <path className="so-trooper" d="M170 110 l10 10 l-10 10 l-10 -10z" />
      <circle className="dg-hero" cx="120" cy="150" r="11" />
      <text className="dg-label" x="104" y="180">You</text>
      <circle className="dg-ally" cx="225" cy="90" r="11" />
      <text className="dg-label" x="210" y="72">Ally, nearby</text>
      <circle className="dg-ally ss-far" cx="320" cy="180" r="11" />
      <text className="dg-label" x="276" y="212">Ally, too far</text>
      <circle className="ss-p1 ss-soul" r="5" />
      <circle className="ss-p2 ss-soul" r="5" />
      <text className="dg-label" x="12" y="24">Nearby allies get a share</text>
    </svg>
  );
}

const CHAIN = ["Guardian", "Walker", "Base Guardians", "Shrines", "Patron"];

/** The objectives you must break, in order, to win. */
export function ObjectiveChain() {
  return (
    <svg viewBox="0 0 560 150" role="img" aria-label="Objectives in order: Guardian, then Walker, then Base Guardians, then Shrines, then the Patron.">
      <rect className="dg-ink" width="560" height="150" />
      <line x1="56" x2="504" y1="62" y2="62" className="oc-line" />
      {CHAIN.map((name, i) => {
        const x = 56 + i * 112;
        const last = i === CHAIN.length - 1;
        return (
          <g key={name} className="oc-stop" style={{ animationDelay: `${i * 0.5}s` }}>
            <circle cx={x} cy="62" r={last ? 22 : 16} className={last ? "oc-patron" : "oc-dot"} />
            <text x={x} y="112" textAnchor="middle" className="oc-name">{name}</text>
            <text x={x} y="132" textAnchor="middle" className="dg-label">{["In each lane", "Further back", "Guard the base", "Shield the Patron", "Win the match"][i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** The three item colours and what they power. */
export function ItemCategories() {
  const cats = [
    { c: "var(--weapon)", name: "Weapon", what: "Gun damage, fire rate, ammo" },
    { c: "var(--vitality)", name: "Vitality", what: "Health, resists, healing" },
    { c: "var(--spirit)", name: "Spirit", what: "Ability damage, cooldowns" },
  ];
  return (
    <svg viewBox="0 0 560 150" role="img" aria-label="Three item categories: Weapon (orange) for gun damage, Vitality (green) for health and resists, Spirit (purple) for ability damage and cooldowns.">
      <rect className="dg-ink" width="560" height="150" />
      {cats.map((k, i) => (
        <g key={k.name} transform={`translate(${30 + i * 180} 25)`}>
          <rect width="150" height="100" rx="6" fill="none" stroke={k.c} strokeWidth="2" />
          <rect width="8" height="100" rx="3" fill={k.c} />
          <text x="22" y="40" className="ic-name" fill={k.c}>{k.name}</text>
          <foreignObject x="22" y="50" width="120" height="48">
            <p className="ic-what">{k.what}</p>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}
