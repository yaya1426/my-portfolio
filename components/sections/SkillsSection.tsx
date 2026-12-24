import type { Skill, SkillCategory } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { NeuCard } from "@/components/ui/NeuCard";
import { Section } from "@/components/ui/Section";

const categories: { category: SkillCategory; label: string }[] = [
  { category: "backend", label: "Backend" },
  { category: "architecture", label: "Architecture" },
  { category: "frontend", label: "Frontend" },
  { category: "tools", label: "Tools" },
  { category: "soft", label: "Soft skills" },
];

export function SkillsSection({ skills }: { skills: Skill[] }) {
  return (
    <Section id="skills" title="Skills">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ category, label }) => {
          const names = skills.filter((s) => s.category === category).map((s) => s.name);
          if (names.length === 0) return null;
          return (
            <NeuCard as="li" key={category}>
              <h3 className="text-lg font-bold">{label}</h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {names.map((name) => (
                  <li key={name}>
                    <Badge>{name}</Badge>
                  </li>
                ))}
              </ul>
            </NeuCard>
          );
        })}
      </ul>
    </Section>
  );
}
