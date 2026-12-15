import { getItem } from "@/lib/data";

export function ItemChip({ id, meta, compact }: { id: number; meta?: string; compact?: boolean }) {
  const item = getItem(id);
  if (!item) return null;
  if (compact) {
    return (
      <span className={`item compact ${item.slot}`} title={`${item.name} (${item.cost.toLocaleString("en-US")} souls)`}>
        <img src={item.image} alt={item.name} width={34} height={34} loading="lazy" />
      </span>
    );
  }
  return (
    <span className={`item ${item.slot}`}>
      <img src={item.image} alt="" width={40} height={40} loading="lazy" />
      <span className="iname">{item.name}</span>
      <span className="imeta">{meta ?? `${item.cost.toLocaleString("en-US")} souls`}</span>
    </span>
  );
}
