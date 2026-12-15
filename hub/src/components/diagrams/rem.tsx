import "./diagrams.css";

// Top-down animated sketches of Rem's abilities. Shown when no real clip exists.
const Floor = () => (
  <>
    <rect className="dg-ink" width="320" height="200" />
    {[40, 80, 120, 160].map((y) => (
      <line key={y} className="dg-floor" x1="0" x2="320" y1={y} y2={y} />
    ))}
  </>
);

function PillowToss() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Rem throws a pillow in an arc. It hits the enemy, knocks them back, and lowers Rem's other cooldowns.">
      <Floor />
      <circle className="dg-hero" cx="60" cy="140" r="11" />
      <text className="dg-label" x="45" y="170">You</text>
      <g className="pt-enemy">
        <circle className="dg-enemy" cx="225" cy="140" r="11" />
        <text className="dg-label" x="205" y="170">Enemy</text>
      </g>
      <rect className="pt-pillow" x="-9" y="-6" width="18" height="12" rx="5" />
      <circle className="pt-hit" cx="225" cy="140" r="14" />
      <text className="pt-cd" x="30" y="112">cooldowns ↓</text>
      <path d="M70 132 Q150 20 220 135" fill="none" stroke="var(--rule)" strokeDasharray="4 5" />
    </svg>
  );
}

function TagAlong() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Rem jumps onto an ally. The ally gets a burst heal, bigger when their health is low, then regeneration.">
      <Floor />
      <rect x="198" y="92" width="48" height="6" rx="2" fill="var(--rule)" />
      <rect className="ta-hp" x="198" y="92" width="48" height="6" rx="2" />
      <circle className="dg-ally" cx="222" cy="125" r="13" />
      <text className="dg-label" x="208" y="160">Ally</text>
      <circle className="ta-ring" cx="222" cy="125" r="16" />
      <circle className="ta-rem" r="9" />
      <text className="dg-label ta-you" x="40" y="182">You</text>
    </svg>
  );
}

function LilHelpers() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Rem sends Helpers out: one collects a box, one boosts a trooper, one speeds up an ally.">
      <Floor />
      <circle className="dg-hero" cx="160" cy="160" r="11" />
      <text className="dg-label" x="147" y="190">You</text>
      <rect className="lh-box" x="38" y="48" width="22" height="22" rx="2" />
      <text className="dg-label" x="36" y="88">Box</text>
      <text className="lh-souls" x="30" y="40">+souls</text>
      <path className="lh-trooper" d="M160 30 l12 12 l-12 12 l-12 -12z" />
      <text className="dg-label" x="140" y="72">Trooper</text>
      <circle className="lh-buff" cx="160" cy="42" r="18" />
      <circle className="dg-ally" cx="270" cy="70" r="11" />
      <text className="dg-label" x="258" y="98">Ally</text>
      <path className="lh-speed" d="M286 62 h16 M288 70 h20 M286 78 h16" />
      <circle className="lh-helper lh-h1" r="5" />
      <circle className="lh-helper lh-h2" r="5" />
      <circle className="lh-helper lh-h3" r="5" />
    </svg>
  );
}

function Naptime() {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Rem channels a gaze through a wall. Enemies inside are slowed, then fall asleep.">
      <Floor />
      <polygon className="np-cone" points="44,110 310,40 310,180" />
      <rect className="dg-wall" x="138" y="46" width="14" height="128" />
      <text className="dg-label" x="112" y="190">Wall: no problem</text>
      <circle className="dg-hero" cx="40" cy="110" r="11" />
      <text className="dg-label" x="28" y="140">You</text>
      <g className="np-enemies">
        <circle className="dg-enemy" cx="232" cy="88" r="11" />
        <circle className="dg-enemy" cx="256" cy="140" r="11" />
      </g>
      <text className="np-z np-z1" x="240" y="72">z</text>
      <text className="np-z np-z2" x="264" y="124">z</text>
      <text className="np-z np-z3" x="250" y="60">Z</text>
      <text className="np-chan" x="20" y="30">channel ~2s</text>
    </svg>
  );
}

export const remDiagrams: Record<number, () => React.JSX.Element> = {
  1: PillowToss,
  2: TagAlong,
  3: LilHelpers,
  4: Naptime,
};
