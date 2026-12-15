"use client";

import { useState } from "react";
import map from "@/data/map.json";

export type MapLayer =
  | "lanes"
  | "shops"
  | "objectives"
  | "midboss"
  | "urn"
  | "camps"
  | "boxes"
  | "statues"
  | "sinners"
  | "route"
  | "movement";

type P = [number, number];
const S = 1000; // SVG units across the map
const xy = (p: number[]) => [p[0] * S, p[1] * S] as const;

const LAYER_INFO: Record<MapLayer, { name: string; color: string }> = {
  lanes: { name: "Lanes", color: "#c9a35b" },
  shops: { name: "Shops", color: "#ece3cf" },
  objectives: { name: "Guardians and bases", color: "#d76a5a" },
  midboss: { name: "Mid-Boss", color: "#e2b04a" },
  urn: { name: "Urn spawns and drop-offs", color: "#8fe8dc" },
  camps: { name: "Haunt camps", color: "#b88af0" },
  boxes: { name: "Crates", color: "#c48a4a" },
  statues: { name: "Buff Containers", color: "#f0d36a" },
  sinners: { name: "Sinner's Sacrifice", color: "#ff7ab6" },
  route: { name: "Example box route", color: "#8fe8dc" },
  movement: { name: "Teleporters and jump pads", color: "#9fc6ff" },
};

const centroid = (pts: P[]): P => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];

/** An illustrative box route: a loop out from your York lane through well-spaced crates, then back to the lane. */
function exampleRoute(): P[] {
  const d = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const shop = (map.shops.find((s) => s.team === 0 && s.kind === "lane")?.at ?? [0.3, 0.6]) as P;
  // Start on the York lane itself, next to your Guardian.
  const york = (map.lanes.find((l) => l.color.toLowerCase() === "#f1cc30")?.points ?? [shop]) as P[];
  const start = york.reduce((best, p) => (d(p, shop) < d(best, shop) ? p : best), york[0]);
  const pool = [...(map.toughCrates as P[]), ...(map.buffContainers as P[]), ...(map.crates as P[])].filter(
    (p) => d(p, start) < 0.16 && d(p, start) > 0.03 && p[0] > start[0] + 0.03,
  );
  const stops: P[] = [];
  for (const p of pool) {
    if (stops.length >= 7) break;
    if (stops.every((q) => d(p, q) > 0.045)) stops.push(p);
  }
  if (!stops.length) return [];
  const c: P = [stops.reduce((n, p) => n + p[0], 0) / stops.length, stops.reduce((n, p) => n + p[1], 0) / stops.length];
  const ang = (p: P) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  const a0 = ang(start);
  stops.sort((p, q) => ((ang(p) - a0 + 2 * Math.PI) % (2 * Math.PI)) - ((ang(q) - a0 + 2 * Math.PI) % (2 * Math.PI)));
  return [start, ...stops, start];
}

const ROUTE = exampleRoute();

export function MapView({ layers, focus }: { layers: MapLayer[]; focus?: string }) {
  const [on, setOn] = useState<Set<MapLayer>>(new Set(layers));
  const toggle = (l: MapLayer) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(l)) next.delete(l);
      else next.add(l);
      return next;
    });
  const has = (l: MapLayer) => on.has(l);
  const guardians = map.shops.filter((s) => s.kind === "lane");
  const bases = [0, 1].map((team) => ({ team, at: centroid(map.sentries.filter((s) => s.team === team).map((s) => s.at as P)) }));
  const vaults = map.camps.filter((c) => c.kind === "vault");
  const camps = map.camps.filter((c) => c.kind !== "vault");
  const tierR: Record<string, number> = { weak: 7, medium: 10, strong: 14 };

  return (
    <div className="mapview" data-focus={focus}>
      <div className="mapview-frame">
        <img src={map.image} alt="" className="mapview-img" />
        <svg viewBox={`0 0 ${S} ${S}`} className="mapview-svg" role="img" aria-label={`Deadlock map showing ${[...on].map((l) => LAYER_INFO[l].name).join(", ")}`}>
          {has("lanes") &&
            map.lanes.map((l) => (
              <polyline key={l.color} points={l.points.map((p) => xy(p).join(",")).join(" ")} fill="none" stroke={l.color} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
            ))}
          {has("lanes") && (
            <>
              <text x="500" y="985" textAnchor="middle" className="mv-team">The Hidden King (bottom)</text>
              <text x="500" y="26" textAnchor="middle" className="mv-team">The Archmother (top)</text>
              <text x="70" y="420" className="mv-lane" fill="#F1CC30">York</text>
              <text x="520" y="430" className="mv-lane" fill="#29b1cc">Broadway</text>
              <text x="850" y="420" className="mv-lane" fill="#59b247">Greenwich</text>
            </>
          )}
          {has("movement") && (
            <>
              {map.jumpPads.map((p, i) => <path key={`j${i}`} d={`M${xy(p)[0] - 7} ${xy(p)[1] + 5} l7 -12 l7 12z`} fill="#9fc6ff" opacity="0.8" />)}
              {map.teleporters.map((p, i) => <circle key={`t${i}`} cx={xy(p)[0]} cy={xy(p)[1]} r="10" fill="none" stroke="#9fc6ff" strokeWidth="4" />)}
            </>
          )}
          {has("boxes") && (
            <>
              {map.crates.map((p, i) => <rect key={`c${i}`} x={xy(p)[0] - 3} y={xy(p)[1] - 3} width="6" height="6" fill="#c48a4a" />)}
              {map.toughCrates.map((p, i) => <rect key={`tc${i}`} x={xy(p)[0] - 5} y={xy(p)[1] - 5} width="10" height="10" fill="#ece3cf" stroke="#0d1d1b" strokeWidth="1.5" />)}
            </>
          )}
          {has("statues") && map.buffContainers.map((p, i) => <circle key={`b${i}`} cx={xy(p)[0]} cy={xy(p)[1]} r="5" fill="#f0d36a" stroke="#0d1d1b" strokeWidth="1.5" />)}
          {has("camps") &&
            camps.map((c) => (
              <g key={c.name}>
                <circle cx={xy(c.at)[0]} cy={xy(c.at)[1]} r={tierR[c.kind] ?? 8} fill="#b88af0" fillOpacity="0.35" stroke="#b88af0" strokeWidth="3" />
                {c.kind === "strong" && <circle cx={xy(c.at)[0]} cy={xy(c.at)[1]} r="4" fill="#b88af0" />}
              </g>
            ))}
          {has("sinners") &&
            vaults.map((c) => (
              <path key={c.name} d={`M${xy(c.at)[0]} ${xy(c.at)[1] - 11} l11 11 l-11 11 l-11 -11z`} fill="#ff7ab6" stroke="#0d1d1b" strokeWidth="2" />
            ))}
          {has("route") && ROUTE.length > 0 && (
            <polyline points={ROUTE.map((p) => xy(p).join(",")).join(" ")} fill="none" stroke="#8fe8dc" strokeWidth="4" strokeDasharray="10 8" className="mv-route" />
          )}
          {has("route") && ROUTE.length > 0 && (
            <text x={xy(ROUTE[0])[0] - 14} y={xy(ROUTE[0])[1] + 6} textAnchor="end" className="mv-label">Start in lane</text>
          )}
          {has("route") && ROUTE.slice(1, -1).map((p, i) => (
            <g key={`r${i}`}>
              <circle cx={xy(p)[0]} cy={xy(p)[1]} r="11" fill="#0d1d1b" stroke="#8fe8dc" strokeWidth="2.5" />
              <text x={xy(p)[0]} y={xy(p)[1] + 5} textAnchor="middle" className="mv-step">{i + 1}</text>
            </g>
          ))}
          {has("urn") && (
            <>
              {map.urnSpawns.map((p, i) => <circle key={`u${i}`} cx={xy(p)[0]} cy={xy(p)[1]} r="12" fill="none" stroke="#8fe8dc" strokeWidth="3" strokeDasharray="4 4" />)}
              {map.urnPads.map((p, i) => (
                <g key={`p${i}`}>
                  <circle cx={xy(p)[0]} cy={xy(p)[1]} r="17" fill="#8fe8dc" fillOpacity="0.25" stroke="#8fe8dc" strokeWidth="4" />
                  <text x={xy(p)[0]} y={xy(p)[1] - 26} textAnchor="middle" className="mv-label">Drop-off</text>
                </g>
              ))}
              {(() => {
                // Urns spawn on one side and are delivered to the pad on the other side.
                const pad = map.urnPads[1] as P;
                const from = (map.urnSpawns as P[]).filter((p) => p[0] < 0.5).sort((a, b) => Math.abs(a[1] - pad[1]) - Math.abs(b[1] - pad[1]))[0];
                if (!from) return null;
                const [x1, y1] = xy(from);
                const [x2, y2] = xy(pad);
                return (
                  <>
                    <text x={x1} y={y1 + 32} textAnchor="middle" className="mv-label">Spawn</text>
                    <path d={`M${x1 + 16} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 90} ${x2 - 22} ${y2}`} fill="none" stroke="#8fe8dc" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" className="mv-route" markerEnd="url(#mv-arrow)" />
                  </>
                );
              })()}
            </>
          )}
          {has("shops") &&
            map.shops.map((s, i) => (
              <g key={`s${i}`}>
                <rect x={xy(s.at)[0] - 9} y={xy(s.at)[1] - 9} width="18" height="18" rx="3" fill={s.kind === "secret" ? "#ece3cf" : "#0d1d1b"} stroke="#ece3cf" strokeWidth="3" />
                {s.kind === "secret" && <text x={xy(s.at)[0]} y={xy(s.at)[1] + 30} textAnchor="middle" className="mv-label">Secret shop</text>}
              </g>
            ))}
          {has("objectives") && (
            <>
              {guardians.map((g, i) => (
                <path key={`g${i}`} d={`M${xy(g.at)[0] + 16} ${xy(g.at)[1] - 12} l10 -10 l10 10 l-10 10z`} fill={g.team === 0 ? "#e7b659" : "#5b79e6"} stroke="#0d1d1b" strokeWidth="2" />
              ))}
              {bases.map((b) => (
                <g key={b.team}>
                  <circle cx={xy(b.at)[0]} cy={xy(b.at)[1]} r="24" fill={b.team === 0 ? "#e7b659" : "#5b79e6"} fillOpacity="0.3" stroke={b.team === 0 ? "#e7b659" : "#5b79e6"} strokeWidth="4" />
                  <text x={xy(b.at)[0] + 32} y={xy(b.at)[1] + 6} className="mv-label">Patron</text>
                </g>
              ))}
            </>
          )}
          {has("midboss") && (
            <g>
              <circle cx="500" cy="500" r="26" fill="#e2b04a" fillOpacity="0.25" stroke="#e2b04a" strokeWidth="4" className="mv-pulse" />
              <text x="500" y="548" textAnchor="middle" className="mv-label">Mid-Boss pit (under Times Square)</text>
            </g>
          )}
          <defs>
            <marker id="mv-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10z" fill="#8fe8dc" />
            </marker>
          </defs>
        </svg>
      </div>
      <div className="mapview-legend" role="group" aria-label="Map layers">
        {(Object.keys(LAYER_INFO) as MapLayer[])
          .filter((l) => layers.includes(l) || focus === "map-overview")
          .map((l) => (
            <button key={l} type="button" className="mv-toggle" aria-pressed={has(l)} onClick={() => toggle(l)} style={{ "--c": LAYER_INFO[l].color } as React.CSSProperties}>
              {LAYER_INFO[l].name}
            </button>
          ))}
      </div>
    </div>
  );
}
