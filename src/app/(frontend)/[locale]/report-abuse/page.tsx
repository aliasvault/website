import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { generatePageSEOMetadata } from "@/lib/seo-utils";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Page from "@/components/Common/Page";
import TextPage from "@/components/Common/TextPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return generatePageSEOMetadata({
    title: t('reportAbuse.title'),
    description: t('reportAbuse.description'),
    path: '/report-abuse',
    locale,
  });
}

const ReportAbusePage = async () => {
  const t = await getTranslations();
  return (
    <Page>
      <Breadcrumb pageName={t('reportAbuse.title')} />
      <TextPage>
        <div className="body-text space-y-6">
          <p>{t('reportAbuse.description')}</p>
          <p>
            {t('reportAbuse.contactText')}{" "}
            <a href="mailto:abuse@aliasvault.com" className="text-link">
              {t('reportAbuse.emailAddress')}
            </a>{" "}
            {t('reportAbuse.responseTime')}
          </p>
        </div>
      </TextPage>
    </Page>
  );
};

export default ReportAbusePage;