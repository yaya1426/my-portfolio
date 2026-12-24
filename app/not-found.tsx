import type { Metadata } from "next";
import { NeuButton } from "@/components/ui/NeuButton";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Not found",
};

export default function NotFound() {
  return (
    <Section className="flex flex-1 flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-6">
        <NeuButton href="/" variant="accent">
          Go home
        </NeuButton>
        <NeuButton href="/projects">See my work</NeuButton>
      </div>
    </Section>
  );
}
