import type { Locale } from "@/data/portfolio";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { TechStackGrid } from "./TechStackGrid";

/** Home page content, shared by `/` (EN) and `/es` (ES). Server component. */
export function Portfolio({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-section">
      <HeroSection locale={locale} />
      <ProjectsSection locale={locale} />
      <ExperienceTimeline locale={locale} />
      <TechStackGrid />
    </div>
  );
}
