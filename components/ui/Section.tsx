import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "title"> & {
  title?: string;
};

export function Section({ title, id, className, children, ...props }: SectionProps) {
  const headingId = title && id ? `${id}-title` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("mx-auto w-full max-w-5xl px-6 py-16", className)}
      {...props}
    >
      {title && (
        <h2 id={headingId} className="mb-8 text-3xl font-bold tracking-tight text-text">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
