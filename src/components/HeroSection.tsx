import { ArrowUpRight } from "lucide-react";
import { metrics, profile, type Locale } from "@/data/portfolio";
import { CliLauncher } from "./CliLauncher";
import { CopyEmailButton } from "./CopyEmailButton";
import { ResumeMenu } from "./ResumeMenu";
import { ghostButton } from "./ui";

export function HeroSection({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="hero-heading" className="flex flex-col items-start gap-gutter-lg">
      <p
        role="status"
        className="inline-flex items-center gap-gutter-sm rounded-full border border-secondary/30 bg-secondary-container px-gutter-md py-gutter-xs font-mono text-label-sm text-secondary"
      >
        <span className="inline-block size-2 shrink-0 animate-pulse rounded-full bg-secondary" aria-hidden="true" />
        {profile.status[locale]}
      </p>

      <CliLauncher locale={locale} />

      <div className="flex flex-col gap-gutter-sm">
        <h1
          id="hero-heading"
          className="text-balance font-sans text-display-sm text-on-surface md:text-display-lg"
        >
          {profile.name}
        </h1>
        <p className="font-mono text-title-md text-primary md:text-headline-lg">{profile.role[locale]}</p>
        <p className="max-w-prose text-pretty pt-gutter-xs text-body-lg text-on-surface-variant">
          {profile.bio[locale]}
        </p>
      </div>

      <ul className="flex flex-wrap items-center gap-gutter-sm" aria-label="Key metrics">
        {metrics.map((metric) => (
          <li
            key={metric.tag}
            className="inline-flex items-center gap-gutter-xs rounded-sm border border-outline bg-surface-container px-gutter-md py-gutter-xs font-mono text-label-sm tabular-nums"
          >
            <span className="text-secondary">{metric.tag}</span>
            <span className="text-on-surface">{metric.label[locale]}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
        <ResumeMenu locale={locale} variant="hero" />
        {profile.socials.map((social) => (
          <a
            key={social.href}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={ghostButton}
            aria-label={`${social.label}: ${social.display}`}
          >
            <span>{social.label}</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ))}
        <CopyEmailButton email={profile.email} locale={locale} />
      </div>
    </section>
  );
}
