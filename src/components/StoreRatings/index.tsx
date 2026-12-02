import { getFormatter, getTranslations } from "next-intl/server";
import Card from "@/components/Common/Card";
import SectionTitle from "@/components/Common/SectionTitle";
import Stars from "@/components/Common/Stars";
import type { StoreRatings as StoreRatingsData } from "@/lib/store-ratings";
import { USAGE_STATS, USAGE_STATS_AS_OF } from "@/lib/usage-stats";

const USAGE_KEYS = ["cloudRegistrations", "emailAliasesCreated", "selfHostedDownloads"] as const;

const figureClasses = "text-3xl font-bold leading-none tracking-tight text-black dark:text-white sm:text-4xl";
const labelClasses = "mt-3 text-sm text-body-color dark:text-body-color-dark sm:text-base";
const tileClasses = "flex flex-col-reverse items-center justify-center p-5 text-center sm:p-6";

/**
 * Homepage store ratings and usage stats.
 */
const StoreRatings = async ({ locale, ratings }: { locale: string; ratings: StoreRatingsData }) => {
  const t = await getTranslations({ locale, namespace: "storeRatings" });
  const format = await getFormatter({ locale });
  const average = format.number(ratings.average, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const asOf = format.dateTime(new Date(`${USAGE_STATS_AS_OF}-15T12:00:00Z`), { month: "long", year: "numeric" });

  return (
    <section id="ratings" className="scroll-mt-24 pb-8 pt-24 md:pb-12 md:pt-28 lg:pb-16 lg:pt-36">
      <div className="container">
        <SectionTitle title={t("title")} paragraph={t("description")} width="680px" center mb="48px" />

        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          <Card padding="none" className={tileClasses}>
            <dt className={labelClasses}>{t("averageLabel", { count: ratings.count })}</dt>
            <dd className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2">
              <span className={figureClasses}>{average}</span>
              <Stars value={ratings.average} className="h-4 w-4 sm:h-5 sm:w-5" label={t("starsLabel", { average })} />
            </dd>
          </Card>
          {USAGE_KEYS.map((key) => (
            <Card key={key} padding="none" className={tileClasses}>
              <dt className={labelClasses}>{t(`usage.${key}`)}</dt>
              <dd className={figureClasses}>{USAGE_STATS[key]}</dd>
            </Card>
          ))}
        </dl>

        <p className="mt-4 text-center text-sm text-body-color dark:text-body-color-dark">
          {t("footnote", { month: asOf })}
        </p>
      </div>
    </section>
  );
};

export default StoreRatings;
