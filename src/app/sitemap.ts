export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { profile, projects } from "@/data/portfolio";
import { localizePath } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/projects", "/uses", ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({
    url: new URL(localizePath("en", path), profile.siteUrl).toString(),
    alternates: {
      languages: {
        en: new URL(localizePath("en", path), profile.siteUrl).toString(),
        es: new URL(localizePath("es", path), profile.siteUrl).toString(),
      },
    },
  }));
}
