import Link from "next/link";
import type { ReactNode } from "react";
import { itemSlug } from "@/lib/data";

/*
  Inline markup for hand-written text. Three things, nothing else:
    **bold**                         the one phrase that matters in a line
    [text](target)                   a link. Targets: chapter, chapter#anchor, item:Item Name, hero:slug
    game terms                       coloured automatically, the same colour everywhere (see TERMS)
*/

type Term = { cls: string; words: string[] };

/** One colour per kind of thing. Longest phrases first inside each list. */
const TERMS: Term[] = [
  { cls: "t-obj", words: ["Base Guardians?", "Guardians?", "Walkers?", "Shrines?", "Patron", "Mid-Boss", "Rejuvenator", "Soul Urn", "Urns?", "Unstable Rift", "Rift"] },
  { cls: "t-farm", words: ["Sinner's Sacrifice", "Golden Statues?", "statues?", "camps?", "crates?", "boxes", "box route", "box"] },
  { cls: "t-move", words: ["ziplines?", "jump pads?", "ropes?", "teleporters?", "Steam Vents?", "vents?"] },
  { cls: "t-vit", words: ["bullet resist(?:ance)?", "spirit resist(?:ance)?", "max health", "health", "healing", "heals?", "regen(?:eration)?", "lifesteal", "vitality"] },
  { cls: "t-spirit", words: ["spirit damage", "spirit power", "spirit items?", "spirit"] },
  { cls: "t-weapon", words: ["weapon damage", "bullet damage", "weapon items?", "weapon", "bullets?", "headshots?", "gun", "fire rate", "ammo"] },
  { cls: "t-soul", words: ["soul orbs?", "souls?"] },
  { cls: "t-lane-york", words: ["York"] },
  { cls: "t-lane-broadway", words: ["Broadway"] },
  { cls: "t-lane-greenwich", words: ["Greenwich"] },
];

const TIME = String.raw`\d{1,2}:\d{2}`;
const ALL = new RegExp(
  `\\b(?:${TERMS.map((t, i) => `(?<g${i}>${t.words.join("|")})`).join("|")}|(?<time>${TIME}))\\b`,
  "gi",
);
const CASED = new Set(["t-obj", "t-lane-york", "t-lane-broadway", "t-lane-greenwich"]);

function colour(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(ALL)) {
    const g = m.groups!;
    let cls = g.time ? "t-time" : "";
    TERMS.forEach((t, i) => {
      if (!cls && g[`g${i}`]) cls = t.cls;
    });
    // Names of places and objectives only count when capitalised ("the Rift", not "a rift in the team").
    if (CASED.has(cls) && m[0][0] !== m[0][0].toUpperCase()) continue;
    if (m.index! > last) out.push(text.slice(last, m.index));
    out.push(
      <span key={`${key}-${m.index}`} className={`t ${cls}`}>
        {m[0]}
      </span>,
    );
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Turns a link target into a site path. Exported so a check script can validate every link. */
export function linkHref(target: string): string {
  if (target.startsWith("item:")) return `/items/#${itemSlug(target.slice(5))}`;
  if (target.startsWith("hero:")) {
    const [slug, anchor] = target.slice(5).split("#");
    return `/heroes/${slug}/${anchor ? `#${anchor}` : ""}`;
  }
  if (target.startsWith("/")) return target;
  const [chapter, anchor] = target.split("#");
  return `/guide/${chapter}/${anchor ? `#${anchor}` : ""}`;
}

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

export function Rich({ text, plain }: { text: string; plain?: boolean }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          const inner = p.slice(2, -2);
          return <strong key={i}>{plain ? inner : colour(inner, `b${i}`)}</strong>;
        }
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <Link key={i} href={linkHref(link[2])} className="in-link">
              {link[1]}
            </Link>
          );
        }
        return plain ? p : colour(p, `p${i}`);
      })}
    </>
  );
}
