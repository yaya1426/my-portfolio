import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { errorProps, FieldError, fieldClasses, labelClasses } from "./NeuInput";

type NeuTextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  id: string;
  label: string;
  error?: string;
};

export function NeuTextarea({ id, label, error, className, rows = 5, ...props }: NeuTextareaProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        className={cn(fieldClasses, "resize-y", className)}
        {...errorProps(id, error)}
        {...props}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}
