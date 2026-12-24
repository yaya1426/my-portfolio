import type { StaticImageData } from "next/image";

export type Stat = {
  value: string;
  label: string;
};

export type Profile = {
  name: string;
  title: string;
  shortIntro: string;
  bio: string;
  avatar: StaticImageData;
  location?: string;
  stats: Stat[];
};

export type SkillCategory = "backend" | "frontend" | "tools" | "architecture" | "soft";

export type Skill = {
  name: string;
  category: SkillCategory;
};

export type WorkType = "project" | "experience" | "consultation";

// "YYYY-MM"
export type YearMonth = `${number}-${number}`;

export type WorkLink = {
  label: string;
  url: string;
};

export type Work = {
  slug: string;
  type: WorkType;
  title: string;
  titleAr?: string;
  client?: string;
  role?: string;
  // No `to` means Present; no `from` means the period isn't shown.
  period: { from?: YearMonth; to?: YearMonth; note?: string };
  summary: string;
  description?: string;
  highlights: string[];
  techStack?: string[];
  images?: { src: StaticImageData; alt: string }[];
  links?: WorkLink[];
  featured?: boolean;
};

export type Social = {
  label: string;
  url: string;
  icon: "linkedin" | "youtube" | "github" | "website";
};

export type Contact = {
  email?: string;
  phone?: string;
  socials: Social[];
};
