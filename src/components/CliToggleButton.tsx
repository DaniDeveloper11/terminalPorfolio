"use client";

import { toggleCli } from "@/lib/events";

export function CliToggleButton() {
  return (
    <button
      type="button"
      onClick={toggleCli}
      aria-label="Toggle interactive terminal (shortcut: /)"
      aria-keyshortcuts="/"
      className="hidden items-center gap-gutter-xs rounded-base border border-outline bg-surface-container px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface transition-colors sm:inline-flex duration-150 hover:border-primary hover:text-primary"
    >
      <span className="text-secondary" aria-hidden="true">
        &gt;_
      </span>
      CLI
    </button>
  );
}
