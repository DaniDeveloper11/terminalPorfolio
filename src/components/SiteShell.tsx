import type { ReactNode } from "react";
import { ui, type Locale } from "@/data/portfolio";
import { TerminalNavbar } from "./TerminalNavbar";
import { Footer } from "./Footer";
import { InteractiveCli } from "./InteractiveCli";

/**
 * Chrome shared by every page of a locale (rendered from a layout, so the
 * navbar and the CLI drawer — including its history — persist across navigations).
 */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div lang={locale} className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md focus:z-[60] focus:rounded-base focus:bg-primary focus:px-gutter-md focus:py-gutter-sm focus:font-mono focus:text-label-lg focus:text-on-primary"
      >
        {ui.skipToContent[locale]}
      </a>
      <TerminalNavbar locale={locale} />
      <main id="main" className="container-page flex-1 py-gutter-xl md:py-section">
        {children}
      </main>
      <Footer locale={locale} />
      <InteractiveCli locale={locale} />
    </div>
  );
}
