import type { Locale } from "@/data/portfolio";

/** Top-level pages shown in the navbar (locale-neutral paths). */
export const navRoutes = [
  { path: "/about", label: "./about" },
  { path: "/projects", label: "./projects" },
  { path: "/uses", label: "./uses" },
] as const;

/** `/about` → `/about` (en) or `/es/about` (es). */
export function localizePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

/** `/es/projects/x` → `{ locale: "es", path: "/projects/x" }`. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    return { locale: "es", path: pathname.slice(3) || "/" };
  }
  return { locale: "en", path: pathname || "/" };
}

/** `/projects/mandaditoz` → `~/portfolio/projects/mandaditoz` */
export function cwd(path: string): string {
  return path === "/" ? "~/portfolio" : `~/portfolio${path}`;
}
