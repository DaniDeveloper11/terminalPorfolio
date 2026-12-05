"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import {
  cliCommands,
  experience,
  profile,
  projects,
  resumes,
  stack,
  ui,
  type Locale,
  type Tone,
} from "@/data/portfolio";
import { usePathname, useRouter } from "next/navigation";
import { CLI_OPEN_EVENT, CLI_TOGGLE_EVENT, hasProjectDialog, openProject } from "@/lib/events";
import { cwd, localizePath, navRoutes, splitLocale } from "@/lib/routes";

type Entry = { id: number; command?: string; output: ReactNode };

const toneText: Record<Tone, string> = {
  success: "text-secondary",
  warning: "text-tertiary",
  info: "text-primary",
  muted: "text-on-surface-variant",
};

const quickCommands = ["help", "projects", "stack", "clear"] as const;

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

/**
 * Interactive terminal: a bottom-docked drawer (as in the Stitch design),
 * mounted once in SiteShell so its history survives client navigations.
 * No work happens until the user interacts, so it never blocks load.
 *
 * Shortcuts: `/` focuses the prompt, `Esc` blurs/closes, `Ctrl/⌘ + \`` toggles.
 */
export function InteractiveCli({ locale }: { locale: Locale }) {
  const router = useRouter();
  const { path: currentPath } = splitLocale(usePathname());
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const nextId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    inputRef.current?.blur();
    setOpen(false);
  }, []);

  /* ----------------------------- global shortcuts ---------------------------- */
  useEffect(() => {
    const onToggle = () => setOpen((v) => !v);
    const onOpen = () => {
      setOpen(true);
      inputRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !isTypingTarget(e.target) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      } else if (e.key === "`" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener(CLI_TOGGLE_EVENT, onToggle);
    window.addEventListener(CLI_OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(CLI_TOGGLE_EVENT, onToggle);
      window.removeEventListener(CLI_OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  /* -------------------------------- commands -------------------------------- */
  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim().replace(/\s+/g, " ");
      if (!command) return;
      const lower = command.toLowerCase();

      history.current = [command, ...history.current].slice(0, 50);
      historyIndex.current = -1;

      if (lower === "clear" || lower === "cls") {
        setEntries([]);
        return;
      }

      const push = (output: ReactNode) =>
        setEntries((prev) => [...prev, { id: nextId.current++, command, output }]);

      if (lower === "help") {
        push(
          <dl className="grid grid-cols-[max-content_1fr] gap-x-gutter-md gap-y-0.5">
            {cliCommands.map((c) => (
              <div key={c.name} className="contents">
                <dt className="text-tertiary">{c.name}</dt>
                <dd className="text-on-surface-variant">{c.description[locale]}</dd>
              </div>
            ))}
          </dl>,
        );
        return;
      }

      if (lower === "whoami") {
        push(
          <p className="text-on-surface">
            {profile.name} — {profile.role[locale]} • {profile.location[locale]} •{" "}
            <span className="text-secondary">{profile.status[locale]}</span>
          </p>,
        );
        return;
      }

      if (["projects", "ls", "ls projects", "ls -la", "ls -la ./projects"].includes(lower)) {
        push(
          <ul className="flex flex-col gap-gutter-xs">
            {projects.map((p) => (
              <li key={p.slug}>
                <span className={toneText[p.tone]}>{p.badge}</span>{" "}
                <span className="text-on-surface">
                  {p.index}. {p.title}
                </span>{" "}
                <button
                  type="button"
                  onClick={() => openProject(p.slug)}
                  className="text-on-surface-variant underline decoration-dotted underline-offset-2 hover:text-primary"
                >
                  open {p.slug}
                </button>
              </li>
            ))}
          </ul>,
        );
        return;
      }

      const openMatch = /^(?:open|cat) (?:\.\/projects\/)?([a-z0-9-]+?)(?:\.md)?$/.exec(lower);
      if (openMatch) {
        const project = projects.find((p) => p.slug === openMatch[1]);
        if (project) {
          push(<p className="text-secondary">[OK] Opening ~/projects/{project.slug}.md...</p>);
          if (hasProjectDialog(project.slug)) {
            openProject(project.slug);
          } else {
            setOpen(false);
            router.push(localizePath(locale, `/projects/${project.slug}`));
          }
          return;
        }
        if (openMatch[1] !== "stack") {
          push(
            <p className="text-tertiary">
              No such project: {openMatch[1]}. Try: {projects.map((p) => p.slug).join(", ")}
            </p>,
          );
          return;
        }
      }

      if (lower === "pwd") {
        push(<p className="text-on-surface">{cwd(currentPath)}</p>);
        return;
      }

      const cdMatch = /^cd(?: (.*))?$/.exec(lower);
      if (cdMatch) {
        const target = (cdMatch[1] ?? "~").replace(/^(\.\/|~\/portfolio\/?|\/)/, "").replace(/\/$/, "");
        let path: string | null = null;
        if (["", "~", "..", "home"].includes(target)) path = "/";
        else {
          const route = navRoutes.find((r) => r.path.slice(1) === target);
          if (route) path = route.path;
          else if (target.startsWith("projects/")) {
            const slug = target.slice("projects/".length);
            if (projects.some((p) => p.slug === slug)) path = `/projects/${slug}`;
          }
        }
        if (!path) {
          push(
            <p className="text-tertiary">
              cd: no such file or directory: {cdMatch[1]}. Try: {navRoutes.map((r) => r.path.slice(1)).join(", ")}, ~
            </p>,
          );
          return;
        }
        push(<p className="text-secondary">[OK] {cwd(path)}</p>);
        setOpen(false);
        router.push(localizePath(locale, path));
        return;
      }

      if (["experience", "git log", "git log --stat ./career"].includes(lower)) {
        push(
          <ul className="flex flex-col gap-gutter-xs">
            {experience.map((job, i) => (
              <li key={job.company} className="text-on-surface-variant">
                <span className={toneText[job.tone]}>{i === 0 ? "* HEAD" : "*"}</span>{" "}
                <span className="text-on-surface">{job.company}</span> — {job.role[locale]} ({job.period[locale]})
              </li>
            ))}
          </ul>,
        );
        return;
      }

      if (["stack", "cat stack.json"].includes(lower)) {
        push(
          <pre className="whitespace-pre-wrap text-on-surface-variant">
            {"{\n"}
            {stack.map((group, gi) => (
              <span key={group.key}>
                {"  "}
                <span className="text-primary">&quot;{group.key}&quot;</span>: [
                <span className="text-tertiary">{group.items.map((i) => `"${i}"`).join(", ")}</span>]
                {gi < stack.length - 1 ? ",\n" : "\n"}
              </span>
            ))}
            {"}"}
          </pre>,
        );
        return;
      }

      if (lower === "contact") {
        push(
          <ul className="flex flex-col gap-0.5">
            <li>
              <span className="text-on-surface-variant">email: </span>
              <a href={`mailto:${profile.email}`} className="text-primary hover:underline">
                {profile.email}
              </a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.href}>
                <span className="text-on-surface-variant">{s.label.toLowerCase()}: </span>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  {s.display}
                </a>
              </li>
            ))}
          </ul>,
        );
        return;
      }

      if (lower === "sudo hire-daniel" || lower === "sudo hire daniel") {
        push(
          <div className="flex flex-col gap-0.5">
            <p className="text-on-surface-variant">[sudo] password for recruiter: ********</p>
            <p className="text-secondary">[OK] Access granted. Initiating hiring sequence...</p>
            <p className="text-on-surface">
              → Send an offer to{" "}
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
                className="text-primary hover:underline"
              >
                {profile.email}
              </a>
            </p>
            <p className="text-on-surface">
              → Resumes:{" "}
              {resumes.map((r, i) => (
                <span key={r.id}>
                  <a href={r.href} download className="text-primary hover:underline">
                    {r.label[locale]} ({r.langs})
                  </a>
                  {i < resumes.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
          </div>,
        );
        return;
      }

      if (lower.startsWith("sudo")) {
        push(<p className="text-tertiary">recruiter is not in the sudoers file. Try: sudo hire-daniel</p>);
        return;
      }

      push(
        <p className="text-tertiary">
          zsh: command not found: {command}. Type <span className="text-primary">help</span> for available
          commands.
        </p>,
      );
    },
    [locale, router, currentPath],
  );

  /* --------------------------------- events --------------------------------- */
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    execute(value);
    setValue("");
  }

  function onInputKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      const list = history.current;
      if (!list.length) return;
      e.preventDefault();
      const next =
        e.key === "ArrowUp"
          ? Math.min(historyIndex.current + 1, list.length - 1)
          : Math.max(historyIndex.current - 1, -1);
      historyIndex.current = next;
      setValue(next === -1 ? "" : list[next]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  }

  /* --------------------------------- render --------------------------------- */
  return (
    <>
      {/* Drawer */}
      <aside
        id="cli-drawer"
        aria-label="Interactive terminal"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 z-40 animate-toast-in border-t border-outline bg-surface shadow-[0_-12px_32px_rgba(0,0,0,0.45)]"
      >
        <div className="mx-auto flex w-full max-w-[1040px] flex-col">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline bg-surface-container px-gutter-lg py-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <div className="hidden items-center gap-gutter-sm sm:flex" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-outline" />
                <span className="size-2.5 rounded-full bg-outline" />
                <span className="size-2.5 rounded-full bg-outline" />
              </div>
              <span className="font-mono text-label-sm text-on-surface-variant">
                {profile.handle}@{profile.host}: <span className="text-on-surface">~/portfolio</span> — zsh
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-xs">
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    execute(cmd);
                    inputRef.current?.focus();
                  }}
                  className="rounded-sm border border-outline bg-surface px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface-variant transition-colors duration-150 hover:border-primary hover:text-primary"
                >
                  {cmd}
                </button>
              ))}
              <button
                type="button"
                onClick={close}
                aria-label="Close terminal"
                className="inline-flex items-center gap-gutter-xs rounded-sm border border-outline bg-surface px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface-variant transition-colors duration-150 hover:border-primary hover:text-primary"
              >
                ESC
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={outputRef}
            role="log"
            aria-live="polite"
            className="flex max-h-56 flex-col gap-gutter-sm overflow-y-auto bg-surface px-gutter-lg py-gutter-md font-mono text-label-sm"
          >
            <p className="text-on-surface-variant">{ui.cliReady[locale]}</p>
            {entries.map((entry) => (
              <div key={entry.id} className="flex flex-col gap-gutter-xs">
                <p>
                  <span className="text-secondary">$</span> <span className="text-primary">{entry.command}</span>
                </p>
                <div className="pl-gutter-md">{entry.output}</div>
              </div>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-gutter-sm border-t border-outline-variant bg-surface-container px-gutter-lg py-gutter-sm"
          >
            <label htmlFor="cli-input" className="font-mono text-label-lg text-secondary">
              <span aria-hidden="true">$</span>
              <span className="sr-only">Terminal command</span>
            </label>
            <input
              ref={inputRef}
              id="cli-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onInputKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder={ui.cliPlaceholder[locale]}
              className="min-w-0 flex-1 bg-transparent font-mono text-label-lg text-on-surface placeholder:text-on-surface-variant focus:outline-none focus-visible:outline-none"
            />
            <button
              type="submit"
              className="rounded-sm bg-primary px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-primary transition-colors duration-150 hover:bg-primary/90"
            >
              {ui.run[locale]}
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
