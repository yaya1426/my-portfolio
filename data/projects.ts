import type { Work } from "./types";

export const projects: Work[] = [
  {
    slug: "yehia-tech-platform",
    type: "project",
    title: "Yehia Tech Platform",
    period: { from: "2026-07", note: "launch" },
    summary:
      "A custom-built learning platform with Arabic courses and masterclasses.",
    highlights: [
      "Courses, progress tracking, and certificates",
      "Arabic first, with right-to-left design",
    ],
    techStack: ["Next.js"],
    links: [{ label: "Website", url: "https://yehia.tech" }],
    featured: true,
  },
  {
    slug: "kalam-fel-barmaga",
    type: "project",
    title: "Kalam Fel Barmaga",
    titleAr: "كلام في البرمجة",
    period: {},
    summary:
      "My Arabic podcast about software engineering and tech careers.",
    highlights: ["80+ episodes with tech experts"],
    links: [
      {
        label: "Playlist",
        url: "https://www.youtube.com/playlist?list=PL8q8h6vqfkSUBH_JiV5-2fPmHuSIDABdW",
      },
    ],
    featured: true,
  },
  {
    slug: "mawid",
    type: "project",
    title: "Mawid",
    titleAr: "موعد",
    period: { from: "2026-10", to: "2026-10" },
    summary:
      "An event booking app, built from zero to production on YouTube.",
    highlights: [
      "Keeps the seats right when many people book at the same moment, using a database transaction",
    ],
    techStack: ["Node.js", "Express", "MySQL", "Prisma", "EJS"],
    links: [
      {
        label: "Watch on YouTube",
        url: "https://www.youtube.com/watch?v=OS2zUThSNuQ",
      },
    ],
  },
];
