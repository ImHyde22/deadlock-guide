import type { ReactNode } from "react";
import type { Diagram, DEl, Pt, Tone, Win } from "@/content/diagrams/types";
import "./diagrams.css";

/*
  Draws a diagram spec (src/content/diagrams/<hero>.ts) as an animated top-down SVG.
  Everything runs on one 4 second loop; windows are fractions of that loop (0 = start, 1 = end).
  SMIL animation keeps each spec self-contained: no per-diagram CSS.
*/

const DUR = "4s";
const W = 320;
const H = 200;

export const TONE: Record<Tone, string> = {
  you: "var(--dg-you)",
  ally: "var(--dg-ally)",
  enemy: "var(--dg-enemy)",
  neutral: "var(--dg-neutral)",
  spirit: "var(--spirit)",
  weapon: "var(--weapon)",
  vitality: "var(--vitality)",
  soul: "var(--soul)",
  paper: "var(--paper)",
  brass: "var(--brass)",
  cold: "var(--dg-cold)",
  fire: "var(--dg-fire)",
  dark: "var(--dg-dark)",
};

const r3 = (n: number) => Math.round(n * 1000) / 1000;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** keyTimes must start at 0, end at 1 and never go backwards. */
function keys(pairs: [number, number | string][]): { keyTimes: string; values: string } {
  const pts = [...pairs].map(([t, v]) => [r3(clamp(t)), v] as [number, number | string]);
  if (pts[0][0] !== 0) pts.unshift([0, pts[0][1]]);
  if (pts[pts.length - 1][0] !== 1) pts.push([1, pts[pts.length - 1][1]]);
  for (let i = 1; i < pts.length; i++) if (pts[i][0] < pts[i - 1][0]) pts[i][0] = pts[i - 1][0];
  return { keyTimes: pts.map((p) => p[0]).join(";"), values: pts.map((p) => p[1]).join(";") };
}

/** Opacity that is `on` inside the window and `off` outside it, with short fades. */
function Show({ win, on = 1, off = 0, fade = 0.03 }: { win: Win; on?: number; off?: number; fade?: number }) {
  const [a, b] = win;
  const k = keys([
    [a, off],
    [a + fade, on],
    [b - fade, on],
    [b, off],
  ]);
  return <animate attributeName="opacity" dur={DUR} repeatCount="indefinite" calcMode="linear" {...k} />;
}

/** Moves the parent along `path` during `win`. */
function Move({ path, win }: { path: string; win: Win }) {
  const [a, b] = win;
  const k = keys([
    [a, 0],
    [b, 1],
  ]);
  return (
    <animateMotion
      path={path}
      dur={DUR}
      repeatCount="indefinite"
      calcMode="linear"
      keyPoints={k.values}
      keyTimes={k.keyTimes}
    />
  );
}

function Label({ at, text, dy = 26 }: { at: Pt; text: string; dy?: number }) {
  return (
    <text className="dg-label" x={at[0]} y={at[1] + dy} textAnchor="middle">
      {text}
    </text>
  );
}

function UnitShape({ who, r }: { who: string; r: number }) {
  switch (who) {
    case "trooper":
      return <path d={`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0Z`} fill="var(--dg-neutral)" />;
    case "ally-trooper":
      return <path d={`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0Z`} fill="var(--dg-ally)" />;
    case "enemy-trooper":
      return <path d={`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0Z`} fill="var(--dg-enemy)" />;
    case "camp":
      return <circle r={r} fill="var(--dg-neutral)" stroke="var(--paper-dim)" strokeWidth="1.5" />;
    case "box":
      return <rect x={-r} y={-r} width={r * 2} height={r * 2} rx="2" fill="#8a6a3e" stroke="var(--brass)" />;
    case "turret":
      return (
        <g>
          <rect x={-r} y={-r} width={r * 2} height={r * 2} rx="3" fill="var(--dg-you)" opacity="0.85" />
          <circle r={r * 0.45} fill="var(--ink)" />
        </g>
      );
    case "ally":
      return <circle r={r} fill="var(--dg-ally)" />;
    case "enemy":
      return <circle r={r} fill="var(--dg-enemy)" />;
    case "clone":
      return <circle r={r} fill="none" stroke="var(--dg-you)" strokeWidth="2.5" strokeDasharray="3 3" />;
    default:
      // Light outline so the hero never reads as an enemy, even when the hero colour is red.
      return <circle r={r} fill="var(--dg-you)" stroke="var(--paper)" strokeWidth="2.5" />;
  }
}

function Unit({ el }: { el: Extract<DEl, { t: "unit" }> }) {
  const r = el.r ?? (el.who.includes("trooper") || el.who === "box" ? 8 : 11);
  const states: ReactNode[] = [];
  // Dim (asleep, dead, hidden) windows combine into one opacity track.
  const dims = [...(el.dim ?? []), ...(el.hide ?? []).map((w) => ({ win: w, to: 0.15 }))];
  if (dims.length) {
    const pairs: [number, number][] = [];
    for (const d of dims.sort((x, y) => x.win[0] - y.win[0])) {
      const to = d.to ?? 0.35;
      pairs.push([d.win[0], 1], [d.win[0] + 0.03, to], [d.win[1] - 0.03, to], [d.win[1], 1]);
    }
    const k = keys(pairs);
    states.push(<animate key="dim" attributeName="opacity" dur={DUR} repeatCount="indefinite" {...k} />);
  }
  if (el.show) states.push(<Show key="show" win={el.show} />);
  const body = (
    <>
      {states}
      <UnitShape who={el.who} r={r} />
      {el.label && <Label at={[0, 0]} text={el.label} dy={r + 15} />}
    </>
  );
  if (el.move) {
    // The path must start at `at`. Speed is even along the path.
    const [a, b] = el.move.win;
    const k = keys(el.stay ? [[a, 0], [b, 1]] : [[a, 0], [b, 1], [0.97, 1], [1, 0]]);
    return (
      <g>
        <animateMotion
          path={el.move.path}
          dur={DUR}
          repeatCount="indefinite"
          calcMode="linear"
          keyPoints={k.values}
          keyTimes={k.keyTimes}
        />
        {body}
      </g>
    );
  }
  return <g transform={`translate(${el.at[0]} ${el.at[1]})`}>{body}</g>;
}

function ShotShape({ shape, tone }: { shape: string; tone: string }) {
  switch (shape) {
    case "bolt":
      return <rect x="-8" y="-2" width="16" height="4" rx="2" fill={tone} />;
    case "orb":
      return <circle r="7" fill={tone} opacity="0.9" />;
    case "blade":
      return <path d="M-8 -6 L8 0 L-8 6 L-4 0Z" fill={tone} />;
    case "square":
      return <rect x="-6" y="-6" width="12" height="12" rx="2" fill={tone} />;
    case "pillow":
      return <rect x="-9" y="-6" width="18" height="12" rx="5" fill={tone} />;
    default:
      return <circle r="4" fill={tone} />;
  }
}

function Shot({ el }: { el: Extract<DEl, { t: "shot" }> }) {
  const tone = TONE[el.tone ?? "paper"];
  const count = el.count ?? 1;
  const gap = el.gap ?? 0.06;
  const len = el.win[1] - el.win[0];
  return (
    <>
      {el.trail && <path d={el.path} fill="none" stroke="var(--rule)" strokeDasharray="4 5" />}
      {Array.from({ length: count }, (_, i) => {
        const win: Win = [el.win[0] + i * gap, el.win[0] + i * gap + len];
        return (
          <g key={i} opacity="0">
            <Show win={win} fade={0.01} />
            <Move path={el.path} win={win} />
            <ShotShape shape={el.shape ?? "dot"} tone={tone} />
          </g>
        );
      })}
    </>
  );
}

function Zone({ el }: { el: Extract<DEl, { t: "zone" }> }) {
  const tone = TONE[el.tone];
  const common = {
    fill: tone,
    fillOpacity: el.fill ?? 0.22,
    stroke: tone,
    strokeWidth: 2,
    strokeDasharray: el.dashed ? "5 4" : undefined,
  };
  const [a, b] = el.win;
  const grow = el.shape === "circle" && el.grow ? Math.min(0.15, (b - a) / 2) : 0;
  if (el.shape === "circle") {
    const k = keys([
      [a, 0],
      [a + grow, el.r],
      [b, el.r],
      [b + 0.01, 0],
    ]);
    return (
      <circle cx={el.at[0]} cy={el.at[1]} r={el.grow ? 0 : el.r} {...common} opacity="0">
        <Show win={el.win} />
        {el.grow && <animate attributeName="r" dur={DUR} repeatCount="indefinite" {...k} />}
      </circle>
    );
  }
  return (
    <polygon points={el.points} {...common} opacity="0">
      <Show win={el.win} />
    </polygon>
  );
}

function Beam({ el }: { el: Extract<DEl, { t: "beam" }> }) {
  const tone = TONE[el.tone];
  return (
    <line
      x1={el.from[0]}
      y1={el.from[1]}
      x2={el.to[0]}
      y2={el.to[1]}
      stroke={tone}
      strokeWidth={el.width ?? 4}
      strokeLinecap="round"
      strokeDasharray={el.dashed ? "6 5" : undefined}
      opacity="0"
    >
      <Show win={el.win} />
    </line>
  );
}

function Pulse({ el }: { el: Extract<DEl, { t: "pulse" }> }) {
  const tone = TONE[el.tone];
  const t = el.time;
  const R = el.r ?? 26;
  const rk = keys([
    [t, 4],
    [t + 0.15, R],
  ]);
  const ok = keys([
    [t - 0.001, 0],
    [t, 1],
    [t + 0.15, 0],
  ]);
  return (
    <circle cx={el.at[0]} cy={el.at[1]} r="4" fill="none" stroke={tone} strokeWidth="3" opacity="0">
      <animate attributeName="r" dur={DUR} repeatCount="indefinite" {...rk} />
      <animate attributeName="opacity" dur={DUR} repeatCount="indefinite" {...ok} />
    </circle>
  );
}

function Tag({ el }: { el: Extract<DEl, { t: "tag" }> }) {
  const tone = TONE[el.tone ?? "paper"];
  const [a, b] = el.win;
  const k = keys([
    [a, `0 6`],
    [a + 0.06, `0 0`],
    [b, `0 -2`],
  ]);
  return (
    <text x={el.at[0]} y={el.at[1]} className="dg-tag" fill={tone} textAnchor="middle" opacity="0">
      <Show win={el.win} />
      <animateTransform attributeName="transform" type="translate" dur={DUR} repeatCount="indefinite" {...k} />
      {el.text}
    </text>
  );
}

function Bar({ el }: { el: Extract<DEl, { t: "bar" }> }) {
  const w = el.w ?? 44;
  const tone = TONE[el.tone ?? "vitality"];
  const x = el.at[0] - w / 2;
  const k = keys([
    [el.time, w * el.from],
    [el.time + 0.06, w * el.to],
    [0.95, w * el.to],
    [1, w * el.from],
  ]);
  return (
    <g>
      <rect x={x} y={el.at[1]} width={w} height="6" rx="2" fill="var(--rule)" />
      <rect x={x} y={el.at[1]} width={w * el.from} height="6" rx="2" fill={tone}>
        <animate attributeName="width" dur={DUR} repeatCount="indefinite" {...k} />
      </rect>
    </g>
  );
}

function El({ el }: { el: DEl }) {
  switch (el.t) {
    case "unit":
      return <Unit el={el} />;
    case "shot":
      return <Shot el={el} />;
    case "zone":
      return <Zone el={el} />;
    case "beam":
      return <Beam el={el} />;
    case "pulse":
      return <Pulse el={el} />;
    case "tag":
      return <Tag el={el} />;
    case "bar":
      return <Bar el={el} />;
    case "wall":
      return <rect className="dg-wall" x={el.x} y={el.y} width={el.w} height={el.h} />;
    case "path":
      return (
        <path
          d={el.d}
          fill="none"
          stroke={el.tone ? TONE[el.tone] : "var(--rule)"}
          strokeWidth="2"
          strokeDasharray={el.dashed === false ? undefined : "4 5"}
        />
      );
    case "text":
      return (
        <text className="dg-label" x={el.at[0]} y={el.at[1]} textAnchor="middle" fill={el.tone ? TONE[el.tone] : undefined}>
          {el.text}
        </text>
      );
  }
}

/** Draw order: ground first (zones, walls, paths), then units, then effects on top. */
const LAYER: Record<DEl["t"], number> = { path: 0, zone: 1, wall: 2, beam: 3, unit: 4, bar: 5, shot: 6, pulse: 7, tag: 8, text: 9 };

export function DiagramView({ d }: { d: Diagram }) {
  const els = d.els.map((el, i) => ({ el, i })).sort((a, b) => LAYER[a.el.t] - LAYER[b.el.t] || a.i - b.i);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={d.alt} className="dg-svg">
      <rect className="dg-ink" width={W} height={H} />
      {[40, 80, 120, 160].map((y) => (
        <line key={y} className="dg-floor" x1="0" x2={W} y1={y} y2={y} />
      ))}
      {els.map(({ el, i }) => (
        <El key={i} el={el} />
      ))}
    </svg>
  );
}
