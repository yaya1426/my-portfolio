import type { Social } from "@/data/types";
import { cn } from "@/lib/cn";

type IconProps = { className?: string };

const socialPaths: Record<Social["icon"], string> = {
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  youtube:
    "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  github:
    "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3z",
  website:
    "M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.93 7h-3.2a18.6 18.6 0 0 0-1.5-4.58A10.04 10.04 0 0 1 19.93 7zM12 2.04c.9 1.27 1.62 2.94 2.06 4.96H9.94C10.38 4.98 11.1 3.31 12 2.04zM2.26 14a9.9 9.9 0 0 1 0-4h3.6a20.4 20.4 0 0 0 0 4h-3.6zm.81 2h3.2a18.6 18.6 0 0 0 1.5 4.58A10.04 10.04 0 0 1 3.07 16zm3.2-9h-3.2a10.04 10.04 0 0 1 4.7-4.58A18.6 18.6 0 0 0 6.27 7zM12 21.96c-.9-1.27-1.62-2.94-2.06-4.96h4.12c-.44 2.02-1.16 3.69-2.06 4.96zM14.4 14H9.6a18.3 18.3 0 0 1 0-4h4.8a18.3 18.3 0 0 1 0 4zm.83 6.58A18.6 18.6 0 0 0 16.73 16h3.2a10.04 10.04 0 0 1-4.7 4.58zM18.14 14a20.4 20.4 0 0 0 0-4h3.6a9.9 9.9 0 0 1 0 4h-3.6z",
};

export function SocialIcon({ icon, className }: IconProps & { icon: Social["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("size-5", className)}
    >
      <path d={socialPaths[icon]} />
    </svg>
  );
}

function StrokeIcon({ d, className }: IconProps & { d: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={cn("size-5", className)}
    >
      <path d={d} />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return <StrokeIcon d="M4 7h16M4 12h16M4 17h16" className={className} />;
}

export function CloseIcon({ className }: IconProps) {
  return <StrokeIcon d="M6 6l12 12M18 6L6 18" className={className} />;
}

export function ArrowLeftIcon({ className }: IconProps) {
  return <StrokeIcon d="M19 12H5M11 6l-6 6 6 6" className={className} />;
}

export function ArrowRightIcon({ className }: IconProps) {
  return <StrokeIcon d="M5 12h14M13 6l6 6-6 6" className={className} />;
}

export function ExternalIcon({ className }: IconProps) {
  return <StrokeIcon d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" className={className} />;
}
