import type { Skill, SkillCategory } from "./types";

const group = (category: SkillCategory, names: string[]): Skill[] =>
  names.map((name) => ({ name, category }));

export const skills: Skill[] = [
  ...group("backend", [
    "Node.js",
    "TypeScript",
    "NestJS",
    "Go",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "REST APIs",
    "GraphQL",
  ]),
  ...group("frontend", ["React", "Next.js"]),
  ...group("tools", ["Docker", "Google Cloud Platform"]),
  ...group("architecture", [
    "System Design",
    "Microservices",
    "Event-Driven Architecture",
    "Domain-Driven Design",
  ]),
  ...group("soft", [
    "Engineering leadership",
    "Mentoring",
    "Technical interviewing",
    "Teaching and public speaking",
  ]),
];
