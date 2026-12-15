import { rem } from "./rem";
import { heroGuides } from "./heroes";
import type { HeroGuide } from "./types";

/** Heroes with a hand-written guide. Every other hero gets a data-only page. */
export const guides: Record<string, HeroGuide> = { ...heroGuides, rem };
