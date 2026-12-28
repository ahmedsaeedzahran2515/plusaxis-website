import { Legal } from "@/components/Legal";
import { definePage } from "@/lib/page";
import "@/styles/pages.css";

const { generateMetadata, Page } = definePage("privacy", (t, locale, page) => <Legal text={t.privacy} locale={locale} page={page} />);
export { generateMetadata };
export default Page;
