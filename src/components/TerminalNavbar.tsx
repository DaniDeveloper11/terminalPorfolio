import { profile, type Locale } from "@/data/portfolio";
import { WindowDots } from "./ui";
import { ResumeMenu } from "./ResumeMenu";
import { CliToggleButton } from "./CliToggleButton";
import { LangToggle, MobileMenu, NavCwd, NavLinks } from "./NavClient";

export function TerminalNavbar({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-surface/80 backdrop-blur-md supports-[backdrop-filter]:bg-surface/70">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-gutter-md gap-y-gutter-sm py-gutter-md md:flex-nowrap">
        <div className="flex min-w-0 items-center gap-gutter-md">
          <WindowDots className="hidden sm:flex" />
          <NavCwd handle={profile.handle} host={profile.host} />
          <span
            className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-secondary/30 bg-secondary-container"
            title="status: online"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-secondary" aria-hidden="true" />
            <span className="sr-only">status: online</span>
          </span>
        </div>

        <nav className="flex shrink-0 items-center gap-gutter-sm sm:gap-gutter-md" aria-label="Primary">
          <MobileMenu />
          <NavLinks />
          <CliToggleButton />
          <ResumeMenu locale={locale} variant="nav" />
          <LangToggle />
        </nav>
      </div>
    </header>
  );
}
