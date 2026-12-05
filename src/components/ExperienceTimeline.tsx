import { experience, ui, type Locale } from "@/data/portfolio";
import { SectionHeading, cn, toneDot } from "./ui";

export function ExperienceTimeline({ locale }: { locale: Locale }) {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="flex scroll-mt-20 flex-col gap-gutter-lg">
      <SectionHeading
        id="experience-heading"
        command="git log --stat ./career"
        meta={`${experience.length} ${ui.commits[locale]}`}
      />

      <ol className="ml-gutter-sm flex flex-col gap-gutter-xl border-l border-outline pl-gutter-lg">
        {experience.map((job, i) => (
          <li key={job.company} className="relative flex flex-col gap-gutter-xs">
            <span
              className={cn(
                "absolute -left-[29px] top-1.5 size-2.5 rounded-full ring-4 ring-surface",
                toneDot[job.tone],
              )}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
              <h3 className="text-headline-md text-on-surface">
                {job.company} — {job.role[locale]}
              </h3>
              <span
                className={cn(
                  "font-mono text-label-sm tabular-nums",
                  i === 0 ? "text-secondary" : "text-on-surface-variant",
                )}
              >
                {job.period[locale]} • {job.location[locale]}
              </span>
            </div>
            <p className="max-w-prose text-pretty text-body-md text-on-surface-variant">{job.summary[locale]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
