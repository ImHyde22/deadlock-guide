"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ItemNote, ItemPurpose } from "@/content/types";

export type BrowserItem = {
  id: number;
  slug: string;
  name: string;
  slot: "weapon" | "vitality" | "spirit";
  tier: number;
  cost: number;
  image: string;
  active: boolean;
  desc: string;
  stats: { label: string; value: string }[];
  note?: ItemNote;
  components: { name: string; slug: string }[];
  buildsInto: { name: string; slug: string }[];
  usage?: { buyAt: number; heroes: { name: string; slug: string; image?: string; pickRate: number }[] };
};

const SLOTS = [
  { id: "weapon", name: "Weapon" },
  { id: "vitality", name: "Vitality" },
  { id: "spirit", name: "Spirit" },
] as const;

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export function ItemsBrowser({
  items,
  purposes,
}: {
  items: BrowserItem[];
  purposes: { id: ItemPurpose; name: string; question: string }[];
}) {
  const [purpose, setPurpose] = useState<ItemPurpose | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [tier, setTier] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  // Deep link: /items/#toxic-bullets opens that item
  useEffect(() => {
    const sync = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      if (items.some((i) => i.slug === slug)) {
        setOpen(slug);
        setPurpose(null);
        setSlot(null);
        setTier(null);
        setQ("");
        // The list renders after hydration; retry briefly until the opened item is on the page.
        let tries = 0;
        const go = () => {
          const el = document.getElementById(slug);
          if (el?.classList.contains("open")) el.scrollIntoView({ block: "start" });
          else if (tries++ < 20) setTimeout(go, 100);
        };
        setTimeout(go, 50);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items]);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter(
      (i) =>
        (!purpose || i.note?.purposes.includes(purpose)) &&
        (!slot || i.slot === slot) &&
        (!tier || i.tier === tier) &&
        words.every((w) => `${i.name} ${i.note?.plain ?? ""} ${(i.note?.counters ?? []).join(" ")}`.toLowerCase().includes(w)),
    );
  }, [items, purpose, slot, tier, q]);

  return (
    <div className="ib">
      <div className="ib-purposes" role="group" aria-label="What are you trying to do?">
        {purposes.map((p) => (
          <button
            key={p.id}
            type="button"
            className="ib-purpose"
            aria-pressed={purpose === p.id}
            onClick={() => setPurpose(purpose === p.id ? null : p.id)}
          >
            <strong>{p.name}</strong>
            <span>{p.question}</span>
          </button>
        ))}
      </div>

      <div className="ib-filters">
        <input type="search" placeholder="Search items or a hero they counter" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search items" />
        <div role="group" aria-label="Category" className="ib-seg">
          {SLOTS.map((s) => (
            <button key={s.id} type="button" className={`ib-slot ${s.id}`} aria-pressed={slot === s.id} onClick={() => setSlot(slot === s.id ? null : s.id)}>
              {s.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Tier" className="ib-seg">
          {[1, 2, 3, 4].map((t) => (
            <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(tier === t ? null : t)}>
              {[0, 800, 1600, 3200, 6400][t].toLocaleString("en-US")}
            </button>
          ))}
        </div>
      </div>

      <p className="ib-count" aria-live="polite">
        {shown.length} item{shown.length === 1 ? "" : "s"}
        {purpose ? ` for “${purposes.find((p) => p.id === purpose)?.question.toLowerCase()}”` : ""}
      </p>

      <ul className="ib-list">
        {shown.map((i) => {
          const isOpen = open === i.slug;
          return (
            <li key={i.id} id={i.slug} className={`ib-item ${i.slot} ${isOpen ? "open" : ""}`}>
              <button type="button" className="ib-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i.slug)}>
                <img src={i.image} alt="" width={48} height={48} loading="lazy" />
                <span className="ib-name">
                  {i.name}
                  {i.active && <em> Active</em>}
                </span>
                <span className="ib-cost">{i.cost.toLocaleString("en-US")}</span>
                <span className="ib-plain">{i.note?.plain}</span>
              </button>
              {isOpen && (
                <div className="ib-body">
                  <dl className="ib-advice">
                    {i.note?.buyWhen && (<div><dt>Buy it when</dt><dd>{i.note.buyWhen}</dd></div>)}
                    {i.note?.lookFor && (<div><dt>Look for</dt><dd>{i.note.lookFor}</dd></div>)}
                    {i.note?.counters?.length ? (<div><dt>Counters</dt><dd>{i.note.counters.join("; ")}</dd></div>) : null}
                    {i.note?.weakTo && (<div><dt>Skip it if</dt><dd>{i.note.weakTo}</dd></div>)}
                    {i.note?.tip && (<div><dt>Tip</dt><dd>{i.note.tip}</dd></div>)}
                  </dl>
                  <div className="ib-side">
                    {i.desc && <p className="ib-desc" dangerouslySetInnerHTML={{ __html: i.desc }} />}
                    {i.stats.length > 0 && (
                      <ul className="ib-stats">
                        {i.stats.map((s) => (
                          <li key={s.label}>{s.label} <b>{s.value}</b></li>
                        ))}
                      </ul>
                    )}
                    {(i.components.length > 0 || i.buildsInto.length > 0) && (
                      <p className="ib-chain">
                        {i.components.length > 0 && <>Built from {i.components.map((c, k) => <span key={c.slug}>{k ? ", " : ""}<a href={`#${c.slug}`}>{c.name}</a></span>)}. </>}
                        {i.buildsInto.length > 0 && <>Upgrades into {i.buildsInto.map((c, k) => <span key={c.slug}>{k ? ", " : ""}<a href={`#${c.slug}`}>{c.name}</a></span>)}.</>}
                      </p>
                    )}
                    {i.usage && i.usage.heroes.length > 0 && (
                      <div className="ib-usage">
                        <p>High-rank players usually buy it around <b>{mmss(i.usage.buyAt)}</b>. Bought most by:</p>
                        <ul>
                          {i.usage.heroes.slice(0, 6).map((h) => (
                            <li key={h.slug}>
                              <Link href={`/heroes/${h.slug}/`} title={`${h.name}: in ${Math.round(h.pickRate * 100)}% of games`}>
                                {h.image && <img src={h.image} alt="" />}
                                <span>{h.name}</span>
                                <small>{Math.round(h.pickRate * 100)}%</small>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
