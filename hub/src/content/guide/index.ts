import type { GuideChapter } from "../types";
import { match } from "./match";
import { map } from "./map";
import { souls } from "./souls";
import { laning } from "./laning";
import { farming } from "./farming";
import { urn } from "./urn";
import { sinners } from "./sinners";
import { rift } from "./rift";
import { midboss } from "./midboss";
import { objectives } from "./objectives";
import { items } from "./items";
import { fighting } from "./fighting";
import { roles } from "./roles";
import { mistakes } from "./mistakes";

/** Patch the guide was written for. */
export const GUIDE_PATCH = "Nov 30 2026";

/** All chapters, in reading order. */
export const chapters: GuideChapter[] = [
  match,
  map,
  souls,
  laning,
  farming,
  urn,
  sinners,
  rift,
  midboss,
  objectives,
  items,
  fighting,
  roles,
  mistakes,
];
