import type { VisualKey } from "@/content/types";
import { Rich } from "@/components/Rich";
import { SoulOrb, SoulSharing, ObjectiveChain, ItemCategories } from "./diagrams";
import { MapView, type MapLayer } from "./MapView";
import { MatchTimeline } from "./MatchTimeline";

const MAP_LAYERS: Partial<Record<VisualKey, MapLayer[]>> = {
  "map-overview": ["lanes", "shops", "objectives", "midboss", "urn", "camps", "boxes", "sinners"],
  "map-camps": ["lanes", "camps"],
  "map-boxes": ["lanes", "boxes", "statues"],
  "map-urn": ["lanes", "urn"],
  "map-sinners": ["lanes", "sinners", "camps"],
  "map-objectives": ["lanes", "objectives"],
  "map-midboss": ["lanes", "midboss"],
  "box-route": ["lanes", "boxes", "route"],
  "lane-positions": ["lanes", "objectives", "shops"],
};

export function Visual({ name, caption }: { name: VisualKey; caption: string }) {
  const layers = MAP_LAYERS[name];
  let art: React.ReactNode = null;
  if (layers) art = <MapView layers={layers} focus={name} />;
  else if (name === "soul-orb") art = <SoulOrb />;
  else if (name === "soul-sharing") art = <SoulSharing />;
  else if (name === "objective-chain") art = <ObjectiveChain />;
  else if (name === "item-categories") art = <ItemCategories />;
  else if (name === "match-timeline") art = <MatchTimeline />;
  if (!art) return null;
  return (
    <figure className={`g-visual ${layers ? "g-visual-map" : ""}`}>
      {art}
      <figcaption><Rich text={caption} /></figcaption>
    </figure>
  );
}
