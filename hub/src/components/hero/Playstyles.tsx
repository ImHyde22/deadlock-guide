import Link from "next/link";
import { Rich } from "@/components/Rich";
import type { Hero, DataStyle, HeroPlaystyles } from "@/lib/data";
import { getItem, itemByName, itemSlug, pct, mmss } from "@/lib/data";
import type { Playstyle, PhaseKey } from "@/content/types";
import { PHASES } from "@/content/types";
import { matchStyles } from "@/lib/playstyle";
import { Tabs } from "@/components/Tabs";

function SpendBar({ share }: { share: DataStyle["share"] }) {
  const parts = [
    { k: "weapon", label: "Weapon", v: share.weapon },
    { k: "vitality", label: "Vitality", v: share.vitality },
    { k: "spirit", label: "Spirit", v: share.spirit },
  ];
  return (
    <div className="spend">
      <div className="spend-bar" role="img" aria-label={`Souls spent: ${parts.map((p) => `${p.label} ${Math.round(p.v * 100)}%`).join(", ")}`}>
        {parts.map((p) => (
          <span key={p.k} className={`spend-${p.k}`} style={{ flexGrow: Math.max(p.v, 0.001) }} />
        ))}
      </div>
      <div className="spend-legend">
        {parts.map((p) => (
          <span key={p.k} className={`spend-key spend-${p.k}`}>
            {p.label} {Math.round(p.v * 100)}%
          </span>
        ))}
      </div>
    </div>
  );
}

function ItemNoteCard({ name, why, data }: { name: string; why: string; data?: { pick: number; buyAt: number } }) {
  const item = itemByName(name);
  if (!item) return null;
  return (
    <li className={`path-item ${item.slot}`}>
      <Link href={`/items/#${itemSlug(item.name)}`} className="path-icon" title={`${item.name}: open in Items`}>
        <img src={item.image} alt="" width={44} height={44} />
      </Link>
      <div>
        <p className="path-name">
          {item.name} <span className="path-cost">{item.cost.toLocaleString("en-US")}</span>
        </p>
        <p className="path-why"><Rich text={why} /></p>
        {data && (
          <p className="path-data">
            {Math.round(data.pick * 100)}% of these players buy it, around {mmss(data.buyAt)}
          </p>
        )}
      </div>
    </li>
  );
}

const DATA_PHASE: Record<PhaseKey, DataStyle["phases"][number]["key"][]> = {
  laning: ["laning"],
  mid: ["mid"],
  late: ["late", "veryLate"],
};

function findData(style: DataStyle | undefined, phase: PhaseKey, id: number) {
  if (!style) return undefined;
  for (const k of DATA_PHASE[phase]) {
    const hit = style.phases.find((p) => p.key === k)?.items.find((i) => i.id === id);
    if (hit) return hit;
  }
  for (const p of style.phases) {
    const hit = p.items.find((i) => i.id === id);
    if (hit) return hit;
  }
  return undefined;
}

function StylePanel({
  hero,
  style,
  data,
  baseline,
  consensus,
}: {
  hero: Hero;
  style: Playstyle;
  data?: DataStyle;
  baseline: number | null;
  consensus?: string[];
}) {
  const abilityByName = new Map(hero.abilities.map((a) => [a.name.toLowerCase(), a]));
  // The hero page shows the consensus order once; only repeat it here when this build differs.
  const differs =
    style.skillOrder && (!consensus || style.skillOrder[0]?.toLowerCase() !== consensus[0]?.toLowerCase());
  return (
    <div className="style-panel">
      <p className="style-idea"><Rich text={style.idea} plain /></p>
      {data ? (
        <div className="style-proof">
          <div className="proof-num">
            <b>{pct(data.winRate)}</b>
            <span>
              win rate over {data.n.toLocaleString("en-US")} Ascendant+ games
              {baseline !== null && <> ({hero.name} overall: {pct(baseline)})</>}
            </span>
          </div>
          <SpendBar share={data.share} />
        </div>
      ) : (
        <p className="stat-note">Not enough recent high-rank games on this playstyle to show live numbers.</p>
      )}

      <div className="style-cols">
        <div>
          <h3>Why it works</h3>
          <ul>
            {style.why.map((w) => (
              <li key={w}><Rich text={w} /></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>How to play it</h3>
          <ul>
            {style.howToPlay.map((w) => (
              <li key={w}><Rich text={w} /></li>
            ))}
          </ul>
        </div>
      </div>

      {differs && style.skillOrder && (
        <div className="skill-order">
          <h3>This build maxes a different ability first</h3>
          <ol>
            {style.skillOrder.map((n) => {
              const a = abilityByName.get(n.toLowerCase());
              return (
                <li key={n}>
                  {a?.image && <img src={a.image} alt="" />}
                  <span>{n}</span>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <h3 className="path-title">Item path</h3>
      <div className="path">
        {PHASES.map((p) => (
          <div key={p.key} className="path-phase">
            <h4>
              {p.name} <span>{p.time}</span>
            </h4>
            <ul>
              {style.items[p.key].map((it) => {
                const item = itemByName(it.item);
                const d = item ? findData(data, p.key, item.id) : undefined;
                return <ItemNoteCard key={it.item} name={it.item} why={it.why} data={d} />;
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="style-cols">
        {style.situational?.length ? (
          <div>
            <h3>Swap in when needed</h3>
            <ul className="path-situational">
              {style.situational.map((it) => (
                <ItemNoteCard key={it.item} name={it.item} why={it.why} />
              ))}
            </ul>
          </div>
        ) : null}
        <div>
          <h3>Weak against</h3>
          <ul>
            {style.weakAgainst.map((w) => (
              <li key={w}><Rich text={w} /></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Fallback when a hero has no written guide: show the data groups with auto labels. */
function DataOnlyPanel({ style }: { style: DataStyle }) {
  return (
    <div className="style-panel">
      <div className="style-proof">
        <div className="proof-num">
          <b>{pct(style.winRate)}</b>
          <span>win rate over {style.n.toLocaleString("en-US")} Ascendant+ games</span>
        </div>
        <SpendBar share={style.share} />
      </div>
      <h3 className="path-title">Item path</h3>
      <div className="path">
        {style.phases
          .filter((p) => p.items.length)
          .map((p) => (
            <div key={p.key} className="path-phase">
              <h4>{{ laning: "Laning", mid: "Mid game", late: "Late game", veryLate: "Very late" }[p.key]}</h4>
              <ul>
                {p.items.map((it) => {
                  const item = getItem(it.id);
                  return item ? (
                    <li key={it.id} className={`path-item ${item.slot}`}>
                      <Link href={`/items/#${itemSlug(item.name)}`} className="path-icon">
                        <img src={item.image} alt="" width={44} height={44} />
                      </Link>
                      <div>
                        <p className="path-name">{item.name}</p>
                        <p className="path-data">
                          {Math.round(it.pick * 100)}% buy it, around {mmss(it.buyAt)}
                        </p>
                      </div>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          ))}
      </div>
    </div>
  );
}

const autoName = (s: DataStyle) =>
  s.share.weapon >= 0.45 ? "Gun build" : s.share.spirit >= 0.45 ? "Spirit build" : s.share.vitality >= 0.4 ? "Tank build" : "Hybrid build";

export function Playstyles({ hero, written, data }: { hero: Hero; written?: Playstyle[]; data: HeroPlaystyles | null }) {
  const styles = data?.styles ?? [];
  if (written?.length) {
    const matched = matchStyles(written, styles);
    const consensus = data?.skills?.priority
      ?.map((id) => hero.abilities.find((a) => a.id === id)?.name)
      .filter((n): n is string => Boolean(n));
    return (
      <Tabs
        label={`${hero.name} playstyles`}
        tabs={written.map((w, i) => ({
          id: w.id,
          name: w.name,
          panel: <StylePanel hero={hero} style={w} data={matched.get(i)} baseline={data?.winRate ?? null} consensus={consensus} />,
        }))}
      />
    );
  }
  if (!styles.length) return <p className="no-guide">Not enough recent high-rank games to show builds for {hero.name}.</p>;
  const seen = new Map<string, number>();
  return (
    <Tabs
      label={`${hero.name} playstyles`}
      tabs={styles.map((s, i) => {
        const base = autoName(s);
        const n = (seen.get(base) ?? 0) + 1;
        seen.set(base, n);
        return { id: `s${i}`, name: n > 1 ? `${base} ${n}` : base, panel: <DataOnlyPanel style={s} /> };
      })}
    />
  );
}
