import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Reveal } from "@/components/sections/Reveal";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { getAllWork, getFeaturedWork } from "@/data/work";

export const metadata: Metadata = {
  title: { absolute: `${profile.name} — ${profile.title}` },
};

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />
      <Reveal>
        <AboutSection bio={profile.bio} />
      </Reveal>
      <Reveal>
        <SkillsSection skills={skills} />
      </Reveal>
      <Reveal>
        <ExperienceSection items={getAllWork("experience")} />
      </Reveal>
      <Reveal>
        <FeaturedProjects items={getFeaturedWork()} />
      </Reveal>
    </>
  );
}
