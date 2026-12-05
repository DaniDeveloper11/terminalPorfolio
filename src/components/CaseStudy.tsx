import { ui, type Locale, type Project } from "@/data/portfolio";
import { TechPill, cn, toneText } from "./ui";

/** Building blocks shared by the project modal (home) and `/projects/[slug]`. */

export function hostname(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function CaseStudyHighlights({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <ul className="grid grid-cols-1 items-stretch gap-gutter-sm sm:grid-cols-3">
      {project.highlights.map((h) => (
        <li key={h.value} className="flex h-full flex-col gap-gutter-xs rounded-base border border-outline bg-surface p-gutter-md">
          <span className={cn("font-mono text-headline-lg tabular-nums", toneText[h.tone])}>{h.value}</span>
          <span className="text-body-md text-on-surface-variant">{h.label[locale]}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudySteps({
  project,
  locale,
  size = "md",
}: {
  project: Project;
  locale: Locale;
  size?: "md" | "lg";
}) {
  const steps = [
    { n: "01", label: ui.problem[locale], body: project.problem[locale] },
    { n: "02", label: ui.architecture[locale], body: project.architecture[locale] },
    { n: "03", label: ui.impact[locale], body: project.impact[locale] },
  ];
  return (
    <div className={cn("flex flex-col", size === "lg" ? "gap-gutter-xl" : "gap-gutter-md")}>
      {steps.map((step) => (
        <section key={step.n} className="flex flex-col gap-gutter-xs">
          <h3 className="font-mono text-label-sm text-primary">
            {step.n} {"//"} {step.label}
          </h3>
          <p
            className={cn(
              "text-pretty text-on-surface-variant",
              size === "lg" ? "max-w-prose text-body-lg" : "text-body-md",
            )}
          >
            {step.body}
          </p>
        </section>
      ))}
    </div>
  );
}

export function StackList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-gutter-sm", className)} aria-label="Tech stack">
      {items.map((tech) => (
        <TechPill key={tech}>{tech}</TechPill>
      ))}
    </ul>
  );
}
