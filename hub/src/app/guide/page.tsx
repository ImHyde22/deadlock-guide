import type { Metadata } from "next";
import Link from "next/link";
import { chapters } from "@/content/guide";
import { MatchTimeline } from "@/components/guide/MatchTimeline";

export const metadata: Metadata = { title: "How Deadlock works" };

export default function GuideIndex() {
  return (
    <>
      <section className="wrap guide-hero">
        <h1>How Deadlock works</h1>
        <p className="lead">
          Everything that happens in a match, one topic per page. Each page answers one question up top, so you can stop
          reading as soon as you have your answer.
        </p>
      </section>
      <section className="wrap section">
        <h2>The match in one picture</h2>
        <p className="section-intro">When everything appears. Each topic below has its own page.</p>
        <div style={{ marginTop: "1.25rem" }}>
          <MatchTimeline />
        </div>
      </section>
      <section className="wrap section">
        <h2>Topics</h2>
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
    </>
  );
}
