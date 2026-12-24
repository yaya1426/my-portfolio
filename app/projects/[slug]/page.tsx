import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkDetails } from "@/components/sections/WorkDetails";
import { profile } from "@/data/profile";
import { getAdjacentWork, getAllWork, getWorkBySlug } from "@/data/work";

export function generateStaticParams() {
  return getAllWork().map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};

  return {
    title: work.title,
    description: work.summary,
    alternates: { canonical: `/projects/${work.slug}` },
    openGraph: {
      type: "article",
      title: `${work.title} — ${profile.name}`,
      description: work.summary,
      siteName: profile.name,
      locale: "en_US",
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const { prev, next } = getAdjacentWork(slug);
  return <WorkDetails work={work} prev={prev} next={next} />;
}
