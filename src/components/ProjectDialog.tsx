"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { PROJECT_OPEN_EVENT, openProject, type ProjectOpenDetail } from "@/lib/events";

interface ProjectCardShellProps {
  slug: string;
  /** id of the card title (for the <article>). */
  titleId: string;
  /** id of the title inside the modal (for the <dialog>). */
  dialogTitleId: string;
  className?: string;
  /** Server-rendered card content. */
  children: ReactNode;
  /** Server-rendered modal content. Close buttons use `<form method="dialog">`. */
  detail: ReactNode;
}

/**
 * Clickable project card + native <dialog>. Clicking anywhere on the card opens
 * the modal, except on its own links/buttons or while selecting text. Focus
 * trap, Esc-to-close and top-layer rendering come from the platform.
 */
export function ProjectCardShell({
  slug,
  titleId,
  dialogTitleId,
  className,
  children,
  detail,
}: ProjectCardShellProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { detail } = e as CustomEvent<ProjectOpenDetail>;
      if (detail.slug === slug && !ref.current?.open) ref.current?.showModal();
    };
    window.addEventListener(PROJECT_OPEN_EVENT, onOpen);
    const dialog = ref.current;
    return () => {
      window.removeEventListener(PROJECT_OPEN_EVENT, onOpen);
      // Next keeps visited routes alive but hidden (<Activity>), which runs effect
      // cleanups — close here so an open dialog never keeps the scroll lock.
      dialog?.close();
    };
  }, [slug]);

  function onCardClick(e: MouseEvent<HTMLElement>) {
    const target = e.target as HTMLElement;
    // Ignore clicks on interactive children and anything inside the open dialog.
    if (target.closest("a, button, dialog")) return;
    // Don't hijack text selection.
    if (window.getSelection()?.toString()) return;
    ref.current?.showModal();
  }

  return (
    <article aria-labelledby={titleId} onClick={onCardClick} className={className}>
      {children}
      <dialog
        ref={ref}
        data-project={slug}
        aria-labelledby={dialogTitleId}
        // Close when the backdrop (the dialog element itself) is clicked.
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-3xl cursor-auto rounded-md border border-outline bg-surface-container p-0 text-on-surface open:animate-toast-in"
      >
        {detail}
      </dialog>
    </article>
  );
}

/** Keyboard-accessible trigger shown in the card header (`$ cat <slug>.md`). */
export function ProjectDialogTrigger({ slug }: { slug: string }) {
  return (
    <button
      type="button"
      onClick={() => openProject(slug)}
      aria-haspopup="dialog"
      className="inline-flex items-center gap-gutter-xs rounded-base border border-outline bg-surface px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
    >
      <span className="text-secondary" aria-hidden="true">
        $
      </span>
      cat {slug}.md
    </button>
  );
}
