import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  WorkDetails,
  WorkDetailsFrame,
  WorkDetailsSkeleton,
} from "@/components/sections/WorkDetails";
import { profile } from "@/data/profile";
import { getAdjacentWork, getAllWork, getWorkBySlug } from "@/data/work";

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return getAllWork().map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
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

// The slug is read inside Suspense so all detail pages share one prefetched shell.
async function WorkContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const { prev, next } = getAdjacentWork(slug);
  return <WorkDetails work={work} prev={prev} next={next} />;
}

export default function WorkPage({ params }: Props) {
  return (
    <WorkDetailsFrame>
      <Suspense fallback={<WorkDetailsSkeleton />}>
        <WorkContent params={params} />
      </Suspense>
    </WorkDetailsFrame>
  );
}
