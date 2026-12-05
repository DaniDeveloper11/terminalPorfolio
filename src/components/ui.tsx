import type { ReactNode } from "react";
import type { Tone } from "@/data/portfolio";

/** Shared server-only presentational primitives. */

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export const toneText: Record<Tone, string> = {
  success: "text-secondary",
  warning: "text-tertiary",
  info: "text-primary",
  muted: "text-on-surface-variant",
};

export const toneDot: Record<Tone, string> = {
  success: "bg-secondary",
  warning: "bg-tertiary",
  info: "bg-primary",
  muted: "bg-on-surface-variant",
};

const toneBadge: Record<Exclude<Tone, "muted">, string> = {
  success: "bg-secondary-container text-secondary border-secondary/30",
  warning: "bg-tertiary-container text-tertiary border-tertiary/30",
  info: "bg-primary-container text-primary border-primary/30",
};

export function WindowDots({ size = "md", className }: { size?: "sm" | "md"; className?: string }) {
  const dot = size === "sm" ? "size-2.5" : "size-3";
  return (
    <div className={cn("flex items-center gap-gutter-sm", className)} aria-hidden="true">
      <span className={cn(dot, "rounded-full bg-outline")} />
      <span className={cn(dot, "rounded-full bg-outline")} />
      <span className={cn(dot, "rounded-full bg-outline")} />
    </div>
  );
}

export function StatusBadge({ tone, children }: { tone: Exclude<Tone, "muted">; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-gutter-sm py-gutter-xs font-mono text-label-sm",
        toneBadge[tone],
      )}
    >
      {children}
    </span>
  );
}

export function TechPill({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-sm border border-outline bg-surface px-gutter-sm py-gutter-xs font-mono text-label-sm text-tertiary">
      {children}
    </li>
  );
}

export function SectionHeading({ id, command, meta }: { id: string; command: string; meta: string }) {
  return (
    <div className="flex items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-sm">
      <h2 id={id} className="font-mono text-title-md text-on-surface md:text-headline-lg">
        <span className="text-secondary" aria-hidden="true">
          ${" "}
        </span>
        {command}
      </h2>
      <span className="shrink-0 font-mono text-label-sm tabular-nums text-on-surface-variant">{meta}</span>
    </div>
  );
}

/** Shared class for bordered “ghost” buttons/links. */
export const ghostButton =
  "inline-flex items-center justify-center gap-gutter-sm rounded-base border border-outline bg-surface-container px-gutter-md py-gutter-sm font-mono text-label-lg text-on-surface transition-colors duration-150 ease-out hover:border-primary hover:text-primary";

