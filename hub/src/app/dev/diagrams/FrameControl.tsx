"use client";
import { useEffect, useState } from "react";

/** Freeze every diagram at one moment of the loop, and filter by #slug. */
export function FrameControl() {
  const [t, setT] = useState<number | null>(null);
  useEffect(() => {
    const apply = () => {
      const slug = location.hash.slice(1);
      document.querySelectorAll<HTMLElement>("[data-hero]").forEach((s) => {
        s.hidden = !!slug && !slug.split(",").includes(s.dataset.hero!);
      });
      const q = new URLSearchParams(location.search).get("t");
      if (q !== null) setT(Number(q));
    };
    apply();
    addEventListener("hashchange", apply);
    return () => removeEventListener("hashchange", apply);
  }, []);
  useEffect(() => {
    document.querySelectorAll<SVGSVGElement>("svg.dg-svg").forEach((svg) => {
      if (t === null) svg.unpauseAnimations();
      else {
        svg.pauseAnimations();
        svg.setCurrentTime(t * 4);
      }
    });
  }, [t]);
  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center", position: "sticky", top: 0, background: "var(--ink)", padding: "0.5rem 0", zIndex: 2 }}>
      <button onClick={() => setT(null)}>Play</button>
      {[0.1, 0.3, 0.5, 0.7, 0.9].map((v) => (
        <button key={v} onClick={() => setT(v)} aria-pressed={t === v}>
          {v}
        </button>
      ))}
      <span>{t === null ? "playing" : `frozen at ${t}`}</span>
    </div>
  );
}
