import type { GuideBlock, Mistake, WhoWhenWhy } from "@/content/types";
import { Visual } from "./Visual";
import { Rich } from "@/components/Rich";
import { PICS } from "@/content/pics";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export { Rich };

export function WhoWhenWhyCard({ card, title }: { card: WhoWhenWhy; title?: string }) {
  return (
    <div className="www">
      {title && <h4 className="www-title">{title}</h4>}
      <dl>
        <div>
          <dt>Who</dt>
          <dd><Rich text={card.who} /></dd>
        </div>
        <div>
          <dt>When</dt>
          <dd><Rich text={card.when} /></dd>
        </div>
        <div>
          <dt>Why</dt>
          <dd><Rich text={card.why} /></dd>
        </div>
        {card.skip && (
          <div className="www-skip">
            <dt>Skip it if</dt>
            <dd><Rich text={card.skip} /></dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export function MistakeList({ mistakes }: { mistakes: Mistake[] }) {
  return (
    <ul className="mistake-list">
      {mistakes.map((m) => (
        <li key={m.mistake}>
          <p className="m-what"><Rich text={m.mistake} /></p>
          <p className="m-why"><Rich text={m.why} /></p>
          <p className="m-instead">
            <span>Instead: </span>
            <Rich text={m.instead} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Block({ block }: { block: GuideBlock }) {
  const inner = BlockInner({ block });
  return (
    <div className={`blk blk-${block.kind}${block.kind === "pic" ? ` pic-${PICS[block.pic].shape}` : ""}`} id={block.id}>
      {inner}
    </div>
  );
}

function BlockInner({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case "pic": {
      const p = PICS[block.pic];
      return (
        <figure className="g-pic">
          <img src={`${BASE}/pics/${block.pic}.webp`} alt={p.alt} loading="lazy" />
          <figcaption><Rich text={block.caption} /></figcaption>
        </figure>
      );
    }
    case "text":
      return <p className="g-text"><Rich text={block.body} /></p>;
    case "tip":
      return <p className="g-tip"><Rich text={block.body} /></p>;
    case "points":
      return (
        <div className="g-points">
          {block.title && <h4>{block.title}</h4>}
          <ul>
            {block.points.map((p) => (
              <li key={p}><Rich text={p} /></li>
            ))}
          </ul>
        </div>
      );
    case "facts":
      return (
        <div className="g-facts">
          {block.title && <h4>{block.title}</h4>}
          <dl>
            {block.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd className={f.value.length > 28 ? "long" : undefined}><Rich text={f.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "wwW":
      return <WhoWhenWhyCard card={block.card} title={block.title} />;
    case "steps":
      return (
        <div className="g-steps">
          {block.title && <h4>{block.title}</h4>}
          <ol>
            {block.steps.map((s) => (
              <li key={s.name}>
                <strong><Rich text={s.name} plain /></strong>
                <span><Rich text={s.detail} /></span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "compare":
      return (
        <div className="g-compare">
          {block.title && <h4>{block.title}</h4>}
          <div className="g-compare-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Item</span></th>
                  {block.columns.map((c) => (
                    <th scope="col" key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row"><Rich text={r.label} /></th>
                    {r.cells.map((c, i) => (
                      <td key={i}><Rich text={c} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "visual":
      return <Visual name={block.visual} caption={block.caption} />;
  }
}
