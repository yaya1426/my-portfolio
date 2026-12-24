import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Reveal } from "@/components/sections/Reveal";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { contact } from "@/data/contact";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { getAllWork, getFeaturedWork } from "@/data/work";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${profile.name} — ${profile.title}` },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.shortIntro,
  url: siteConfig.url,
  image: new URL(profile.avatar.src, siteConfig.url).toString(),
  sameAs: contact.socials.map((social) => social.url),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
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
