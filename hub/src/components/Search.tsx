"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type SearchEntry = { label: string; href: string; kind: string; image?: string; keywords?: string };

export function Search({ entries, suggestions }: { entries: SearchEntry[]; suggestions: SearchEntry[] }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return entries
      .filter((e) => {
        const hay = `${e.label} ${e.kind} ${e.keywords ?? ""}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 8);
  }, [q, entries]);

  return (
    <div className="search">
      <label htmlFor="q" className="sr-only">Search heroes and topics</label>
      <input
        id="q"
        type="search"
        autoComplete="off"
        placeholder="A hero, or what you're stuck on: souls, laning, items…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {q && (
        <ul className="search-results" aria-live="polite">
          {results.length === 0 && <li style={{ padding: "0.6rem 1rem" }}>Nothing matches “{q}”. Try a hero name or a word like souls.</li>}
          {results.map((r) => (
            <li key={r.href}>
              <Link href={r.href}>
                {r.image && <img src={r.image} alt="" />}
                <span>{r.label}</span>
                <span className="kind">{r.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className="chips">
        {suggestions.map((s) => (
          <Link key={s.href} className="chip" href={s.href}>
            {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
