import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Work } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { neuButtonClasses } from "@/components/ui/NeuButton";
import { ArrowLeftIcon, ArrowRightIcon, ExternalIcon } from "@/components/ui/SocialIcon";
import { formatPeriod } from "@/lib/format-period";
import { workTypeLabels } from "@/lib/work-type";

type WorkDetailsProps = {
  work: Work;
  prev?: Work;
  next?: Work;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function DetailSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className="mt-12">
      <h2 id={`${id}-title`} className="mb-5 text-2xl font-bold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function WorkDetailsFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link
        href="/projects"
        className={`inline-flex min-h-11 items-center gap-2 rounded-neu font-semibold text-muted hover:text-accent ${focusRing}`}
      >
        <ArrowLeftIcon className="size-4" />
        All work
      </Link>
      {children}
    </div>
  );
}

export function WorkDetailsSkeleton() {
  const block = "rounded-neu bg-surface shadow-inset-sm animate-pulse";
  return (
    <div aria-hidden="true" className="mt-10">
      <div className={`h-8 w-28 ${block}`} />
      <div className={`mt-4 h-12 w-2/3 ${block}`} />
      <div className={`mt-4 h-6 w-1/2 ${block}`} />
      <div className={`mt-8 h-20 w-full ${block}`} />
    </div>
  );
}

export function WorkDetails({ work, prev, next }: WorkDetailsProps) {
  const meta = [work.role, work.client && `Client: ${work.client}`, formatPeriod(work.period)].filter(
    Boolean,
  );

  return (
    <article>
      <header className="mt-10">
        <Badge>{workTypeLabels[work.type]}</Badge>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{work.title}</h1>
        {work.titleAr && (
          <p lang="ar" dir="rtl" className="mt-2 text-start text-2xl text-muted">
            {work.titleAr}
          </p>
        )}
        {meta.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-muted">
            {meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </header>

      <p className="mt-8 max-w-prose text-lg">{work.description ?? work.summary}</p>

      {work.highlights.length > 0 && (
        <DetailSection id="highlights" title="Highlights">
          <ul className="space-y-3">
            {work.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </DetailSection>
      )}

      {work.techStack && work.techStack.length > 0 && (
        <DetailSection id="tech" title="Tech stack">
          <ul className="flex flex-wrap gap-3">
            {work.techStack.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        </DetailSection>
      )}

      {work.images && work.images.length > 0 && (
        <DetailSection id="gallery" title="Gallery">
          <ul className="grid gap-6 sm:grid-cols-2">
            {work.images.map((image) => (
              <li key={image.src.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  sizes="(min-width: 768px) 348px, (min-width: 640px) 50vw, 100vw"
                  className="w-full rounded-neu-lg object-cover shadow-raised"
                />
              </li>
            ))}
          </ul>
        </DetailSection>
      )}

      {work.links && work.links.length > 0 && (
        <DetailSection id="links" title="Links">
          <ul className="flex flex-wrap gap-6">
            {work.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={neuButtonClasses()}
                >
                  {link.label}
                  <ExternalIcon className="size-4" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </DetailSection>
      )}

      {(prev || next) && (
        <nav aria-label="More work" className="mt-16 grid gap-6 sm:grid-cols-2">
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className={`rounded-neu-lg bg-surface p-5 shadow-raised transition-shadow duration-200 hover:shadow-raised-sm ${focusRing}`}
            >
              <span className="flex items-center gap-2 text-sm text-muted">
                <ArrowLeftIcon className="size-4" />
                Previous
              </span>
              <span className="mt-1 block font-bold">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className={`rounded-neu-lg bg-surface p-5 text-end shadow-raised transition-shadow duration-200 hover:shadow-raised-sm sm:col-start-2 ${focusRing}`}
            >
              <span className="flex items-center justify-end gap-2 text-sm text-muted">
                Next
                <ArrowRightIcon className="size-4" />
              </span>
              <span className="mt-1 block font-bold">{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
