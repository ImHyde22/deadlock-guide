// The whole match on one line: when each thing appears. Timings from the Nov 2026 patches.
type Ev = { t: number; label: string; kind: "farm" | "neutral" | "objective" | "rule"; repeat?: string };

const EVENTS: Ev[] = [
  { t: 0, label: "Mid-Boss is already up", kind: "neutral" },
  { t: 2, label: "Small Haunt camps", kind: "farm" },
  { t: 3, label: "Crates and Buff Containers", kind: "farm", repeat: "respawn every 2:45" },
  { t: 5, label: "Bridge buffs, Medium camps", kind: "neutral", repeat: "buffs every 5 min" },
  { t: 6, label: "Zipline boost unlocks", kind: "rule" },
  { t: 8, label: "Large camps, Sinner's Sacrifice", kind: "farm" },
  { t: 10, label: "First Soul Urn", kind: "neutral", repeat: "every 5 min" },
  { t: 11, label: "First Unstable Rift", kind: "neutral", repeat: "about every 7 min" },
  { t: 12, label: "Guardians lose all protection", kind: "objective" },
  { t: 18, label: "Walkers lose all protection", kind: "objective" },
  { t: 30, label: "Permanent buffs at full strength", kind: "rule" },
];

const PHASE_BANDS = [
  { from: 0, to: 10, name: "Laning" },
  { from: 10, to: 25, name: "Mid game" },
  { from: 25, to: 35, name: "Late game" },
];

const W = 1000;
const MAX = 35;
const x = (t: number) => 30 + (t / MAX) * (W - 60);

export function MatchTimeline() {
  return (
    <div className="timeline">
      <svg viewBox={`0 0 ${W} 120`} role="img" aria-label="Match timeline from 0 to 35 minutes, split into laning, mid game and late game." className="timeline-bands">
        {PHASE_BANDS.map((b, i) => (
          <g key={b.name}>
            <rect x={x(b.from)} y="20" width={x(b.to) - x(b.from)} height="44" className={`tl-band tl-band-${i}`} />
            <text x={x(b.from) + 10} y="49" className="tl-band-name">{b.name}</text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30, 35].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1="64" y2="76" className="tl-tick" />
            <text x={x(t)} y="96" textAnchor="middle" className="tl-min">{t}:00</text>
          </g>
        ))}
        {EVENTS.map((e) => (
          <circle key={e.label} cx={x(e.t)} cy="70" r="6" className={`tl-dot tl-${e.kind}`} />
        ))}
      </svg>
      <ol className="timeline-list">
        {EVENTS.map((e) => (
          <li key={e.label} className={`tl-${e.kind}`}>
            <time>{e.t}:00</time>
            <span>
              {e.label}
              {e.repeat && <em>, then {e.repeat}</em>}
            </span>
          </li>
        ))}
      </ol>
      <p className="timeline-legend">
        <span className="tl-farm">Farming</span>
        <span className="tl-neutral">Neutral objectives</span>
        <span className="tl-objective">Lane objectives</span>
        <span className="tl-rule">Rule changes</span>
      </p>
    </div>
  );
}
