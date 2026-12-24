import type { Work } from "@/data/types";
import { NeuButton } from "@/components/ui/NeuButton";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects({ items }: { items: Work[] }) {
  return (
    <Section id="featured" title="Featured work">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((work) => (
          <li key={work.slug}>
            <ProjectCard work={work} />
          </li>
        ))}
      </ul>
      <div className="mt-12 flex justify-center">
        <NeuButton href="/projects">See all work</NeuButton>
      </div>
    </Section>
  );
}
