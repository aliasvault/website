import type { ReactNode } from "react";
import { Metadata } from "next";
import { useFormatter, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Divider from "@/components/Common/Divider";
import Page from "@/components/Common/Page";
import TextPage from "@/components/Common/TextPage";
import { Link } from "@/i18n/navigation";
import { AUDITS, auditDate, auditPath } from "@/lib/audits";
import { generatePageSEOMetadata } from "@/lib/seo-utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return generatePageSEOMetadata({
    title: t("securityAudits.metadata.title"),
    description: t("securityAudits.metadata.description"),
    path: "/audits",
    locale,
  });
}

const whitepaperLink = (chunks: ReactNode) => (
  <a href="https://docs.aliasvault.com/security-whitepaper/" target="_blank" rel="noopener noreferrer" className="text-link">
    {chunks}
  </a>
);

const SecurityAuditsPage = () => {
  const t = useTranslations("securityAudits");
  const format = useFormatter();

  return (
    <Page>
      <Breadcrumb pageName={t("title")} description={t("pageDescription")} />

      <TextPage>
        <h2 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl">{t("listTitle")}</h2>
        <p className="body-text">{t("intro.what")}</p>
        <ul className="body-text mt-4 list-disc space-y-2 pl-6">
          {AUDITS.map((audit) => (
            <li key={audit.key}>
              <Link href={auditPath(audit)} className="text-link">
                {t(`items.${audit.key}.title`)}
              </Link>{" "}
              ({format.dateTime(auditDate(audit), { month: "long", year: "numeric", timeZone: "UTC" })}): {t("listDescription")}
            </li>
          ))}
        </ul>

        <Divider className="my-12" />

        <div>
          <h2 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl">{t("intro.title")}</h2>
          <div className="body-text space-y-4">
            <p>{t("intro.explanation")}</p>
            <p>{t("intro.why")}</p>
          </div>
        </div>

        <Divider className="my-12" />

        <div>
          <h2 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl">{t("more.title")}</h2>
          <p className="body-text">{t("more.text")}</p>
          <ul className="body-text mt-4 list-disc space-y-2 pl-6">
            <li>{t.rich("more.items.source", { link: (chunks: ReactNode) => <Link href="/open-source" className="text-link">{chunks}</Link> })}</li>
            <li>{t.rich("more.items.whitepaper", { link: whitepaperLink })}</li>
            <li>
              {t.rich("more.items.disclosure", {
                link: (chunks: ReactNode) => <Link href="/responsible-disclosure" className="text-link">{chunks}</Link>,
              })}
            </li>
          </ul>
        </div>
      </TextPage>
    </Page>
  );
};

export default SecurityAuditsPage;
