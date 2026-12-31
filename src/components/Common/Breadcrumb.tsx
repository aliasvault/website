import BreadcrumbTrail, { type Crumb } from "@/components/Common/BreadcrumbTrail";
import { GlowOrb } from "@/components/Common/Decor";

/**
 * Page header: title, description and, for pages below another page, a breadcrumb trail.
 * It sets the space to the content, so the first section has no top padding of its own. Start that
 * section with an h2 or a card: plain text would look like a continuation of the description.
 */
const Breadcrumb = ({
  pageName,
  description,
  parents,
}: {
  pageName: string;
  description?: string;
  /** Pages above this one. Omit on main pages, which have no trail. */
  parents?: Crumb[];
}) => (
  <section className="relative z-10 overflow-hidden pt-28 lg:pt-[150px]">
    <div className="container">
      <div className="mb-9 max-w-5xl lg:mb-12">
        {parents && <BreadcrumbTrail items={[...parents, { label: pageName }]} />}
        <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-black dark:text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
          {pageName}
        </h1>
        {description && <p className="body-text mt-4 text-pretty sm:text-lg">{description}</p>}
      </div>
    </div>

    <GlowOrb tone="orange" size="32rem" className="-right-44 -top-60 -z-10 opacity-20 dark:opacity-[0.14]" />
    <GlowOrb tone="gold" size="18rem" className="-left-32 -top-16 -z-10 opacity-[0.10] dark:opacity-[0.08]" />
  </section>
);

export default Breadcrumb;
