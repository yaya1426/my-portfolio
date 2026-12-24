import type { Work } from "./types";

export const consultations: Work[] = [
  {
    slug: "breadfast",
    type: "consultation",
    title: "Breadfast",
    role: "Staff Software Engineer (Consultant)",
    period: { from: "2025-08", to: "2026-08" },
    summary: "Staff-level consulting on backend engineering and architecture.",
    highlights: [
      "Contributed to technical planning and design decisions for backend services",
    ],
  },
  {
    slug: "kemet-trading",
    type: "consultation",
    title: "Kemet Trading",
    role: "Staff Software Engineer (Consultant)",
    period: { from: "2024-08", to: "2025-08" },
    summary: "Moved the core system from MongoDB to PostgreSQL in about 2 months.",
    highlights: [
      "Led the migration with an AI-assisted engineering workflow. Projects like this are usually planned for 9 to 12 months",
      "Designed backend services and APIs for fintech and trading",
      "Helped define the team's engineering workflow",
    ],
    techStack: ["Go", "MongoDB", "PostgreSQL", "Microservices"],
    featured: true,
  },
  {
    slug: "barakah",
    type: "consultation",
    title: "Barakah",
    role: "Senior Software Engineer (Consultant)",
    period: { from: "2022-12", to: "2023-06" },
    summary: "Improved the performance and reliability of the core backend.",
    highlights: ["Fixed legacy issues in the core backend", "Built new features"],
    techStack: ["Node.js", "MongoDB"],
  },
  {
    slug: "the-brief",
    type: "consultation",
    title: "The Brief (previously Creatopy)",
    role: "Senior Software Engineer (Consultant)",
    period: { from: "2022-01", to: "2023-05" },
    summary: "Built web apps from requirements to release.",
    highlights: [
      "Worked with designers, developers, and system administrators",
      "Improved the speed and performance of the apps",
    ],
    techStack: ["Node.js", "React"],
  },
];
