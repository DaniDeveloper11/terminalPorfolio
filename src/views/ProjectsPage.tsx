import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pages, projects, type Locale } from "@/data/portfolio";
import { localizePath } from "@/lib/routes";
import { PageHeader } from "@/components/PageHeader";
import { hostname } from "@/components/CaseStudy";
import { StatusBadge, TechPill } from "@/components/ui";

const MAX_PILLS = 5;

export function ProjectsPage({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-section">
      <PageHeader
        command={pages.projects.command}
        headline={pages.projects.headline[locale]}
        intro={pages.projects.description[locale]}
      />

      <ul className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        {projects.map((project) => {
          const extra = project.stack.length - MAX_PILLS;
          return (
            <li
              key={project.slug}
              // Whole card is clickable via the title link's ::after overlay.
              className="group relative flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg transition-colors duration-150 hover:border-primary/50 hover:bg-surface-container-high/40"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm tabular-nums text-on-surface-variant">
                  drwxr-xr-x <span className="text-on-surface">{project.index}</span>
                </span>
                <StatusBadge tone={project.tone}>{project.badge}</StatusBadge>
              </div>

              <h2 className="text-balance text-headline-md text-on-surface">
                <Link
                  href={localizePath(locale, `/projects/${project.slug}`)}
                  className="after:absolute after:inset-0 after:rounded-md after:content-[''] focus-visible:outline-none"
                >
                  {project.title}
                </Link>
              </h2>

              <p className="line-clamp-4 text-pretty text-body-md text-on-surface-variant">
                {project.summary[locale]}
              </p>

              <ul className="mt-auto flex flex-wrap gap-gutter-sm" aria-label="Tech stack">
                {project.stack.slice(0, MAX_PILLS).map((tech) => (
                  <TechPill key={tech}>{tech}</TechPill>
                ))}
                {extra > 0 && (
                  <li className="rounded-sm border border-outline-variant px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface-variant">
                    +{extra}
                  </li>
                )}
              </ul>

              <div className="flex items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-md font-mono text-label-sm">
                <span className="inline-flex items-center gap-gutter-xs text-on-surface transition-colors duration-150 group-hover:text-primary">
                  <span className="text-secondary" aria-hidden="true">
                    $
                  </span>
                  cat {project.slug}.md
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center gap-gutter-xs text-primary hover:underline"
                  >
                    {hostname(project.url)}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
