"use client";

import { useState } from "react";
import type { Work, WorkType } from "@/data/types";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";

type Filter = "all" | WorkType;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "experience", label: "Experience" },
  { value: "consultation", label: "Consultations" },
  { value: "project", label: "Projects" },
];

export function WorkGrid({ items }: { items: Work[] }) {
  const [active, setActive] = useState<Filter>("all");

  const countOf = (value: Filter) =>
    value === "all" ? items.length : items.filter((w) => w.type === value).length;
  const visible = active === "all" ? items : items.filter((w) => w.type === active);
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
        {visible.map((work) => (
          <li key={work.slug}>
            <ProjectCard work={work} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
