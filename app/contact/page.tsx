import type { Metadata } from "next";
import { sendContactMessage } from "./actions";
import { ContactForm } from "@/components/sections/ContactForm";
import { NeuCard } from "@/components/ui/NeuCard";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contact } from "@/data/contact";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} about hiring, freelance work, or a consultation.`,
  alternates: { canonical: "/contact" },
};

const linkClasses =
  "flex min-h-11 items-center gap-3 rounded-neu px-3 py-2 font-semibold transition-shadow duration-200 " +
  "hover:shadow-raised-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function ContactPage() {
  const linkedIn = contact.socials.find((social) => social.icon === "linkedin");

  return (
    <Section className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Let&apos;s work together
        </h1>
        <p className="mt-4 max-w-prose text-lg text-muted">
          Hiring for a role, need help on a freelance project, or want a consultation on your
          system? Send me a message.
        </p>

        <NeuCard className="mt-10">
          <h2 className="mb-4 text-lg font-bold">Find me online</h2>
          <ul className="flex flex-col gap-2">
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className={linkClasses}>
                  {contact.email}
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a href={`tel:${contact.phone}`} className={linkClasses}>
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.socials.map((social) => (
              <li key={social.url}>
                <a href={social.url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                  <SocialIcon icon={social.icon} className="text-accent" />
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </NeuCard>
      </div>

      <NeuCard>
        <ContactForm action={sendContactMessage} linkedInUrl={linkedIn?.url} />
      </NeuCard>
    </Section>
  );
}
