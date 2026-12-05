import type { ReactNode } from "react";

/** Spotlight-style page intro, rendered as a shell command + big headline. */
export function PageHeader({
  command,
  headline,
  intro,
}: {
  command: string;
  headline: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <header className="flex max-w-2xl flex-col gap-gutter-md">
      <p className="font-mono text-label-lg text-on-surface-variant">
        <span className="text-secondary" aria-hidden="true">
          ${" "}
        </span>
        {command}
        <span className="ml-gutter-xs inline-block h-3.5 w-1.5 translate-y-0.5 animate-cursor-blink bg-primary" aria-hidden="true" />
      </p>
      <h1 className="text-balance text-display-sm text-on-surface md:text-display-lg">{headline}</h1>
      {intro && <p className="text-pretty text-body-lg text-on-surface-variant">{intro}</p>}
    </header>
  );
}
