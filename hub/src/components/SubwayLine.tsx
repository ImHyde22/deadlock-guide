"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type Station = { id: string; name: string; dot: string; sub?: string; panel: ReactNode };

/** A subway line of stations. Pick a station to read its panel. Used for any real sequence. */
export function SubwayLine({
  stations,
  color,
  label,
  hashPrefix,
}: {
  stations: Station[];
  color?: string;
  label: string;
  /** If set, a URL hash like #<prefix><station id> opens that station (used by search links). */
  hashPrefix?: string;
}) {
  const [active, setActive] = useState(stations[0]?.id);
  const base = useId();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hashPrefix) return;
    const sync = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const s = id.startsWith(hashPrefix) && stations.find((st) => st.id === id.slice(hashPrefix.length));
      if (s) {
        setActive(s.id);
        root.current?.scrollIntoView({ block: "start" });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [hashPrefix, stations]);
  const current = stations.find((s) => s.id === active) ?? stations[0];
  const style = { "--n": stations.length, ...(color ? { "--line": color } : {}) } as CSSProperties;

  function onKey(e: React.KeyboardEvent, i: number) {
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? i + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const s = stations[(next + stations.length) % stations.length];
    setActive(s.id);
    document.getElementById(`${base}-tab-${s.id}`)?.focus();
  }

  return (
    <div className="line" style={style} ref={root}>
      <div className="line-track" role="tablist" aria-label={label}>
        {stations.map((s, i) => (
          <button
            key={s.id}
            id={`${base}-tab-${s.id}`}
            role="tab"
            className="station"
            aria-selected={s.id === current.id}
            aria-controls={`${base}-panel`}
            tabIndex={s.id === current.id ? 0 : -1}
            onClick={() => setActive(s.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="station-dot" aria-hidden="true">{s.dot}</span>
            <span className="station-name">{s.name}</span>
            {s.sub && <span className="station-sub">{s.sub}</span>}
          </button>
        ))}
      </div>
      <div className="line-panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${current.id}`}>
        {current.panel}
      </div>
    </div>
  );
}
