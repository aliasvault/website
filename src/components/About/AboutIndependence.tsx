import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Card from "@/components/Common/Card";

const ITEMS = ["owned", "funded", "history", "security"] as const;

/** Target of the `<link>` tag in an item's text. */
const LINKS: Partial<Record<(typeof ITEMS)[number], string>> = {
  funded: "/roadmap",
  security: "/responsible-disclosure",
};

/** Ownership, funding, history and security facts. */
const AboutIndependence = () => {
  const t = useTranslations("about.independence");

  return (
    <section id="independence" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <h2 className="mb-4 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">{t("title")}</h2>
          <p className="text-base !leading-relaxed text-body-color dark:text-body-color-dark md:text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, index) => (
            <Card key={item} padding="md">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{index + 1}</span>
              <h3 className="mb-2 text-lg font-bold text-black dark:text-white">{t(`items.${item}.title`)}</h3>
              <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                {t.rich(`items.${item}.text`, {
                  link: (chunks: ReactNode) => (
                    <Link href={LINKS[item] ?? "#"} className="text-primary hover:underline">
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutIndependence;
