import type { Metadata } from "next";
import Link from "next/link";
import { items, heroes, itemUsage, itemSlug } from "@/lib/data";
import { itemNotes, PURPOSES } from "@/content/items";
import { ItemsBrowser, type BrowserItem } from "@/components/ItemsBrowser";

export const metadata: Metadata = { title: "Items: what each one is for" };

export default function ItemsPage() {
  const byId = new Map(items.map((i) => [i.id, i]));
  const heroById = new Map(heroes.map((h) => [h.id, h]));
  const ref = (id: number) => {
    const i = byId.get(id);
    return i ? [{ name: i.name, slug: itemSlug(i.name) }] : [];
  };
  const list: BrowserItem[] = items
    .slice()
    .sort((a, b) => a.tier - b.tier || a.slot.localeCompare(b.slot) || a.name.localeCompare(b.name))
    .map((i) => {
      const u = itemUsage[i.id];
      return {
        id: i.id,
        slug: itemSlug(i.name),
        name: i.name,
        slot: i.slot,
        tier: i.tier,
        cost: i.cost,
        image: i.image,
        active: i.active,
        desc: i.desc,
        stats: i.stats,
        note: itemNotes[i.name],
        components: i.components.flatMap(ref),
        buildsInto: i.buildsInto.flatMap(ref),
        usage: u && {
          buyAt: u.buyAt,
          heroes: u.heroes
            .map((h) => heroById.get(h.id) && { name: heroById.get(h.id)!.name, slug: heroById.get(h.id)!.slug, image: heroById.get(h.id)!.images.small, pickRate: h.pickRate })
            .filter((h): h is NonNullable<typeof h> => Boolean(h)),
        },
      };
    });

  return (
    <>
      <section className="wrap guide-hero">
        <h1>Items</h1>
        <p className="lead">
          Start with what you&apos;re trying to do, not with a list of everything. Pick a goal to see the items for it, then open
          one to see when to buy it and what it counters.
        </p>
        <p className="stat-note" style={{ marginTop: "0.75rem" }}>
          New to the shop? Read <Link href="/guide/items/">Items and building</Link> first: it explains how to pick one plan for your hero.
        </p>
      </section>
      <section className="wrap section" style={{ paddingTop: "2rem" }}>
        <ItemsBrowser items={list} purposes={PURPOSES} />
      </section>
    </>
  );
}
