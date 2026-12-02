import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getStripMentions, type PressMention } from "@/lib/press-mentions";
import CoverLightbox from "./CoverLightbox";

const linkClasses =
  "group flex w-full max-w-[120px] flex-col items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

// Logo box component.
const Logo = ({ mention, kind }: { mention: PressMention; kind: string }) => (
  <>
    <span className="relative block h-8 w-full">
      <Image
        src={mention.logo.src}
        alt={mention.publication}
        fill
        unoptimized
        sizes="120px"
        className="object-contain opacity-50 grayscale transition-opacity group-hover:opacity-90 dark:opacity-40 dark:invert dark:group-hover:opacity-80"
      />
    </span>
    <span className="flex flex-col items-center text-xs text-body-color/80 transition-colors group-hover:text-body-color dark:text-body-color-dark/70 dark:group-hover:text-body-color-dark">
      <span aria-hidden className="mb-1.5 block h-px w-5 bg-current opacity-50" />
      {kind}
    </span>
  </>
);

/**
 * "Featured in" strip under the homepage hero: publications that covered AliasVault,
 * listed in src/lib/press-mentions.ts.
 */
const FeaturedIn = async ({ locale }: { locale: string }) => {
  const mentions = getStripMentions(locale);
  if (mentions.length === 0) return null;
  const t = await getTranslations({ locale, namespace: "featuredIn" });

  return (
    <section aria-labelledby="featured-in-title" className="pt-12 md:pt-0">
      <div className="container">
        <h2
          id="featured-in-title"
          className="mb-4 text-center text-sm font-medium text-body-color dark:text-body-color-dark sm:mb-5 sm:text-base"
        >
          {locale === "nl" && (
            <Image
              src="/images/flags/nl.svg"
              alt=""
              width={21}
              height={14}
              className="mr-2 inline-block h-3 w-[18px] rounded-[2px] align-[-1px] sm:mr-2.5 sm:h-3.5 sm:w-[21px]"
            />
          )}
          {t("title")}
        </h2>
        <div className="rounded-2xl bg-gray-light px-6 py-6 dark:bg-gray-dark sm:px-10 lg:py-7">
          <ul className="flex w-full flex-wrap items-start justify-center gap-y-6">
            {mentions.map((m) => {
              const title = `${m.publication}: ${m.details}`;
              return (
                <li key={m.publication} className="flex w-1/2 justify-center px-3 sm:w-1/3 lg:w-1/6">
                  {m.image ? (
                    <CoverLightbox image={m.image} publication={m.publication} caption={m.details} pdf={m.pdf} className={linkClasses}>
                      <Logo mention={m} kind={t(`kinds.${m.kind}`)} />
                    </CoverLightbox>
                  ) : m.url ? (
                    <a href={m.url} target="_blank" rel="noopener noreferrer" title={title} className={linkClasses}>
                      <Logo mention={m} kind={t(`kinds.${m.kind}`)} />
                    </a>
                  ) : (
                    <Link href="/press-kit" title={title} className={linkClasses}>
                      <Logo mention={m} kind={t(`kinds.${m.kind}`)} />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FeaturedIn;
