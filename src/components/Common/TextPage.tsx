import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import TableOfContents from "@/components/Common/TableOfContents";
import type { TocHeading } from "@/lib/lexical";

interface TextPageProps {
  children: ReactNode;
  /** Shows a sticky "On this page" menu with these headings next to the text on large screens. */
  headings?: TocHeading[];
  /** Menu title, for pages whose content is in another language than the site. */
  tocLabel?: string;
}

/** Body of a page that is mostly text, below the `Breadcrumb` header. */
const TextPage = ({ children, headings, tocLabel }: TextPageProps) => {
  const t = useTranslations("help");

  return (
    <section>
      <div className="container flex justify-between gap-12">
        <div className="w-full min-w-0 max-w-4xl">{children}</div>
        {headings && (
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <TableOfContents headings={headings} label={tocLabel ?? t("onThisPage")} />
            </div>
          </aside>
        )}
      </div>
    </section>
  );
};

export default TextPage;
