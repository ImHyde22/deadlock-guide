import type { Metadata } from "next";
import { heroes } from "@/lib/data";
import { heroDiagrams } from "@/content/diagrams";
import { DiagramView } from "@/components/diagrams/engine";
import { FrameControl } from "./FrameControl";

export const metadata: Metadata = { title: "Diagram sheet", robots: { index: false } };

/** Every spec diagram on one page, for checking. Not linked from the site. Add #slug to show one hero. */
export default function DiagramSheet() {
  return (
    <div className="wrap" style={{ paddingBlock: "2rem" }}>
      <FrameControl />
      {heroes
        .filter((h) => heroDiagrams[h.slug])
        .map((h) => (
          <section key={h.slug} data-hero={h.slug} style={{ ["--hero" as string]: h.color, marginTop: "2rem" }}>
            <h2 style={{ fontSize: "1.6rem" }}>{h.name}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "0.75rem", marginTop: "0.5rem" }}>
              {h.abilities.map((a) => {
                const d = heroDiagrams[h.slug][a.slot];
                return (
                  <figure key={a.slot} className="ability-visual" style={{ margin: 0 }}>
                    {d ? <DiagramView d={d} /> : <p>missing</p>}
                    <figcaption style={{ fontSize: "0.8rem", color: "var(--paper-dim)" }}>
                      {a.slot}. {a.name}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        ))}
    </div>
  );
}
