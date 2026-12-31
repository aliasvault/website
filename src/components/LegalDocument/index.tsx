import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { getTranslations } from "next-intl/server";
import type { ComponentProps } from "react";
import AnchorHeading from "@/components/Common/AnchorHeading";
import TextPage from "@/components/Common/TextPage";
import { Link } from "@/i18n/navigation";
import { extractHeadings, headingId } from "@/lib/lexical";
import type { ContentPage } from "@/lib/pages";

const contentClassName = "body-text leading-7 [&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-black [&_h2]:dark:text-white [&_h2]:sm:text-2xl [&_h2]:lg:text-xl [&_h2]:xl:text-2xl [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-black [&_h3]:dark:text-white [&_li]:ml-6 [&_li]:list-disc [&_p+p]:mt-4 [&_p+ul]:mt-4 [&_strong]:font-semibold [&_strong]:text-black [&_strong]:dark:text-white [&_ul+p]:mt-4 [&_ul]:space-y-2 [&>h2:first-child]:mt-0";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function nodeText(node: any): string {
  if (typeof node?.text === "string") return node.text;
  if (Array.isArray(node?.children)) return node.children.map(nodeText).join("");
  return "";
}

/** Anchor id without the section number, so links survive renumbering (e.g. "6. Fair Use Policy" -> "fair-use-policy"). */
function sectionId(text: string): string {
  return headingId(text.replace(/^\d+\.\s*/, ""));
}

function LegalLink({ href = "", newTab = false, ...props }: ComponentProps<"a"> & { newTab?: boolean }) {
  // Site links get the locale prefix, external links open in a new tab.
  if (href.startsWith("/")) return <Link href={href} className="text-link" {...(newTab ? { target: "_blank" } : {})} {...props} />;
  const external = newTab || href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} className="text-link" {...external} {...props} />;
}

const converters =
  (linkable: boolean): JSXConvertersFunction =>
  ({ defaultConverters }) => ({
    ...defaultConverters,
    link: ({ node, nodesToJSX }) => (
      <LegalLink href={node.fields.url ?? ""} newTab={Boolean(node.fields.newTab)}>
        {nodesToJSX({ nodes: node.children })}
      </LegalLink>
    ),
    table: ({ node, nodesToJSX }) => (
      <div className="my-4 overflow-x-auto">
        <table className="border-collapse">
          <tbody>{nodesToJSX({ nodes: node.children })}</tbody>
        </table>
      </div>
    ),
    tablerow: ({ node, nodesToJSX }) => <tr>{nodesToJSX({ nodes: node.children })}</tr>,
    tablecell: ({ node, nodesToJSX }) => {
      const Cell = node.headerState ? "th" : "td";
      const header = node.headerState ? "bg-gray-100 text-left font-semibold text-black dark:bg-gray-800 dark:text-white" : "";
      return <Cell className={`border border-gray-300 px-4 py-2 align-top dark:border-gray-700 ${header}`}>{nodesToJSX({ nodes: node.children })}</Cell>;
    },
    heading: ({ node, nodesToJSX }) => {
      const children = nodesToJSX({ nodes: node.children });
      if (linkable && (node.tag === "h2" || node.tag === "h3")) {
        return <AnchorHeading as={node.tag} id={sectionId(nodeText(node))}>{children}</AnchorHeading>;
      }
      const Tag = node.tag;
      return <Tag>{children}</Tag>;
    },
  });

interface LegalDocumentProps {
  page: ContentPage;
  locale: string;
  /** Give section headings an anchor id and a copy-link button. */
  linkableHeadings?: boolean;
  /** Show the "On this page" menu; needs `linkableHeadings`. */
  showToc?: boolean;
}

/** Renders a legal page from the CMS (see src/lib/pages) as a styled page section. */
const LegalDocument = async ({ page, locale, linkableHeadings: linkable = false, showToc = false }: LegalDocumentProps) => {
  const t = await getTranslations({ locale });
  const headings = showToc
    ? extractHeadings(page.content)
        .filter(({ level }) => level === 2)
        .map((heading) => ({ ...heading, id: sectionId(heading.text) }))
    : undefined;

  return (
    <TextPage headings={headings}>
      {page.lastUpdated ? (
        <p className="body-text mb-8">
          {t("common.lastUpdated")}: {page.lastUpdated}
        </p>
      ) : null}
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <RichText data={page.content as any} converters={converters(linkable)} className={contentClassName} />
    </TextPage>
  );
};

export default LegalDocument;
