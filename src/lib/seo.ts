import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, profile, projects, type Locale } from "@/data/portfolio";
import { localizePath } from "./routes";

export const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_MX" };

/**
 * Social preview image (public/og/daniel-montes.jpg). 1200×630 JPEG < 300 KB so
 * WhatsApp, LinkedIn, X and Slack all render the large card. Resolved to an
 * absolute URL through `metadataBase` in the root layout.
 */
export const ogImage = {
  url: "/og/daniel-montes.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "daniel@montes-dev — Daniel Montes, Full Stack & Frontend Engineer",
};

/**
 * Child `openGraph`/`twitter` objects replace the parent's entirely, so every
 * page spreads these to keep the image, site name and card type.
 */
export function socialMetadata(locale: Locale, url: string, title: string, description: string) {
  return {
    openGraph: {
      type: "website",
      siteName: `${profile.name} Portfolio`,
      url,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locale === "en" ? [ogLocale.es] : [ogLocale.en],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  } satisfies Pick<Metadata, "openGraph" | "twitter">;
}

/** Per-page metadata with canonical + hreflang alternates for both locales. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = localizePath(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: localizePath("en", path), es: localizePath("es", path) },
    },
    ...socialMetadata(locale, url, `${title} | ${profile.name}`, description),
  };
}

export type StaticPage = keyof typeof pages;

export function staticPageMetadata(locale: Locale, page: StaticPage): Metadata {
  const p = pages[page];
  return pageMetadata(locale, `/${page}`, p.title[locale], p.description[locale]);
}

export function getProjectOr404(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}

export function projectStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Trim to ~160 chars on a word boundary (what search & chat previews show). */
function snippet(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—-]+$/, "")}…`;
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProjectOr404(slug);
  return pageMetadata(locale, `/projects/${slug}`, project.title, snippet(project.summary[locale]));
}
