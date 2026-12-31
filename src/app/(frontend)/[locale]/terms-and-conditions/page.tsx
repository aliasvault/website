import LegalDocument from "@/components/LegalDocument";
import { getPageBySlug } from "@/lib/pages";
import AdminEditButton from "@/components/Common/AdminEditButton";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { generatePageSEOMetadata } from "@/lib/seo-utils";
import { getTranslations } from "next-intl/server";
import Page from "@/components/Common/Page";

// The page text lives in the Payload database (runtime-only) -> render on demand.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return generatePageSEOMetadata({
    title: t('termsAndConditions.title'),
    description: t('termsAndConditions.description'),
    path: '/terms-and-conditions',
    locale,
  });
}

const TermsAndConditionsPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const page = await getPageBySlug("terms-and-conditions", locale);
  if (!page) notFound();

  return (
    <Page>
      <Breadcrumb
        pageName={t('termsAndConditions.title')}
      />
      <LegalDocument page={page} locale={locale} linkableHeadings showToc />
      <AdminEditButton collection="pages" id={page.id} locale={locale} />
    </Page>
  );
};

export default TermsAndConditionsPage;
