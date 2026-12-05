"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { locales, ui, type Locale } from "@/data/portfolio";
import { cwd, localizePath, navRoutes, splitLocale } from "@/lib/routes";

/** Small client islands for the navbar that depend on the current pathname. */

function useRoute() {
  return splitLocale(usePathname());
}

function isActive(current: string, target: string): boolean {
  return current === target || current.startsWith(`${target}/`);
}

export function NavCwd({ handle, host }: { handle: string; host: string }) {
  const { locale, path } = useRoute();
  return (
    <Link
      href={localizePath(locale, "/")}
      className="min-w-0 truncate font-mono text-label-lg text-on-surface-variant transition-colors duration-150 hover:text-on-surface"
    >
      {handle}@{host}: <span className="text-on-surface">{cwd(path)}</span>
    </Link>
  );
}

export function NavLinks() {
  const { locale, path } = useRoute();
  return (
    <ul className="hidden items-center gap-gutter-md md:flex">
      {navRoutes.map((route) => {
        const active = isActive(path, route.path);
        return (
          <li key={route.path}>
            <Link
              href={localizePath(locale, route.path)}
              aria-current={active ? "page" : undefined}
              className={`font-mono text-label-lg transition-colors duration-150 hover:text-primary ${
                active ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              {route.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileMenu() {
  const { locale, path } = useRoute();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close whenever the route changes.
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex items-center gap-gutter-xs rounded-base border border-outline bg-surface-container px-gutter-sm py-gutter-xs font-mono text-label-sm text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
      >
        {open ? <X className="size-3.5" aria-hidden="true" /> : <Menu className="size-3.5" aria-hidden="true" />}
        {ui.menu[locale]}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Pages"
          className="absolute left-0 z-40 mt-gutter-sm min-w-56 animate-toast-in rounded-md border border-outline bg-surface-container p-gutter-xs shadow-xl shadow-black/40"
        >
          <ul>
            {[{ path: "/", label: "~/" }, ...navRoutes].map((route) => {
              const active = route.path === "/" ? path === "/" : isActive(path, route.path);
              return (
                <li key={route.path}>
                  <Link
                    href={localizePath(locale, route.path)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-gutter-sm rounded-sm px-gutter-sm py-gutter-sm font-mono text-label-lg transition-colors duration-150 hover:bg-surface-container-high ${
                      active ? "text-primary" : "text-on-surface"
                    }`}
                  >
                    <span className="text-secondary" aria-hidden="true">
                      $
                    </span>
                    cd {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}

export function LangToggle() {
  const { locale: current, path } = useRoute();
  return (
    <div
      className="inline-flex items-center rounded-base border border-outline bg-surface-container p-gutter-xs"
      role="group"
      aria-label="Language"
    >
      {locales.map((code: Locale) => {
        const active = code === current;
        return (
          <Link
            key={code}
            href={localizePath(code, path)}
            hrefLang={code}
            aria-current={active ? "true" : undefined}
            className={`rounded-sm px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase transition-colors duration-150 ${
              active ? "bg-surface-container-high text-on-surface" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {code}
          </Link>
        );
      })}
    </div>
  );
}
