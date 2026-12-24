import type { Metadata } from "next";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { getAllWork } from "@/data/work";

export const metadata: Metadata = {
  title: "Work",
  description: `Projects, experience, and consultations by ${profile.name}.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Section>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Work</h1>
      <p className="mt-4 mb-10 max-w-prose text-lg text-muted">
        Companies I&apos;ve worked at, systems I&apos;ve helped teams with as a consultant, and
        projects I&apos;ve built.
      </p>
      <WorkGrid
        items={getAllWork().map((work) => ({
          slug: work.slug,
          type: work.type,
          card: <ProjectCard work={work} headingLevel="h2" />,
        }))}
      />
    </Section>
  );
}
