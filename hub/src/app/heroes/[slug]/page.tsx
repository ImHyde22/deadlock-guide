import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import {
  heroes,
  getHero,
  getPlaystyles,
  counters,
  heroStats,
  patch,
  ROLES,
  pct,
  type Ability,
  type Hero,
  type PublishedBuild,
} from "@/lib/data";
import { guides } from "@/content/guides";
import { PHASES } from "@/content/types";
import { SubwayLine } from "@/components/SubwayLine";
import { ItemChip } from "@/components/ItemChip";
import { MistakeList } from "@/components/guide/Blocks";
import { Playstyles } from "@/components/hero/Playstyles";
import { BaseStats } from "@/components/hero/BaseStats";
import { Rich } from "@/components/Rich";
import { remDiagrams } from "@/components/diagrams/rem";
import { DiagramView } from "@/components/diagrams/engine";
import { heroDiagrams } from "@/content/diagrams";

export const dynamicParams = false;
export function generateStaticParams() {
  return heroes.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/heroes/[slug]">): Promise<Metadata> {
  const hero = getHero((await params).slug);
  return { title: hero ? `${hero.name}: how to play, builds and abilities` : "Hero" };
}

const DIFFICULTY = ["", "Easy", "Medium", "Hard", "Very hard"];
const KEYS = ["", "1", "2", "3", "4 (ultimate)"];
const DIAGRAMS: Record<string, Record<number, () => React.JSX.Element>> = { rem: remDiagrams };
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const ROLE_PHASE: Record<string, string> = {
  laning: "No written game plan for this hero yet. In lane: secure your orbs, deny theirs, and don't trade health for nothing.",
  mid: "No written game plan for this hero yet. After lane: farm between fights and join your team for objectives.",
  late: "No written game plan for this hero yet. Late: stay with your team, and only fight with your ultimate ready.",
};

/** Real clip if someone recorded one (public/clips/<hero>/<slot>.webm), else official video, else a diagram. */
function AbilityVisual({ hero, ability }: { hero: Hero; ability: Ability }) {
  const clip = ["webm", "mp4"]
    .map((ext) => `clips/${hero.slug}/${ability.slot}.${ext}`)
    .find((f) => existsSync(path.join(process.cwd(), "public", f)));
  const src = clip ? `${BASE}/${clip}` : ability.video;
  if (src) {
    return (
      <figure className="ability-visual" style={{ margin: 0 }}>
        <video src={src} autoPlay muted loop playsInline aria-label={`${ability.name} in game`} />
        <figcaption>{clip ? "In-game clip" : "Official preview"}</figcaption>
      </figure>
    );
  }
  const Diagram = DIAGRAMS[hero.slug]?.[ability.slot];
  const spec = heroDiagrams[hero.slug]?.[ability.slot];
  if (Diagram || spec) {
    return (
      <figure className="ability-visual" style={{ margin: 0 }}>
        {Diagram ? <Diagram /> : <DiagramView d={spec} />}
      </figure>
    );
  }
  return ability.image ? (
    <div className="ability-visual">
      <img src={ability.image} alt="" style={{ width: 96, height: 96, margin: "1rem auto" }} />
    </div>
  ) : null;
}

const buildGroupName = (name: string) =>
  name
    .replace(/#Citadel_HeroBuilds_(\w+)/g, (_, w: string) =>
      w.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/^./, (c) => c.toUpperCase()),
    )
    .trim() || "Items";

function ProvenBuild({ b }: { b: PublishedBuild }) {
  return (
    <details className="build">
      <summary>
        <span className="bname">{b.name || "Untitled build"}</span>
        <span className="bmeta">
          <b>{pct(b.winRate)}</b> won over {b.matches.toLocaleString("en-US")} games by {b.players} high-rank players
        </span>
      </summary>
      {b.groups
        .filter((g) => g.items.length)
        .map((g, i) => (
          <div className="build-group" key={i}>
            <h4>{buildGroupName(g.name)}</h4>
            <div className="item-row">
              {g.items.map((id, j) => (
                <ItemChip key={`${id}-${j}`} id={id} compact />
              ))}
            </div>
          </div>
        ))}
    </details>
  );
}

function SkillPath({ hero, order }: { hero: Hero; order: number[] }) {
  const byId = new Map(hero.abilities.map((a) => [a.id, a]));
  const seen = new Map<number, number>();
  return (
    <ol className="skill-path" aria-label="Ability point order">
      {order.map((id, i) => {
        const a = byId.get(id);
        if (!a) return null;
        const n = (seen.get(id) ?? 0) + 1;
        seen.set(id, n);
        return (
          <li key={i} title={n === 1 ? `Unlock ${a.name}` : `${a.name} upgrade ${n - 1}`}>
            {a.image && <img src={a.image} alt="" />}
            <span>{n === 1 ? "Unlock" : `+${n - 1}`}</span>
            <span className="sr-only">{a.name}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Matchups({ hero }: { hero: Hero }) {
  const list = (counters[hero.id] ?? []).filter((c) => c.matches >= 150);
  if (list.length < 6) return null;
  const sorted = [...list].sort((a, b) => a.winRate - b.winRate);
  const row = (c: (typeof list)[number]) => {
    const e = heroes.find((h) => h.id === c.enemy);
    if (!e) return null;
    return (
      <li key={c.enemy}>
        <Link href={`/heroes/${e.slug}/`}>
          <img src={e.images.small} alt="" />
          <span>{e.name}</span>
        </Link>
        <b>{pct(c.winRate)}</b>
      </li>
    );
  };
  return (
    <div className="matchups">
      <div>
        <h3>Hardest opponents</h3>
        <ul>{sorted.slice(0, 5).map(row)}</ul>
      </div>
      <div>
        <h3>Easiest opponents</h3>
        <ul>{sorted.slice(-5).reverse().map(row)}</ul>
      </div>
    </div>
  );
}

export default async function HeroPage({ params }: PageProps<"/heroes/[slug]">) {
  const hero = getHero((await params).slug);
  if (!hero) notFound();

  const guide = guides[hero.slug];
  const stats = heroStats[hero.id];
  const data = getPlaystyles(hero.id);
  const role = hero.heroType ? ROLES[hero.heroType] : null;
  const style = { "--hero": hero.color } as CSSProperties;
  // Patch titles are MM-DD-YYYY. Warn only when the live patch is newer than the guide.
  const patchTime = (t?: string) => {
    const m = t?.match(/^(\d{2})-(\d{2})-(\d{4})/);
    return m ? Date.UTC(+m[3], +m[1] - 1, +m[2]) : 0;
  };
  const stale = guide && patchTime(patch.title) > patchTime(guide.writtenFor);

  return (
    <div style={style}>
      <section className="hero-head wrap">
        <div className="portrait-arch">
          <img src={hero.images.portrait ?? hero.images.card} alt={hero.name} />
        </div>
        <div>
          {hero.images.name ? (
            <h1>
              <img className="hero-name" src={hero.images.name} alt={hero.name} />
            </h1>
          ) : (
            <h1 style={{ fontSize: "5rem" }}>{hero.name}</h1>
          )}
          <div className="hero-facts">
            {role && (
              <span>
                Role <strong>{role.name}</strong>
              </span>
            )}
            {hero.complexity ? (
              <span>
                Difficulty <strong>{DIFFICULTY[hero.complexity]}</strong>
              </span>
            ) : null}
          </div>
          <p className="job">{guide?.job ?? role?.job}</p>
          {guide && (
            <ul className="tldr">
              {guide.tldr.map((t) => (
                <li key={t}><Rich text={t} /></li>
              ))}
            </ul>
          )}
          {stats && (
            <>
              <div className="stat-strip">
                <div>
                  <b>{pct(stats.winRate)}</b>
                  <span>win rate</span>
                </div>
                <div>
                  <b>{pct(stats.pickRate)}</b>
                  <span>of matches have {hero.name}</span>
                </div>
                <div>
                  <b>{stats.kda.join(" / ")}</b>
                  <span>kills / deaths / assists</span>
                </div>
                <div>
                  <b>{Math.round(stats.netWorth / 1000)}k</b>
                  <span>souls per match</span>
                </div>
              </div>
              <p className="stat-note">
                From {stats.matches.toLocaleString("en-US")} Ascendant and Eternus matches in the last 14 days.
              </p>
            </>
          )}
          {stale && (
            <p className="stale">
              This guide was written for patch {guide.writtenFor}. The game is now on {patch.title}, so some advice may be out of date. Items and builds below are current.
            </p>
          )}
        </div>
      </section>

      <nav className="hero-jump wrap" aria-label="On this page">
        {[
          ["plan", "Game plan"],
          ["stats", "Stats"],
          ["abilities", "Abilities"],
          ["builds", "Builds"],
          data?.skills ? ["ability-order", "Ability order"] : null,
          data?.published.length ? ["proven", "Proven builds"] : null,
          counters[hero.id] ? ["matchups", "Matchups"] : null,
          guide?.farming?.length ? ["farming", "Farming"] : null,
          guide ? ["mistakes", "Mistakes"] : null,
        ]
          .filter((x): x is string[] => !!x)
          .map(([id, name]) => (
            <a key={id} href={`#${id}`}>{name}</a>
          ))}
      </nav>

      <section className="section wrap" id="plan">
        <h2>Your match, stop by stop</h2>
        <p className="section-intro">Where to be and what you&apos;re trying to do at each stage. Pick a stop.</p>
        <SubwayLine
          label={`${hero.name} game plan`}
          color={hero.color}
          stations={PHASES.map((p, i) => {
            const g = guide?.phases[p.key];
            return {
              id: p.key,
              name: p.name,
              dot: String(i + 1),
              sub: p.time,
              panel: (
                <div className="phase-grid">
                  {g ? (
                    <>
                      <div>
                        <h3>Where to be</h3>
                        <p className="big"><Rich text={g.where} /></p>
                      </div>
                      <div>
                        <h3>Your goal</h3>
                        <p className="big"><Rich text={g.goal} /></p>
                      </div>
                      <div className="phase-do">
                        <h3>What to do</h3>
                        <ul>
                          {g.do.map((d) => (
                            <li key={d}><Rich text={d} /></li>
                          ))}
                        </ul>
                      </div>
                      <div className="phase-do">
                        <h3>Power spike</h3>
                        <p className="spike"><Rich text={g.spike} plain /></p>
                      </div>
                    </>
                  ) : (
                    <p className="phase-do">{ROLE_PHASE[p.key]}</p>
                  )}
                </div>
              ),
            };
          })}
        />
      </section>

      {hero.stats && (
        <section className="section wrap" id="stats">
          <h2>Base stats</h2>
          <p className="section-intro">Level 1, before items. Bars compare {hero.name} with every other hero.</p>
          <BaseStats hero={hero} />
        </section>
      )}

      <section className="section wrap" id="abilities">
        <h2>Abilities</h2>
        <p className="section-intro">What each one does, and how to actually use it.</p>
        <div className="abilities">
          {hero.abilities.map((a) => (
            <article className="ability" key={a.id}>
              <AbilityVisual hero={hero} ability={a} />
              <div>
                <div className="ability-title">
                  {a.image && <img src={a.image} alt="" />}
                  <div>
                    <h3>{a.name}</h3>
                    <span className="key">Ability {KEYS[a.slot]}</span>
                  </div>
                </div>
                {guide?.abilities[a.slot] && (
                  <ul className="how">
                    {guide.abilities[a.slot].map((t) => (
                      <li key={t}><Rich text={t} /></li>
                    ))}
                  </ul>
                )}
                <p className="what" dangerouslySetInnerHTML={{ __html: a.desc }} />
                {a.stats.length > 0 && (
                  <div className="ability-stats">
                    {a.stats.map((s) => (
                      <span key={s.label}>
                        {s.label} <b>{s.value}</b>
                      </span>
                    ))}
                  </div>
                )}
                {a.upgrades.some(Boolean) && (
                  <details className="upgrades">
                    <summary>Upgrades</summary>
                    <ol>
                      {a.upgrades.map((u, i) => (
                        <li key={i} dangerouslySetInnerHTML={{ __html: u || "Shorter cooldown" }} />
                      ))}
                    </ol>
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="builds">
        <h2>Builds</h2>
        <p className="section-intro">
          {guide
            ? `Each build makes ${hero.name} play differently. Pick one and stick to it: mixing items from different builds leaves you half of each.`
            : `How high-rank ${hero.name} players actually build, grouped by what they buy. Pick one and stick to it.`}
        </p>
        <Playstyles hero={hero} written={guide?.playstyles} data={data} />
        {data && (
          <p className="stat-note" style={{ marginTop: "1rem" }}>
            From {data.matches.toLocaleString("en-US")} Ascendant and Eternus {hero.name} games in the last 30 days, updated{" "}
            {new Date(data.updated).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}. Players are grouped by
            the items they buy, so each build here is something real players do.
          </p>
        )}
      </section>

      {data?.skills && (
        <section className="section wrap" id="ability-order">
          <h2>Ability order</h2>
          {data.skills.maxFirst?.length ? (
            <>
              <p className="section-intro">
                Which ability high-rank players finish upgrading first, across{" "}
                {data.skills.sample?.toLocaleString("en-US")} games.
              </p>
              <ol className="max-first">
                {data.skills.maxFirst.map((m, i) => {
                  const a = hero.abilities.find((x) => x.id === m.id);
                  if (!a) return null;
                  return (
                    <li key={m.id}>
                      {a.image && <img src={a.image} alt="" />}
                      <span>{a.name}</span>
                      {i === 0 && <small>maxed first in {Math.round(m.share * 100)}% of games</small>}
                    </li>
                  );
                })}
              </ol>
              <h3 className="path-title" style={{ marginTop: "1.5rem" }}>A common point-by-point path</h3>
            </>
          ) : null}
          <p className="section-intro">
            The single most common order, with {pct(data.skills.winRate)} wins over{" "}
            {data.skills.matches.toLocaleString("en-US")} games. You get a point roughly every level.
          </p>
          <SkillPath hero={hero} order={data.skills.order} />
        </section>
      )}

      {data?.published.length ? (
        <section className="section wrap" id="proven">
          <h2>Proven builds to import</h2>
          <p className="section-intro">
            Builds from the in-game browser that high-rank players actually used, ranked by results. In the shop, open
            Builds and search the name to load it.
          </p>
          <div className="builds">
            {data.published.map((b) => (
              <ProvenBuild key={b.id} b={b} />
            ))}
          </div>
        </section>
      ) : null}

      {counters[hero.id] && (
        <section className="section wrap" id="matchups">
          <h2>Matchups</h2>
          <p className="section-intro">{hero.name}&apos;s win rate against each enemy hero in high-rank games.</p>
          <Matchups hero={hero} />
          {guide?.matchups && (guide.matchups.hard.length > 0 || guide.matchups.easy.length > 0) && (
            <div className="matchup-notes">
              {[
                { title: "Watch out for", list: guide.matchups.hard },
                { title: "Good targets", list: guide.matchups.easy },
              ]
                .filter((g) => g.list.length)
                .map((g) => (
                  <div key={g.title}>
                    <h3>{g.title}</h3>
                    {g.list.map((m) => {
                      const e = heroes.find((h) => h.name === m.hero);
                      return (
                        <p key={m.hero} className="matchup-note">
                          {e && <img src={e.images.small} alt="" />}
                          <span>
                            <strong>{m.hero}:</strong> <Rich text={m.why} />
                          </span>
                        </p>
                      );
                    })}
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {guide?.farming?.length ? (
        <section className="section wrap" id="farming">
          <h2>Farming as {hero.name}</h2>
          <ul className="how farming-list">
            {guide.farming.map((f) => (
              <li key={f}><Rich text={f} /></li>
            ))}
          </ul>
          <p className="stat-note">
            How farming works in general: <Link href="/guide/farming/">Farming and box routes</Link>.
          </p>
        </section>
      ) : null}

      {guide && (
        <section className="section wrap" id="mistakes">
          <h2>Common mistakes</h2>
          <MistakeList mistakes={guide.mistakes} />
        </section>
      )}
    </div>
  );
}
