import { ArrowUpRight, Mail } from "lucide-react";
import { about, pages, profile, ui, type Locale } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { WindowDots } from "@/components/ui";

const ascii = String.raw` ____  __  __
|  _ \|  \/  |
| | | | |\/| |
| |_| | |  | |
|____/|_|  |_|`;

const palette = [
  "bg-surface-container-high",
  "bg-on-surface-variant",
  "bg-primary",
  "bg-secondary",
  "bg-tertiary",
  "bg-on-surface",
];

export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-section">
      <div className="grid grid-cols-1 gap-y-gutter-xl lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr] lg:gap-x-section lg:gap-y-gutter-xl">
        {/* neofetch card — first on mobile, right column on desktop (Spotlight photo slot) */}
        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="overflow-hidden rounded-md border border-outline bg-surface-container">
            <div className="flex items-center gap-gutter-md border-b border-outline bg-surface px-gutter-md py-gutter-sm">
              <WindowDots size="sm" />
              <span className="font-mono text-label-sm text-on-surface-variant">
                ~ <span className="text-on-surface">neofetch</span>
              </span>
            </div>
            <div className="flex flex-col gap-gutter-md p-gutter-lg font-mono text-label-sm">
              <pre className="leading-tight text-primary" aria-hidden="true">
                {ascii}
              </pre>
              <div>
                <p className="text-label-lg">
                  <span className="text-secondary">{profile.handle}</span>
                  <span className="text-on-surface-variant">@</span>
                  <span className="text-secondary">{profile.host}</span>
                </p>
                <p className="text-on-surface-variant" aria-hidden="true">
                  -----------------
                </p>
              </div>
              <dl className="flex flex-col gap-gutter-xs">
                {about.fetch.map((row) => (
                  <div key={row.key} className="flex gap-gutter-sm">
                    <dt className="w-20 shrink-0 text-primary">{row.key}</dt>
                    <dd className="text-on-surface">{row.value[locale]}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-1 pt-gutter-xs" aria-hidden="true">
                {palette.map((c) => (
                  <span key={c} className={`h-3 w-6 rounded-sm ${c}`} />
                ))}
              </div>
            </div>
          </div>

          <h2 className="mt-gutter-xl font-mono text-label-sm text-on-surface-variant">
            {"// "}
            {ui.connect[locale].toUpperCase()}
          </h2>
          <ul className="mt-gutter-sm flex flex-col border-t border-outline-variant">
            {profile.socials.map((s) => (
              <li key={s.href} className="border-b border-outline-variant">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-gutter-sm py-gutter-sm font-mono text-label-lg text-on-surface transition-colors duration-150 hover:text-primary"
                >
                  <span>
                    <span className="text-on-surface-variant group-hover:text-primary">{s.label.toLowerCase()}: </span>
                    {s.display}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li className="border-b border-outline-variant">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between gap-gutter-sm py-gutter-sm font-mono text-label-lg text-on-surface transition-colors duration-150 hover:text-primary"
              >
                <span>
                  <span className="text-on-surface-variant group-hover:text-primary">email: </span>
                  {ui.emailMe[locale]}
                </span>
                <Mail className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <div className="mt-gutter-md">
            <CopyEmailButton email={profile.email} locale={locale} />
          </div>
        </aside>

        <div className="lg:col-start-1 lg:row-start-1">
          <PageHeader command={pages.about.command} headline={about.headline[locale]} />
        </div>

        <div className="flex max-w-prose flex-col gap-gutter-lg lg:col-start-1 lg:row-start-2">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-pretty text-body-lg text-on-surface-variant">
              {p[locale]}
            </p>
          ))}
        </div>
      </div>

      <ExperienceTimeline locale={locale} />
    </div>
  );
}
