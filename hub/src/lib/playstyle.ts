import type { Playstyle } from "@/content/types";
import { itemByName, type DataStyle } from "./data";

/** Items a data playstyle is built around: its signature plus everything most of its players buy. */
function styleItems(s: DataStyle) {
  const ids = new Set(s.signature);
  for (const p of s.phases) for (const it of p.items) if (it.pick >= 0.3) ids.add(it.id);
  return ids;
}

/**
 * Match each written playstyle to the live data group that buys its core items.
 * Groups can reorder between data refreshes, so matching is by items, never by position.
 */
export function matchStyles(written: Playstyle[], data: DataStyle[]) {
  const scores = written.flatMap((w, wi) => {
    const core = (w.coreItems ?? []).map((n) => itemByName(n)?.id).filter((x): x is number => Boolean(x));
    return data.map((d, di) => {
      const have = styleItems(d);
      const sig = new Set(d.signature);
      const score = core.reduce((n, id) => n + (sig.has(id) ? 2 : have.has(id) ? 1 : 0), 0);
      return { wi, di, score };
    });
  });
  scores.sort((a, b) => b.score - a.score);
  const out = new Map<number, DataStyle>();
  const used = new Set<number>();
  for (const s of scores) {
    if (s.score < 2 || out.has(s.wi) || used.has(s.di)) continue;
    out.set(s.wi, data[s.di]);
    used.add(s.di);
  }
  return out;
}

/** Abilities in the order they get maxed: most points first, ties broken by who finished first. */
export function maxOrder(order: number[]) {
  const total = new Map<number, number>();
  order.forEach((id) => total.set(id, (total.get(id) || 0) + 1));
  const finishedAt = new Map<number, number>();
  const run = new Map<number, number>();
  order.forEach((id, i) => {
    run.set(id, (run.get(id) || 0) + 1);
    if (run.get(id) === total.get(id)) finishedAt.set(id, i);
  });
  return [...total.keys()].sort((a, b) => total.get(b)! - total.get(a)! || finishedAt.get(a)! - finishedAt.get(b)!);
}
