import { SiteShell } from "@/components/SiteShell";

export default function Layout({ children }: LayoutProps<"/">) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
