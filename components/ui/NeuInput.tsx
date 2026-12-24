import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export const fieldClasses =
  "w-full bg-surface text-text placeholder:text-muted shadow-inset rounded-neu px-5 py-3 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const labelClasses = "text-sm font-semibold text-text";

type NeuInputProps = ComponentPropsWithoutRef<"input"> & {
  id: string;
  label: string;
};

export function NeuInput({ id, label, className, ...props }: NeuInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
      <input id={id} className={cn(fieldClasses, className)} {...props} />
    </div>
  );
}
