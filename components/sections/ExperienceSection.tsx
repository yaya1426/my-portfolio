import Link from "next/link";
import type { Work } from "@/data/types";
import { Section } from "@/components/ui/Section";
import { formatPeriod } from "@/lib/format-period";

export function ExperienceSection({ items }: { items: Work[] }) {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative before:absolute before:inset-y-2 before:start-2 before:w-1.5 before:rounded-full before:shadow-inset-sm">
        {items.map((work) => {
          const period = formatPeriod(work.period);
          return (
            <li key={work.slug} className="relative ps-12 pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute start-0 top-5 flex size-5.5 items-center justify-center rounded-full bg-surface shadow-raised-sm"
              >
                <span className="size-2 rounded-full bg-accent" />
              </span>
              <Link
                href={`/projects/${work.slug}`}
                className="block rounded-neu p-4 transition-shadow duration-200 hover:shadow-raised-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <h3 className="text-xl font-bold">
                  {work.title}
                  {work.client && (
                    <span className="font-normal text-muted"> (client: {work.client})</span>
                  )}
                </h3>
                {work.role && <p className="mt-1 font-semibold">{work.role}</p>}
                {period && <p className="mt-1 font-mono text-xs text-muted">{period}</p>}
                <p className="mt-3 text-muted">{work.summary}</p>
              </Link>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
