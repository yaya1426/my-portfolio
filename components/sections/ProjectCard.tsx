import Image from "next/image";
import Link from "next/link";
import type { Work, WorkType } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { formatPeriod } from "@/lib/format-period";

const typeLabels: Record<WorkType, string> = {
  project: "Project",
  experience: "Experience",
  consultation: "Consultation",
};

type ProjectCardProps = {
  work: Work;
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ work, headingLevel: Heading = "h3" }: ProjectCardProps) {
  const image = work.images?.[0];
  const meta = [work.role, formatPeriod(work.period)].filter(Boolean).join(" · ");
  const stack = work.techStack?.slice(0, 4) ?? [];

  return (
    <NeuCard
      as="article"
      className="relative flex h-full flex-col transition-shadow duration-200 hover:shadow-raised-sm"
    >
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="mb-6 aspect-video w-full rounded-neu object-cover"
        />
      )}
      <Badge className="self-start">{typeLabels[work.type]}</Badge>
      <Heading className="mt-4 text-xl font-bold">
        {/* The ::after overlay makes the whole card clickable with a single link. */}
        <Link
          href={`/projects/${work.slug}`}
          className="outline-none after:absolute after:inset-0 after:rounded-neu-lg focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
        >
          {work.title}
        </Link>
      </Heading>
      {work.titleAr && (
        <p lang="ar" dir="rtl" className="mt-1 text-start text-muted">
          {work.titleAr}
        </p>
      )}
      {meta && <p className="mt-1 text-sm text-muted">{meta}</p>}
      <p className="mt-4 flex-1 text-muted">{work.summary}</p>
      {stack.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      )}
    </NeuCard>
  );
}
