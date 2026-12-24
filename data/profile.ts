import avatar from "./images/yahya.jpeg";
import type { Profile } from "./types";

export const profile: Profile = {
  name: "Yahya ElAraby",
  title: "Staff Software Engineer & Founder of Yehia Tech",
  location: "Dubai, United Arab Emirates",
  shortIntro:
    "I'm a software engineer with 12+ years of experience building backend systems and web apps. I also teach software engineering and AI in Arabic to 390K+ subscribers on YouTube.",
  bio: "I'm a staff-level software engineer with 12+ years of experience in backend engineering, system design, and web development. I've led architecture across 8 product teams, moved systems from a monolith to microservices, and migrated production databases to PostgreSQL. I'm also the founder of Yehia Tech, an Arabic tech education brand and learning platform, where I teach what I learned from real engineering work.",
  avatar,
  stats: [
    { value: "12+", label: "years of experience" },
    { value: "390K+", label: "YouTube subscribers" },
    { value: "80+", label: "podcast episodes" },
    { value: "8", label: "product teams" },
  ],
};
