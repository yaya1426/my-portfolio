import type { Metadata } from "next";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Badge } from "@/components/ui/Badge";
import { NeuButton } from "@/components/ui/NeuButton";
import { NeuCard } from "@/components/ui/NeuCard";
import { NeuInput } from "@/components/ui/NeuInput";
import { NeuTextarea } from "@/components/ui/NeuTextarea";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Design System Preview",
};

// Temporary preview of the design system; replaced by the real Home in Phase 4.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 pt-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Design System</h1>
          <p className="mt-2 text-muted">Neumorphism primitives in light and dark.</p>
        </div>
        <ThemeToggle />
      </header>

      <Section id="buttons" title="Buttons">
        <div className="flex flex-wrap items-center gap-6">
          <NeuButton>Default</NeuButton>
          <NeuButton variant="accent">Accent CTA</NeuButton>
          <NeuButton href="/">Link button</NeuButton>
          <NeuButton disabled>Disabled</NeuButton>
        </div>
      </Section>

      <Section id="cards" title="Cards">
        <ul className="grid gap-8 sm:grid-cols-2">
          <NeuCard as="li">
            <h3 className="text-xl font-bold">Raised card</h3>
            <p className="mt-2 text-muted">
              Muted body text sits on the surface with enough contrast to read.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Badge>Next.js</Badge>
              <Badge>TypeScript</Badge>
              <Badge>Tailwind</Badge>
            </div>
          </NeuCard>
          <NeuCard as="li">
            <h3 className="text-xl font-bold">
              Accent <span className="text-accent">highlight</span>
            </h3>
            <p className="mt-2 text-muted">
              The accent is used for CTAs, links, and active states only.
            </p>
            <a
              href="#buttons"
              className="mt-4 inline-block font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Jump to buttons
            </a>
          </NeuCard>
        </ul>
      </Section>

      <Section id="fields" title="Fields">
        <div className="grid max-w-xl gap-6">
          <NeuInput id="preview-name" name="name" label="Name" placeholder="Your name" />
          <NeuInput
            id="preview-email"
            name="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
          />
          <NeuTextarea
            id="preview-message"
            name="message"
            label="Message"
            placeholder="Tell me about your project"
          />
        </div>
      </Section>

      <Section>
        <p className="font-mono text-sm text-muted">const mono = &quot;JetBrains Mono&quot;;</p>
      </Section>
    </main>
  );
}
