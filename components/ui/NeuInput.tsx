import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export const fieldClasses =
  "w-full bg-surface text-text placeholder:text-muted shadow-inset rounded-neu px-5 py-3 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "aria-invalid:outline-2 aria-invalid:outline-accent";

export const labelClasses = "text-sm font-semibold text-text";

export function errorProps(id: string, error?: string) {
  return error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="text-sm font-semibold text-accent">
      {error}
    </p>
  );
}

type NeuInputProps = ComponentPropsWithoutRef<"input"> & {
  id: string;
  label: string;
  error?: string;
};

export function NeuInput({ id, label, error, className, ...props }: NeuInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
      <input id={id} className={cn(fieldClasses, className)} {...errorProps(id, error)} {...props} />
      <FieldError id={id} error={error} />
    </div>
  );
}
