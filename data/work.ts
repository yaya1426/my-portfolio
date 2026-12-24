import { consultations } from "./consultations";
import { experience } from "./experience";
import { projects } from "./projects";
import type { Work, WorkType } from "./types";

const byNewest = (a: Work, b: Work) =>
  (b.period.to ?? "9999-12").localeCompare(a.period.to ?? "9999-12") ||
  (b.period.from ?? "").localeCompare(a.period.from ?? "");

const allWork = [...experience, ...consultations, ...projects].sort(byNewest);

const seen = new Set<string>();
for (const { slug } of allWork) {
  if (seen.has(slug)) throw new Error(`Duplicate work slug: "${slug}"`);
  seen.add(slug);
}

export function getAllWork(type?: WorkType): Work[] {
  return type ? allWork.filter((w) => w.type === type) : allWork;
}

export function getWorkBySlug(slug: string): Work | undefined {
  return allWork.find((w) => w.slug === slug);
}

export function getAdjacentWork(slug: string): { prev?: Work; next?: Work } {
  const work = getWorkBySlug(slug);
  if (!work) return {};
  const sameType = getAllWork(work.type);
  const index = sameType.indexOf(work);
  return { prev: sameType[index - 1], next: sameType[index + 1] };
}

export function getFeaturedWork(): Work[] {
  return allWork.filter((w) => w.featured);
}
