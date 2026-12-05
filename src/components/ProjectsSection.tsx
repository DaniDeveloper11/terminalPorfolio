import Link from "next/link";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects, ui, type Locale, type Project } from "@/data/portfolio";
import { localizePath } from "@/lib/routes";
import { ProjectCardShell, ProjectDialogTrigger } from "./ProjectDialog";
import { CaseStudyHighlights, CaseStudySteps, StackList, hostname } from "./CaseStudy";
import { SectionHeading, StatusBadge, TechPill, WindowDots } from "./ui";

export function ProjectsSection({ locale }: { locale: Locale }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex scroll-mt-20 flex-col gap-gutter-lg">
      <SectionHeading id="projects-heading" command="ls -la ./projects" meta={`total ${projects.length}`} />
      <div className="grid grid-cols-1 gap-gutter-md">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const titleId = `project-${project.slug}-title`;
  return (
    <ProjectCardShell
      slug={project.slug}
      titleId={titleId}
      dialogTitleId={`dialog-${project.slug}-title`}
      detail={<ProjectDetail project={project} locale={locale} />}
      className="group flex cursor-pointer flex-col gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg transition-colors duration-150 hover:border-primary/50 hover:bg-surface-container-high/40"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <h3 id={titleId} className="text-balance text-headline-md text-on-surface">
            {project.index}. {project.title}
          </h3>
          <StatusBadge tone={project.tone}>{project.badge}</StatusBadge>
        </div>
        <div className="flex items-center gap-gutter-md">
          <ProjectDialogTrigger slug={project.slug} />
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-mono text-label-sm text-primary hover:underline"
            >
              {hostname(project.url)}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <p className="max-w-prose text-pretty text-body-md text-on-surface-variant">{project.summary[locale]}</p>

      <ul className="flex flex-wrap items-center gap-gutter-sm border-t border-outline-variant pt-gutter-md" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <TechPill key={tech}>{tech}</TechPill>
        ))}
      </ul>
    </ProjectCardShell>
  );
}

/** Modal body: Problem → Architecture → Impact (matches Stitch "Project Detail Modal"). */
function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-t-md border-b border-outline bg-surface px-gutter-md py-gutter-md sm:px-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <WindowDots size="sm" className="hidden sm:flex" />
          <span className="font-mono text-label-sm text-on-surface-variant">
            ~/projects/<span className="text-on-surface">{project.slug}.md</span>
          </span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <StatusBadge tone={project.tone}>{project.badge}</StatusBadge>
          <form method="dialog">
            <button
              type="submit"
              aria-label={ui.close[locale]}
              className="inline-flex items-center gap-gutter-xs rounded-base border border-outline bg-surface-container px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface-variant transition-colors duration-150 hover:border-primary hover:text-primary"
            >
              ESC
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="flex max-h-[70vh] flex-col gap-gutter-lg overflow-y-auto p-gutter-lg md:p-gutter-xl">
        <header className="flex flex-col gap-gutter-xs">
          <h2 id={`dialog-${project.slug}-title`} className="text-balance text-headline-md text-on-surface">
            {project.index}. {project.title}
          </h2>
          <p className="font-mono text-label-sm text-primary">{project.role[locale]}</p>
        </header>

        <CaseStudyHighlights project={project} locale={locale} />
        <CaseStudySteps project={project} locale={locale} />
        <StackList items={project.stack} className="border-t border-outline-variant pt-gutter-md" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md rounded-b-md border-t border-outline bg-surface px-gutter-lg py-gutter-md">
        <span className="font-mono text-label-sm text-on-surface-variant">
          <span className="text-secondary" aria-hidden="true">
            ●
          </span>{" "}
          200 OK • production
        </span>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <Link
            href={localizePath(locale, `/projects/${project.slug}`)}
            className="inline-flex items-center gap-gutter-xs font-mono text-label-lg text-primary hover:underline"
          >
            {ui.caseStudy[locale]}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <form method="dialog">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-base border border-outline bg-surface-container px-gutter-md py-gutter-xs font-mono text-label-lg text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
            >
              {ui.close[locale]}
            </button>
          </form>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs rounded-base bg-primary px-gutter-md py-gutter-xs font-mono text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary/90"
            >
              {ui.visit[locale]} {hostname(project.url)}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
