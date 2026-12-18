import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps, ReactNode } from "react";
import AnchorHeading from "@/components/Common/AnchorHeading";
import { Link } from "@/i18n/navigation";
import { getLegalMarkdown, type LegalDocument as LegalDocumentType } from "@/lib/legal";
import { headingId } from "@/lib/lexical";

const linkClassName = "text-primary hover:underline";

/** Anchor id without the section number, so links survive renumbering (e.g. "6. Fair Use Policy" -> "fair-use-policy"). */
function sectionId(children: ReactNode): string {
  return headingId(String(children).replace(/^\d+\.\s*/, ""));
}

function LegalLink({ href = "", ...props }: ComponentProps<"a">) {
  // Site links get the locale prefix, external links open in a new tab.
  if (href.startsWith("/")) return <Link href={href} className={linkClassName} {...props} />;
  const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} className={linkClassName} {...external} {...props} />;
}

const linkableHeadings = {
  h2: ({ children }: ComponentProps<"h2">) => (
    <AnchorHeading as="h2" id={sectionId(children)}>{children}</AnchorHeading>
  ),
  h3: ({ children }: ComponentProps<"h3">) => (
    <AnchorHeading as="h3" id={sectionId(children)}>{children}</AnchorHeading>
  ),
};

/**
 * Renders a legal document (see src/lib/legal) as a styled page section. With `linkableHeadings`, section headings get
 * an anchor id and a copy-link button.
 */
const LegalDocument = ({ doc, linkableHeadings: linkable = false }: { doc: LegalDocumentType; linkableHeadings?: boolean }) => (
  <section className="pt-9 pb-16 md:pb-20 lg:pb-28">
    <div className="container">
      <p className="mb-8 text-base font-medium leading-relaxed text-body-color dark:text-body-color-dark">
        Last updated: {doc.lastUpdated}
      </p>
      <div className="text-base font-medium leading-relaxed text-body-color dark:text-body-color-dark [&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-black [&_h2]:dark:text-white [&_h2]:sm:text-2xl [&_h2]:lg:text-xl [&_h2]:xl:text-2xl [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-black [&_h3]:dark:text-white [&_li]:ml-6 [&_li]:list-disc [&_p+p]:mt-4 [&_p+ul]:mt-4 [&_strong]:font-semibold [&_strong]:text-black [&_strong]:dark:text-white [&_ul+p]:mt-4 [&_ul]:space-y-2 [&>h2:first-child]:mt-0">
        <MDXRemote
          source={getLegalMarkdown(doc)}
          options={{ mdxOptions: { format: "md" } }}
          components={{ a: LegalLink, ...(linkable ? linkableHeadings : {}) }}
        />
      </div>
    </div>
  </section>
);

export default LegalDocument;
