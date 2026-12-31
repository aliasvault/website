import type { ReactNode } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { FiGitCommit, FiGithub, FiTag } from "react-icons/fi";
import NewToAliasVault from "@/components/CallToAction/NewToAliasVault";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { buttonClasses } from "@/components/Common/Button";
import Page from "@/components/Common/Page";
import TextPage from "@/components/Common/TextPage";
import FindingsList from "@/components/Security/FindingsList";
import LinkPills from "@/components/Security/LinkPills";
import { Link } from "@/i18n/navigation";
import { auditDate, auditPath, getAudit, releaseUrl } from "@/lib/audits";
import { headingId, type TocHeading } from "@/lib/lexical";
import { generatePageSEOMetadata } from "@/lib/seo-utils";

/** The reports are in English, so the page is too, in every locale. */
const CONTENT_LANGUAGE = "en";

interface AuditPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: AuditPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const audit = getAudit(slug);
  if (!audit) notFound();
  const t = await getTranslations({ locale: CONTENT_LANGUAGE, namespace: "securityAudits" });

  return generatePageSEOMetadata({
    title: t(`items.${audit.key}.title`),
    description: t(`items.${audit.key}.metaDescription`),
    path: auditPath(audit),
    locale,
    ogBadge: t("title"),
    contentLanguage: CONTENT_LANGUAGE,
  });
}

const whitepaperLink = (chunks: ReactNode) => (
  <a href="https://docs.aliasvault.com/security-whitepaper/" target="_blank" rel="noopener noreferrer" className="text-link">
    {chunks}
  </a>
);

const disclosureLink = (chunks: ReactNode) => (
  <Link href="/responsible-disclosure" className="text-link">
    {chunks}
  </Link>
);

const AuditPage = async ({ params }: AuditPageProps) => {
  const { slug } = await params;
  const audit = getAudit(slug);
  if (!audit) notFound();
  const { key, report, article, findings, remarks } = audit;
  const t = await getTranslations({ locale: CONTENT_LANGUAGE, namespace: "securityAudits" });
  const tAll = await getTranslations({ locale: CONTENT_LANGUAGE });
  const format = await getFormatter({ locale: CONTENT_LANGUAGE });

  const headings: TocHeading[] = [
    { id: "summary", text: `1. ${t("summary")}`, level: 2 },
    { id: "conclusion", text: `2. ${t("conclusion")}`, level: 2 },
    { id: "findings", text: `3. ${t("findings")}`, level: 2 },
    ...(remarks
      ? [
          { id: "other-remarks", text: `4. ${t("otherRemarks")}`, level: 2 as const },
          ...remarks.map(({ id }, index): TocHeading => {
            const title = t(`items.${key}.remarks.${id}.title`);
            return { id: headingId(title), text: `4.${index + 1} ${title}`, level: 3 };
          }),
        ]
      : []),
    { id: "thanks", text: `${remarks ? 5 : 4}. ${t(`items.${key}.thanks.title`)}`, level: 2 },
  ];

  return (
    <Page>
      <div lang={CONTENT_LANGUAGE}>
        <Breadcrumb
          pageName={t(`items.${key}.title`)}
          description={format.dateTime(auditDate(audit), { month: "long", year: "numeric", timeZone: "UTC" })}
          parents={[{ label: t("title"), href: "/audits" }]}
        />

        <TextPage headings={headings} tocLabel={tAll("help.onThisPage")}>
          <div>
            <h2 id="summary" className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl">1. {t("summary")}</h2>
            <div className="body-text space-y-4">
              <p>{t(`items.${key}.summary.scope`)}</p>
              <p>{t(`items.${key}.summary.result`)}</p>
              <p>{t(`items.${key}.summary.users`)}</p>
            </div>

            <h2 id="conclusion" className="mb-5 mt-12 text-xl font-bold text-black dark:text-white sm:text-2xl">2. {t("conclusion")}</h2>
            <figure className="mb-8 border-l-4 border-primary pl-5 sm:pl-6">
              <blockquote className="text-pretty text-lg font-medium leading-relaxed text-black dark:text-white sm:text-xl sm:leading-relaxed">
                &ldquo;{t(`items.${key}.summary.quote`)}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-sm text-body-color dark:text-body-color-dark">{t(`items.${key}.summary.quoteSource`)}</figcaption>
            </figure>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={report} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
                {t("readReport")}
              </a>
              <Link href={article} className={buttonClasses({ variant: "secondary" })}>
                {t("readArticle")}
              </Link>
            </div>
          </div>

          <div>
            <h2 id="findings" className="mb-2 mt-14 text-xl font-bold text-black dark:text-white sm:text-2xl">3. {t("findings")}</h2>
            <FindingsList
              copyLabel={t("copyLink")}
              items={findings.map(({ id, severity, status, fixedIn, links }) => {
                const text = `items.${key}.findings.${id.toLowerCase().replace("-", "")}`;
                return {
                  slug: id.toLowerCase(),
                  title: `${id}: ${t(`${text}.title`)}`,
                  severity: t(`severity.${severity}`),
                  status: t(`status.${status}`),
                  fixed: status === "fixed",
                  details: (
                    <div className="body-text space-y-4">
                      <p>
                        <strong className="font-semibold text-black dark:text-white">{t("meaning")}:</strong> {t(`${text}.meaning`)}
                      </p>
                      <p>
                        <strong className="font-semibold text-black dark:text-white">{t("remark")}:</strong>{" "}
                        {t.rich(`${text}.remark`, { whitepaper: whitepaperLink })}
                      </p>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {fixedIn && <LinkPills label={t("fixedIn")} icon={FiTag} links={[{ label: fixedIn, href: releaseUrl(fixedIn) }]} />}
                        {status === "fixed" ? (
                          <LinkPills label={t("commits", { count: links.length })} icon={FiGitCommit} links={links} />
                        ) : (
                          <LinkPills label={t("issue")} icon={FiGithub} links={links} />
                        )}
                      </div>
                    </div>
                  ),
                };
              })}
            />
          </div>

          {remarks && (
            <div>
              <h2 id="other-remarks" className="mb-4 mt-14 text-xl font-bold text-black dark:text-white sm:text-2xl">4. {t("otherRemarks")}</h2>
              <p className="body-text">{t(`items.${key}.remarks.intro`)}</p>
              {remarks.map(({ id, paragraphs }, index) => (
                <div key={id} className="mt-8">
                  <h3 id={headingId(t(`items.${key}.remarks.${id}.title`))} className="mb-3 text-lg font-semibold text-black dark:text-white">4.{index + 1} {t(`items.${key}.remarks.${id}.title`)}</h3>
                  <blockquote className="mb-4 border-l-4 border-primary pl-5 font-medium leading-relaxed text-black dark:text-white">
                    &ldquo;{t(`items.${key}.remarks.${id}.quote`)}&rdquo;
                  </blockquote>
                  <div className="body-text space-y-4">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{t(`items.${key}.remarks.${id}.${paragraph}`)}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <h2 id="thanks" className="mb-4 mt-14 text-xl font-bold text-black dark:text-white sm:text-2xl">{remarks ? 5 : 4}. {t(`items.${key}.thanks.title`)}</h2>
            <p className="body-text">{t.rich(`items.${key}.thanks.text`, { disclosure: disclosureLink })}</p>
          </div>
        </TextPage>
      </div>

      <div className="container">
        <NewToAliasVault className="mt-14 max-w-4xl" />
      </div>
    </Page>
  );
};

export default AuditPage;
