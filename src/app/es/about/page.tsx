import { AboutPage } from "@/views/AboutPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("es", "about");

export default function Page() {
  return <AboutPage locale="es" />;
}
