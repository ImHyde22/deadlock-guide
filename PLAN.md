# Deadlock Hub: Project Plan

Working name: **"The Hub"** (we can rename it later).
This is an unofficial fan project. It is not affiliated with Valve, and the site footer will say so.

---

## 1. Philosophy (what every page must do)

1. **Answer the question you have right now.** You arrive confused ("what do I do at 12 minutes as Rem?"). The answer should be on screen within one click and 5 seconds, not buried in an article.
2. **Layered depth.** Every topic has three layers:
   - **TL;DR card:** 1 line plus at most 3 bullets. Most people stop here.
   - **Breakdown:** short sections with a visual (clip, diagram or annotated map).
   - **Deep dive:** collapsed by default, for people who want the details.
3. **Show, don't tell.** Every ability, mechanic and route gets a visual: an in-game clip, an animated diagram or a map overlay.
4. **Always current.** Hero stats, items and builds come from live data feeds and refresh automatically. Hand-written advice carries the patch it was written for, and the site flags it when that patch is out of date.
5. **Game-phase thinking.** Everything is organized around *where am I, what is my goal, what do I buy* in each phase: Laning → Mid game → Late game.
6. **Feels like Deadlock.** The visual style takes its cues from the game's art-deco, occult 1920s New York look, but stays clean and fast. It doesn't copy the game's UI or logo.

---

## 2. Data sources (researched)

| Need | Source | How |
|---|---|---|
| Heroes, abilities, stats, items, images | **Deadlock API: Assets** (`assets.deadlock-api.com`), parsed from the game files | Pulled on a schedule into local JSON |
| **Ability video clips** (e.g. Rem's abilities) | The assets API carries the official per-ability preview videos | Embedded on hero pages, autoplaying on hover |
| **Player-published builds** (the in-game build browser) | **Deadlock API** (`api.deadlock-api.com`, "Builds" section), free, with generous rate limits | Fetched on a schedule, ranked by votes and freshness |
| **Builds from known strong players** | Same builds feed, filtered to a curated list of high-rank or pro player accounts | We keep a `pros.json` list we can edit |
| Item win rates and pick rates by rank (the "meta") | Deadlock API analytics endpoints (high-rank match data) | Powers "Meta build" and "core items" per hero |
| Other sites (Tracklock, Deadlock Labs, Mobalytics) | **Linked, not scraped.** Scraping breaks their terms and breaks whenever their pages change. | An "Also see" link on each hero page |

**Checked against the live API (Dec 2026):**
- Everything is now on one host, `api.deadlock-api.com`: `/v1/assets/heroes`, `/v1/assets/items` (abilities included), `/v1/builds?hero_id=…`, `/v1/analytics/item-stats`, `/v1/analytics/hero-stats`, `/v1/analytics/hero-counter-stats`, `/v1/leaderboard/{region}/{hero_id}`, `/v1/patches`.
- **"Pro builds"** = the leaderboard's top players for a hero → their published builds (`/v1/builds/by-author/{id}`), plus our hand-picked `pros.json`.
- **Official ability clips are mostly gone from the data** (only one ability still has a video). Rem has none. So visuals come from:
  1. **Animated diagrams** we make per ability (range, shape, effect, timing). These always exist.
  2. **Real clips** recorded by you and your friends (ShadowPlay/OBS → short `.webm` dropped into the repo). The page uses a clip whenever one exists, otherwise the diagram.
  3. **Timestamped YouTube embeds** from creators' guides, where useful.

---

## 3. Site map

```
Home
 ├─ "I'm confused about…" quick-search (heroes, mechanics, items)
 ├─ Start Here: the absolute fundamentals (a 10-card path)
 │
 ├─ Heroes
 │   └─ [Hero]  e.g. Rem
 │       ├─ Identity card: role, difficulty, "your job in one sentence"
 │       ├─ Abilities: clip + what it does + how to actually use it + upgrade order
 │       ├─ Game plan by phase: Laning / Mid / Late
 │       │     (where to be · what your goal is · power spikes · what to buy)
 │       ├─ Builds: Meta (from data) · Pro (curated players) · Community (top voted)
 │       │     with one-click copy of the in-game build name/ID
 │       ├─ Matchups: strong against / weak against / good teammates
 │       └─ Common mistakes (7–10, each with why and what to do instead)
 │
 ├─ Roles
 │   └─ Each role: what it means in Deadlock + which heroes fit it + what to watch for
 │
 ├─ The Map
 │   ├─ Interactive map: lanes, guardians/walkers, jungle camps, crates and urns,
 │   │   shops, ziplines, Mid Boss, Sinner's Sacrifice
 │   └─ Toggle layers: "farming route", "rotation paths", "objectives"
 │
 ├─ Guides (short, visual, one concept each)
 │   ├─ Souls: where they come from (last hits, denies, orbs, camps, crates, kills, objectives)
 │   ├─ Securing souls: last-hitting and denying, shown visually
 │   ├─ Farming and box/crate runs: route animations on the map
 │   ├─ Phases of the game: what changes and when
 │   ├─ Objectives: Guardians → Walkers → Base Guardians → Shrines → Patron
 │   ├─ Urn, Mid Boss and Rejuvenator
 │   ├─ Items 101: Weapon / Vitality / Spirit, tiers, flex slots, selling
 │   ├─ Movement tech: slide, dash-jump, wall jump, ziplines, parry
 │   └─ Teamfights and positioning by role
 │
 ├─ Items: searchable list, plus "which heroes buy this and why"
 └─ Patch tracker: what changed, and which pages it affects
```

Every hero page follows **the same template**, so once you've learned one, you can read all of them.

---

## 4. Tech stack (recommended)

- **Next.js (React) + TypeScript + Tailwind CSS.** Pages are generated ahead of time, so they load instantly, and rebuilt when data changes.
- **Content as MDX files** (Markdown with components) per hero and guide, so writing and editing advice is easy, with reusable blocks: `<TLDR>`, `<Phase>`, `<AbilityClip>`, `<MapOverlay>`, `<BuildCard>`.
- **Data pipeline:** a script that pulls the APIs, normalizes the data, and writes `data/*.json`. It runs on a schedule, every 6–12 hours.
- **Hosting: GitHub Pages (decided).** The code lives in a GitHub repo. A **GitHub Action** runs every 6–12 hours: it pulls fresh data, rebuilds the site and publishes it. Free, and friends just get a link (`<you>.github.io/<repo>`). A custom domain can be added later.
- **"App":** an installable PWA, so it works like an app on phone and desktop with no app store. It also works on a second monitor next to the game.
- **Search:** client-side fuzzy search (Fuse.js or Pagefind) across heroes, items and guides.
- **Visuals:**
  - Official ability clips from the assets API
  - Animated SVG diagrams for mechanics (laning positions, soul orbs, rotations)
  - The interactive map as a layered SVG/canvas
  - Optional later: your own recorded clips (e.g. OBS → short webm) for routes and tech

---

## 5. Design direction

- **Palette:** deep ink/charcoal background, aged-paper cream text, with a muted **teal-green** (the Amber team) and **warm amber** accents. Each role and item category gets its own colour (Weapon = orange, Vitality = green, Spirit = purple, matching the game's item colours).
- **Type:** an art-deco display face for headings and a highly readable sans for body text.
- **Motifs:** thin geometric deco borders, subtle film grain, and occult sigil-style dividers. These stay decorative and never get in the way of reading.
- **Density:** big cards, short text, lots of whitespace. Nothing longer than about 5 lines without a visual or a break.

The first milestone includes a clickable design prototype (home + one hero page) so you can approve the look before everything is built.

---

## 6. Build phases

| Phase | Deliverable | Done when |
|---|---|---|
| **0. Design** | Visual prototype: Home + Rem page | You approve the look |
| **1. Foundation** | Next.js app, design system, data pipeline pulling heroes, abilities, items and clips | Every hero has an auto-generated page with stats and ability clips |
| **2. Hero template** | Full hero page template; Rem written first as the gold standard | The Rem page answers "what do I do in each phase" |
| **3. Fundamentals** | Start Here path, Souls, Phases, Roles, Items 101 | A new player can follow the path end-to-end |
| **4. Live builds** | Meta / Pro / Community build tabs, scheduled refresh, pros list | Builds refresh automatically without us touching them |
| **5. Map** | Interactive map with layers and farming/box-run route animations | You can click a route and watch it play |
| **6. All heroes** | Game plans, matchups and mistakes for the whole roster (written in parallel, then reviewed) | Every hero reaches the Rem standard |
| **7. Polish** | Search, PWA install, patch tracker, out-of-date warnings, mobile layout | Usable on phone and second monitor |

---

## 7. Honest risks

- **The game changes a lot** (Deadlock is still in active development). Stats and builds update automatically, but written advice can go stale. Each page shows its patch, and gets flagged when it is out of date.
- **Accuracy of written advice:** I'll draft it from current data and well-known strategy, but you should sanity-check things as you play. Each page will get an "is this wrong?" note feature.
- **Third-party API:** deadlock-api is a free community project. We cache everything locally, so if it goes down, the site still works with the last good data.
- **Assets:** hero art and clips belong to Valve. That's normal for fan sites, but we credit Valve and don't sell anything.

---

## 8. Decisions

- **Public, shareable with friends**, hosted free on GitHub Pages with scheduled auto-updates. *(decided)*
- **Rem is the baseline hero.** Every other hero page copies his template. *(decided)*
- Phase 0 is done, and Phase 1 mostly done: the app lives in `hub/` and runs with `npm run dev`. The deploy workflow is in `.github/workflows/deploy.yml`.

## 9. Findings during the build

- **Build vote counts in the API stopped updating around May 2026**, so "most popular" builds are stale.
- **How "proven builds" work now:** `npm run builds` takes 1,500 recent Ascendant+ matches per hero and groups players by the items they bought (cosine k-means over tier 2+ items). Each group becomes a *playstyle* with its win rate, spend split and item path by phase. The hand-written playstyles in each hero guide are matched to these groups by their `coreItems`, so the advice always sits next to live numbers.
- **Published builds** are only shown if high-rank players actually used them (hero-build-stats), ranked by a lower-bound win rate.
- **Ability order** comes from ability-order-stats; **matchups** from hero-counter-stats.
- The builds refresh is slow on the free API budget (about 75 s per hero). CI refreshes the stalest heroes for 30 minutes per run and caches the results between runs.
- Violet and Baba are still flagged `in_development` in the game files but are live, so that flag isn't used as a filter.

## 10. What the site has now (Dec 15 2026)

- **How Deadlock works** (`/guide/`): 14 topic pages (match, map, souls, laning, farming and box routes, Urn, Sinner's, Rift, Mid-Boss, objectives, items, fighting, roles, mistakes). Each has a short answer up top, who/when/why cards, live maps built from the game's own map data, and its own mistakes.
- **Items** (`/items/`): all 156 items, filtered by what you're trying to do. Each has when to buy it, what to look for, what it counters, when to skip it, its upgrade chain from game data, and which heroes buy it at high rank.
- **Hero pages:** a game plan by phase, ability tips next to diagrams, playstyle tabs (why it works, how to play it, item path with a reason per item, live win rate), ability order, proven builds to import, matchups, and 7–10 mistakes.
- **All 44 heroes have written guides** (`hub/src/content/heroes/<slug>.ts`, Rem in `content/rem.ts`). Run `node scripts/gen-hero-index.mjs` after adding one. Each playstyle is matched to a live data group by its `coreItems`; matchups must agree with high-rank head-to-head data.
