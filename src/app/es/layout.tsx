import { SiteShell } from "@/components/SiteShell";

export default function Layout({ children }: LayoutProps<"/es">) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
