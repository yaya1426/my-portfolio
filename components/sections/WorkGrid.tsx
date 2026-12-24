"use client";

import { useState, type ReactNode } from "react";
import type { WorkType } from "@/data/types";
import { cn } from "@/lib/cn";

type Filter = "all" | WorkType;

export type WorkGridItem = {
  slug: string;
  type: WorkType;
  card: ReactNode;
};

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "experience", label: "Experience" },
  { value: "consultation", label: "Consultations" },
  { value: "project", label: "Projects" },
];

export function WorkGrid({ items }: { items: WorkGridItem[] }) {
  const [active, setActive] = useState<Filter>("all");

  const countOf = (value: Filter) =>
    value === "all" ? items.length : items.filter((item) => item.type === value).length;
  const visible = active === "all" ? items : items.filter((item) => item.type === active);
  const activeLabel = filters.find((f) => f.value === active)?.label;

  return (
    <>
      <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-4">
        {filters.map(({ value, label }) => {
          const pressed = value === active;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(value)}
              className={cn(
                "rounded-neu bg-surface px-5 py-2.5 font-semibold transition-shadow duration-200",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                pressed ? "text-accent shadow-inset" : "text-text shadow-raised hover:shadow-raised-sm",
              )}
            >
              {`${label} (${countOf(value)})`}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {`${activeLabel}: showing ${visible.length} of ${items.length}`}
      </p>

      <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.slug}>{item.card}</li>
        ))}
      </ul>
    </>
  );
}
