import { ServicePage } from "@/components/ServicePage";
import { definePage } from "@/lib/page";
import "@/styles/art.css";
import "@/styles/service.css";

const { generateMetadata, Page } = definePage("mobile", (_, locale) => <ServicePage locale={locale} of="mobile" />);
export { generateMetadata };
export default Page;
