import { ProjectsPage } from "@/views/ProjectsPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("es", "projects");

export default function Page() {
  return <ProjectsPage locale="es" />;
}
