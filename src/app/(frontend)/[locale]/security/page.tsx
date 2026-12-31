import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Page from "@/components/Common/Page";
import TextPage from "@/components/Common/TextPage";
import { Link } from "@/i18n/navigation";
import { generatePageSEOMetadata } from "@/lib/seo-utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return generatePageSEOMetadata({
    title: t("trustAndSecurity.metadata.title"),
    description: t("trustAndSecurity.metadata.description"),
    path: "/security",
    locale,
  });
}

const SECTIONS = ["encryption", "audit", "infrastructure", "backups"] as const;

const PROVIDERS = [
  { key: "hetzner", locations: ["primary", "backup"] },
  { key: "leaseweb", locations: ["website"] },
  { key: "ovhcloud", locations: ["status"] },
] as const;

const TrustAndSecurityPage = () => {
  const t = useTranslations("trustAndSecurity");
  const headings = SECTIONS.map((id) => ({ id, text: t(`${id}.title`), level: 2 as const }));

  return (
    <Page>
      <Breadcrumb pageName={t("title")} description={t("pageDescription")} />

      <TextPage headings={headings}>
        <div className="space-y-8">
          <div>
            <h2 id="encryption" className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
              {t("encryption.title")}
            </h2>
            <p className="body-text">
              {t("encryption.intro")}
            </p>
            <ul className="body-text mt-4 list-disc space-y-2 pl-6">
              <li>{t("encryption.points.keys")}</li>
              <li>{t("encryption.points.emails")}</li>
              <li>{t("encryption.points.server")}</li>
            </ul>
            <p className="body-text mt-4">
              {t("encryption.docsText")}{" "}
              <a
                href="https://docs.aliasvault.com/architecture/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {t("encryption.docsLinkText")}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 id="audit" className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
              {t("audit.title")}
            </h2>
            <p className="body-text">
              {t("audit.text")}
            </p>
            <p className="body-text mt-4">
              <Link href="/audits" className="text-link">
                {t("audit.linkText")}
              </Link>
            </p>
          </div>

          <div>
            <h2 id="infrastructure" className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
              {t("infrastructure.title")}
            </h2>
            <p className="body-text">
              {t("infrastructure.intro")}
            </p>
            <div className="body-text mt-4 space-y-4">
              {PROVIDERS.map(({ key, locations }) => (
                <div key={key}>
                  <p className="font-semibold text-black dark:text-white">
                    {t(`infrastructure.providers.${key}.name`)}
                  </p>
                  <ul className="mt-2 list-disc space-y-2 pl-6">
                    {locations.map((location) => (
                      <li key={location}>
                        <span className="font-semibold text-black dark:text-white">
                          {t(`infrastructure.providers.${key}.locations.${location}.name`)}
                        </span>
                        {": "}
                        {t(`infrastructure.providers.${key}.locations.${location}.detail`)}
                        {location === "status" && (
                          <>
                            {" "}
                            <a
                              href="https://status.aliasvault.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link"
                            >
                              status.aliasvault.com
                            </a>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="body-text mt-4">
              {t("infrastructure.gdpr")}
            </p>
          </div>

          <div>
            <h2 id="backups" className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
              {t("backups.title")}
            </h2>
            <p className="body-text">
              {t("backups.intro")}
            </p>
            <ul className="body-text mt-4 list-disc space-y-2 pl-6">
              <li>{t("backups.points.frequency")}</li>
              <li>{t("backups.points.encrypted")}</li>
              <li>{t("backups.points.offsite")}</li>
              <li>{t("backups.points.replication")}</li>
            </ul>
            <p className="body-text mt-4">
              {t("backups.statusText")}{" "}
              <a
                href="https://status.aliasvault.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {t("backups.statusLinkText")}
              </a>
              .
            </p>
          </div>
        </div>
      </TextPage>
    </Page>
  );
};

export default TrustAndSecurityPage;
