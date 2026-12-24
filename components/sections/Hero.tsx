import Image from "next/image";
import type { Profile } from "@/data/types";
import { NeuButton } from "@/components/ui/NeuButton";
import { NeuCard } from "@/components/ui/NeuCard";
import { BackgroundShapes } from "./BackgroundShapes";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <BackgroundShapes />
      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 px-6 py-16 md:grid-cols-[1fr_auto] md:py-24">
        <div className="order-2 md:order-1">
          <h1 id="hero-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-semibold">{profile.title}</p>
          <p className="mt-6 max-w-prose text-lg text-muted">{profile.shortIntro}</p>
          {profile.location && <p className="mt-4 text-sm text-muted">{profile.location}</p>}

          <div className="mt-8 flex flex-wrap gap-6">
            <NeuButton variant="accent" href="/projects">
              View my work
            </NeuButton>
            <NeuButton href="/contact">Get in touch</NeuButton>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <NeuCard key={stat.label} className="flex flex-col-reverse p-4 text-center">
                <dt className="mt-1 text-xs text-muted">{stat.label}</dt>
                <dd className="text-2xl font-extrabold text-accent">{stat.value}</dd>
              </NeuCard>
            ))}
          </dl>
        </div>

        <div className="order-1 justify-self-center rounded-full p-3 shadow-raised md:order-2">
          <Image
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            preload
            sizes="(min-width: 768px) 288px, 192px"
            className="size-48 rounded-full object-cover md:size-72"
          />
        </div>
      </div>
    </section>
  );
}
