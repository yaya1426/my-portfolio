import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type NeuCardProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "li";
};

export function NeuCard({ as: Tag = "div", className, ...props }: NeuCardProps) {
  return (
    <Tag
      className={cn("bg-surface shadow-raised rounded-neu-lg p-6", className)}
      {...props}
    />
  );
}
