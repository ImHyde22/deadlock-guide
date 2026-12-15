import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, GUIDE_PATCH } from "@/content/guide";
import { Block, MistakeList, Rich } from "@/components/guide/Blocks";
import { getHero } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return chapters.map((c) => ({ chapter: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[chapter]">): Promise<Metadata> {
  const id = (await params).chapter;
  const c = chapters.find((x) => x.id === id);
  return { title: c ? c.title : "Guide", description: c?.question };
}

export default async function ChapterPage({ params }: PageProps<"/guide/[chapter]">) {
  const id = (await params).chapter;
  const index = chapters.findIndex((c) => c.id === id);
  if (index < 0) notFound();
  const c = chapters[index];
  const prev = chapters[index - 1];
  const next = chapters[index + 1];

  return (
    <div className="wrap guide-layout">
      <nav className="guide-nav" aria-label="Guide chapters">
        <Link href="/guide/" className="guide-nav-home">How Deadlock works</Link>
        <ol>
          {chapters.map((ch) => (
            <li key={ch.id}>
              <Link href={`/guide/${ch.id}/`} aria-current={ch.id === c.id ? "page" : undefined}>
                {ch.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <article className="guide-article">
        <header className="chapter-head">
          <p className="chapter-question">{c.question}</p>
          <h1>{c.title}</h1>
          {c.tldr.length > 0 && (
            <div className="chapter-tldr">
              <h2>Short answer</h2>
              <ul>
                {c.tldr.map((t) => (
                  <li key={t}><Rich text={t} /></li>
                ))}
              </ul>
            </div>
          )}
          {c.sections.length > 2 && (
            <nav className="on-page" aria-label="On this page">
              {c.sections.map((s) => (
                <a key={s.id} href={`#${s.id}`}>{s.title}</a>
              ))}
              {c.mistakes?.length ? <a href="#mistakes">Mistakes</a> : null}
            </nav>
          )}
        </header>

        {c.sections.map((s) => (
          <section key={s.id} id={s.id} className="chapter-section">
            <h2>{s.title}</h2>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </section>
        ))}

        {c.heroes?.length ? (
          <section className="chapter-section">
            <h2>Heroes who are good at this</h2>
            <ul className="chapter-heroes">
              {c.heroes.map((h) => {
                const hero = getHero(h.slug);
                if (!hero) return null;
                return (
                  <li key={h.slug}>
                    <Link href={`/heroes/${hero.slug}/`}>
                      <img src={hero.images.small} alt="" />
                      <strong>{hero.name}</strong>
                    </Link>
                    <span><Rich text={h.note} /></span>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {c.mistakes?.length ? (
          <section id="mistakes" className="chapter-section">
            <h2>{c.id === "mistakes" ? "The list" : "Mistakes to avoid"}</h2>
            <MistakeList mistakes={c.mistakes} />
          </section>
        ) : null}

        <footer className="chapter-foot">
          <p className="stat-note">Written for the {GUIDE_PATCH} patch.</p>
          <div className="prev-next">
            {prev ? <Link href={`/guide/${prev.id}/`} className="pn prev"><span>Previous</span>{prev.title}</Link> : <span />}
            {next ? <Link href={`/guide/${next.id}/`} className="pn next"><span>Next</span>{next.title}</Link> : <span />}
          </div>
        </footer>
      </article>
    </div>
  );
}
