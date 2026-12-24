import { Section } from "@/components/ui/Section";

export function AboutSection({ bio }: { bio: string }) {
  return (
    <Section id="about" title="About">
      <p className="max-w-prose text-lg text-muted">{bio}</p>
    </Section>
  );
}
