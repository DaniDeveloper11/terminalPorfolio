import { profile, ui, type Locale } from "@/data/portfolio";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-outline bg-surface">
      <div className="container-page flex flex-wrap items-center justify-between gap-gutter-md py-gutter-lg font-mono text-label-sm text-on-surface-variant">
        <p>
          <span className="text-secondary" aria-hidden="true">
            ${" "}
          </span>
          exit 0 • {ui.builtBy[locale]} {profile.name}
        </p>
        <p className="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs">
          <span>{profile.location[locale]}</span>
          <span aria-hidden="true">•</span>
          <a href={`mailto:${profile.email}`} className="text-primary hover:underline">
            {profile.email}
          </a>
          {profile.socials.map((s) => (
            <span key={s.href} className="contents">
              <span aria-hidden="true">•</span>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
