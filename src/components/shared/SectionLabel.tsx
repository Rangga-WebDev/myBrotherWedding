/** @format */

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  label: string;
  className?: string;
}

/** Small uppercase eyebrow label used above section titles. */
export function SectionLabel({ label, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-medium uppercase tracking-[0.3em] text-zinc-500",
        className,
      )}
    >
      {label}
    </span>
  );
}
