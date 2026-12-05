"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";
import { resumes, ui, type Locale } from "@/data/portfolio";

interface ResumeMenuProps {
  locale: Locale;
  /** `nav` = compact `curl -O resume.pdf` trigger, `hero` = primary CTA. */
  variant: "nav" | "hero";
}

export function ResumeMenu({ locale, variant }: ResumeMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const trigger =
    variant === "nav"
      ? "inline-flex items-center gap-gutter-xs rounded-base border border-primary bg-primary-container/40 px-gutter-md py-gutter-xs font-mono text-label-lg text-primary transition-colors duration-150 hover:bg-primary-container"
      : "inline-flex items-center justify-center gap-gutter-sm rounded-base bg-primary px-gutter-md py-gutter-sm font-mono text-label-lg text-on-primary transition-colors duration-150 hover:bg-primary/90";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className={trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        {variant === "hero" && <Download className="size-4" aria-hidden="true" />}
        <span>{variant === "nav" ? "curl -O resume.pdf" : ui.downloadCv[locale]}</span>
        <ChevronDown
          className={`size-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={menuId}
          role="menu"
          className={`absolute z-40 mt-gutter-sm min-w-64 animate-toast-in rounded-md border border-outline bg-surface-container p-gutter-xs shadow-xl shadow-black/40 ${
            variant === "nav" ? "right-0" : "left-0"
          }`}
        >
          {resumes.map((resume) => (
            <li key={resume.id} role="none">
              <a
                role="menuitem"
                href={resume.href}
                download
                onClick={() => setOpen(false)}
                className="flex items-center gap-gutter-sm rounded-sm px-gutter-sm py-gutter-sm font-mono text-label-lg text-on-surface transition-colors duration-150 hover:bg-surface-container-high hover:text-primary"
              >
                <FileText className="size-4 text-on-surface-variant" aria-hidden="true" />
                <span className="flex-1">{resume.label[locale]}</span>
                <span className="rounded-sm border border-outline px-gutter-xs text-label-sm text-tertiary">
                  {resume.langs}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
