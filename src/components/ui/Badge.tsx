import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "electric" | "cyan" | "neutral" | "amber" | "emerald";

const badgeVariants: Record<BadgeVariant, string> = {
  electric:
    "bg-blue-500/15 text-blue-300 border-blue-400/30 shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]",
  cyan: "bg-cyan-500/10 text-cyan-300 border-cyan-400/25",
  neutral: "bg-slate-800/70 text-slate-300 border-slate-700/70",
  amber: "bg-amber-500/10 text-amber-300 border-amber-400/25",
  emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-400/25",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = "electric",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
