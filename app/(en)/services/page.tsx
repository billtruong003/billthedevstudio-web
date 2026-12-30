import { ServicesPage } from "@/components/pages";
import { COPY } from "@/content/copy";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/services/", COPY.en.pages.services.title, COPY.en.pages.services.meta);
export default function Page() {
  return <ServicesPage locale="en" />;
}
