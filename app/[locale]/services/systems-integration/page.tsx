import { ServicePage } from "@/components/ServicePage";
import { definePage } from "@/lib/page";
import "@/styles/art.css";
import "@/styles/service.css";

const { generateMetadata, Page } = definePage("integration", (_, locale) => <ServicePage locale={locale} of="integration" />);
export { generateMetadata };
export default Page;
