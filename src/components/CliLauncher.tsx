"use client";

import { ui, type Locale } from "@/data/portfolio";
import { openCli } from "@/lib/events";

/** Hero prompt bar that opens the CLI drawer (rendered once in SiteShell). */
export function CliLauncher({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      onClick={openCli}
      aria-label="Open interactive terminal"
      aria-keyshortcuts="/"
      aria-controls="cli-drawer"
      className="flex w-full max-w-md items-center justify-between gap-gutter-sm rounded-base border border-outline bg-surface-container px-gutter-md py-gutter-sm text-left transition-colors duration-150 hover:border-primary"
    >
      <span className="flex items-center gap-gutter-sm font-mono text-label-lg">
        <span className="text-secondary" aria-hidden="true">
          $
        </span>
        <span className="text-primary">whoami</span>
        <span className="inline-block h-4 w-2 animate-cursor-blink bg-primary" aria-hidden="true" />
      </span>
      <span className="font-mono text-label-sm text-on-surface-variant">{ui.cliHint[locale]}</span>
    </button>
  );
}
