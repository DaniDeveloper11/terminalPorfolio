import { UsesPage } from "@/views/UsesPage";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("en", "uses");

export default function Page() {
  return <UsesPage locale="en" />;
}
