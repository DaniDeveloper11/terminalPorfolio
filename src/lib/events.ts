/**
 * Tiny window-event bus so isolated client islands (navbar button, CLI,
 * project dialogs) can talk without a shared React context/provider —
 * which would force the whole page tree to become a client boundary.
 */
export const CLI_TOGGLE_EVENT = "portfolio:cli-toggle";
export const CLI_OPEN_EVENT = "portfolio:cli-open";
export const PROJECT_OPEN_EVENT = "portfolio:project-open";

export type ProjectOpenDetail = { slug: string };

export function toggleCli(): void {
  window.dispatchEvent(new Event(CLI_TOGGLE_EVENT));
}

export function openCli(): void {
  window.dispatchEvent(new Event(CLI_OPEN_EVENT));
}

export function openProject(slug: string): void {
  window.dispatchEvent(
    new CustomEvent<ProjectOpenDetail>(PROJECT_OPEN_EVENT, { detail: { slug } }),
  );
}

/** True when the current page renders a modal for this project (home page). */
export function hasProjectDialog(slug: string): boolean {
  return document.querySelector(`dialog[data-project="${CSS.escape(slug)}"]`) !== null;
}
