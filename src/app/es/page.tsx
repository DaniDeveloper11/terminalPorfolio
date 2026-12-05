import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import { profile } from "@/data/portfolio";
import { socialMetadata } from "@/lib/seo";

const title = `${profile.name} — ${profile.role.es}`;
const description =
  "Ingeniero Full Stack & Frontend en Guadalajara, MX. Enfocado en rendimiento: -50% de JS, LCP de 4s a <2s y más de 476 negocios en producción.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/es", languages: { en: "/", es: "/es" } },
  ...socialMetadata("es", "/es", title, description),
};

export default function SpanishHomePage() {
  return <Portfolio locale="es" />;
}
