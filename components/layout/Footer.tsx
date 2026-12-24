import { cacheLife } from "next/cache";
import type { Social } from "@/data/types";
import { neuButtonClasses } from "@/components/ui/NeuButton";
import { SocialIcon } from "@/components/ui/SocialIcon";

type FooterProps = {
  name: string;
  socials: Social[];
};

// Cached so the prerender doesn't block on the current time; refreshes on each deploy.
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer({ name, socials }: FooterProps) {
  const year = await getCurrentYear();

  return (
    <footer className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
      <ul className="flex items-center gap-4">
        {socials.map((social) => (
          <li key={social.url}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={neuButtonClasses({ size: "icon" })}
            >
              <SocialIcon icon={social.icon} />
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted">
        © {year} {name}
      </p>
    </footer>
  );
}
