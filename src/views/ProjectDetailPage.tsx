import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, ui, type Locale, type Project } from "@/data/portfolio";
import { localizePath } from "@/lib/routes";
import { CaseStudyHighlights, CaseStudySteps, StackList, hostname } from "@/components/CaseStudy";
import { StatusBadge, WindowDots } from "@/components/ui";

export function ProjectDetailPage({ project, locale }: { project: Project; locale: Locale }) {
  const i = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-gutter-xl">
      <Link
        href={localizePath(locale, "/projects")}
        className="inline-flex w-fit items-center gap-gutter-xs rounded-base border border-outline bg-surface-container px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface-variant transition-colors duration-150 hover:border-primary hover:text-primary"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        {ui.backToProjects[locale]}
      </Link>

      <div className="overflow-hidden rounded-md border border-outline bg-surface-container">
        {/* window bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline bg-surface px-gutter-md py-gutter-md sm:px-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <WindowDots size="sm" className="hidden sm:flex" />
            <span className="font-mono text-label-sm text-on-surface-variant">
              ~/projects/<span className="text-on-surface">{project.slug}.md</span>
            </span>
          </div>
          <StatusBadge tone={project.tone}>{project.badge}</StatusBadge>
        </div>

        <div className="flex flex-col gap-gutter-xl p-gutter-lg md:p-gutter-xl">
          <header className="flex flex-col gap-gutter-sm">
            <p className="font-mono text-label-sm tabular-nums text-on-surface-variant">{project.index} / {String(projects.length).padStart(2, "0")}</p>
            <h1 className="text-balance text-headline-lg text-on-surface md:text-display-sm">{project.title}</h1>
            <p className="font-mono text-label-lg text-primary">{project.role[locale]}</p>
            <p className="max-w-prose pt-gutter-xs text-pretty text-body-lg text-on-surface-variant">
              {project.summary[locale]}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-gutter-sm inline-flex w-fit items-center gap-gutter-xs rounded-base bg-primary px-gutter-md py-gutter-sm font-mono text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary/90"
              >
                {ui.visit[locale]} {hostname(project.url)}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </header>

          <CaseStudyHighlights project={project} locale={locale} />
          <CaseStudySteps project={project} locale={locale} size="lg" />
          <StackList items={project.stack} className="border-t border-outline-variant pt-gutter-lg" />
        </div>

        <div className="flex items-center gap-gutter-sm border-t border-outline bg-surface px-gutter-lg py-gutter-md font-mono text-label-sm text-on-surface-variant">
          <span className="text-secondary" aria-hidden="true">
            ●
          </span>
          200 OK • production
        </div>
      </div>

      <nav aria-label="Projects" className="grid grid-cols-2 gap-gutter-md">
        <Link
          href={localizePath(locale, `/projects/${prev.slug}`)}
          className="group flex flex-col gap-gutter-xs rounded-md border border-outline bg-surface-container p-gutter-md transition-colors duration-150 hover:border-primary/50"
        >
          <span className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant">
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            {ui.prevProject[locale]}
          </span>
          <span className="line-clamp-2 text-body-md text-on-surface group-hover:text-primary">{prev.title}</span>
        </Link>
        <Link
          href={localizePath(locale, `/projects/${next.slug}`)}
          className="group flex flex-col items-end gap-gutter-xs rounded-md border border-outline bg-surface-container p-gutter-md text-right transition-colors duration-150 hover:border-primary/50"
        >
          <span className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant">
            {ui.nextProject[locale]}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
          <span className="line-clamp-2 text-body-md text-on-surface group-hover:text-primary">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
