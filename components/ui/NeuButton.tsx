import Link from "next/link";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "default" | "accent";
type Size = "md" | "icon";

type StyleProps = {
  variant?: Variant;
  size?: Size;
};

type ButtonProps = ComponentProps<"button"> & StyleProps & {
  href?: undefined;
};

type LinkButtonProps = ComponentPropsWithoutRef<typeof Link> & StyleProps;

export type NeuButtonProps = ButtonProps | LinkButtonProps;

const base =
  "inline-flex items-center justify-center gap-2 font-semibold transition-[box-shadow,transform] duration-200 select-none " +
  "shadow-raised hover:shadow-raised-sm active:shadow-inset active:scale-[0.98] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  default: "bg-surface text-text",
  accent: "bg-accent text-accent-contrast",
};

const sizes: Record<Size, string> = {
  md: "rounded-neu px-6 py-3",
  icon: "size-12 rounded-full",
};

export function neuButtonClasses({
  variant = "default",
  size = "md",
  className,
}: StyleProps & { className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function NeuButton({ variant, size, className, ...props }: NeuButtonProps) {
  const classes = neuButtonClasses({ variant, size, className });

  if (props.href !== undefined) {
    return <Link className={classes} {...props} />;
  }

  return <button type="button" className={classes} {...props} />;
}
