"use client";

import { useId, useState, type ReactNode } from "react";

export function Tabs({ tabs, label }: { tabs: { id: string; name: string; panel: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const base = useId();
  return (
    <div>
      <div className="tabs" role="tablist" aria-label={label}>
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`${base}-${t.id}`}
            className="tab"
            aria-selected={t.id === active}
            aria-controls={`${base}-panel`}
            onClick={() => setActive(t.id)}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${active}`}>
        {tabs.find((t) => t.id === active)?.panel}
      </div>
    </div>
  );
}
