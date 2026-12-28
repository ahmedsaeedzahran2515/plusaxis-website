import { Legal } from "@/components/Legal";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("terms", (t, locale, page) => <Legal text={t.terms} locale={locale} page={page} />);
export { generateMetadata };
export default Page;
