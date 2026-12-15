import Link from "next/link";
import { heroes, ROLES, heroStats, pct, type Role } from "@/lib/data";
import { chapters } from "@/content/guide";
import { items } from "@/lib/data";
import { itemSlug } from "@/lib/data";
import { Search, type SearchEntry } from "@/components/Search";

const ROLE_ORDER: Role[] = ["healer", "brawler", "assassin", "mystic", "marksman"];

export default function Home() {
  const entries: SearchEntry[] = [
    ...heroes.map((h) => ({
      label: h.name,
      href: `/heroes/${h.slug}/`,
      kind: h.heroType ? ROLES[h.heroType].name : "Hero",
      image: h.images.small,
      keywords: h.abilities.map((a) => a.name).join(" "),
    })),
    ...chapters.flatMap((c) => [
      { label: c.title, href: `/guide/${c.id}/`, kind: "Guide", keywords: `${c.question} ${c.tldr.join(" ")}` },
      ...c.sections.map((s) => ({ label: `${c.title}: ${s.title}`, href: `/guide/${c.id}/#${s.id}`, kind: "Guide", keywords: c.title })),
    ]),
    ...items.map((i) => ({ label: i.name, href: `/items/#${itemSlug(i.name)}`, kind: "Item", image: i.image })),
  ];

  const suggestions: SearchEntry[] = [
    { label: "How do box routes work?", href: "/guide/farming/", kind: "" },
    { label: "When do I take the Urn?", href: "/guide/urn/", kind: "" },
    { label: "What should I buy?", href: "/items/", kind: "" },
    { label: "Playing Rem", href: "/heroes/rem/", kind: "" },
  ];

  return (
    <>
      <section className="home-hero wrap">
        <h1>What are you stuck on?</h1>
        <p className="lead">
          Short answers for Deadlock: what your hero does, what to buy, and where to be at every stage of the match.
        </p>
        <Search entries={entries} suggestions={suggestions} />
      </section>

      <section className="section wrap" id="start">
        <h2>How Deadlock works</h2>
        <p className="section-intro">
          Every system in a match, one topic per page. New? Read the first three, then come back when something confuses you.
        </p>
        <ol className="chapter-grid">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <Link href={`/guide/${c.id}/`} className="chapter-card">
                <span className="chapter-num">{i + 1}</span>
                <span className="chapter-title">{c.title}</span>
                <span className="chapter-q">{c.question}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" id="heroes">
        <h2>Heroes</h2>
        <p className="section-intro">
          Grouped by job. Each hero has a game plan, builds from high-rank players with the reasons behind them, matchups and common mistakes.
        </p>
        {ROLE_ORDER.map((role) => {
          const list = heroes.filter((h) => h.heroType === role);
          if (!list.length) return null;
          return (
            <div className="role-group" key={role}>
              <div className="role-head">
                <h3>{ROLES[role].name}</h3>
                <p>{ROLES[role].job}</p>
              </div>
              <div className="hero-grid">
                {list.map((h) => {
                  const s = heroStats[h.id];
                  return (
                    <Link
                      key={h.id}
                      href={`/heroes/${h.slug}/`}
                      className="hero-tile"
                      aria-label={`${h.name}${s ? `, ${pct(s.winRate)} win rate` : ""}`}
                    >
                      <img src={h.images.card} alt="" loading="lazy" />
                      <span className="name">{h.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
