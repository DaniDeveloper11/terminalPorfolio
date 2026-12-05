import { UsesPage } from "@/views/UsesPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("es", "uses");

export default function Page() {
  return <UsesPage locale="es" />;
}
