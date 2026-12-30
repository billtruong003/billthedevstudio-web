import { ServicesPage } from "@/components/pages";
import { COPY } from "@/content/copy";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("vi", "/services/", COPY.vi.pages.services.title, COPY.vi.pages.services.meta);
export default function Page() {
  return <ServicesPage locale="vi" />;
}
