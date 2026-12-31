import { useTranslations } from "next-intl";
import Link from "next/link";
import Card from "@/components/Common/Card";
import TextPage from "@/components/Common/TextPage";
import type { TocHeading } from "@/lib/lexical";
import HallOfFame from "./HallOfFame";

const ResponsibleDisclosureContent = () => {
  const t = useTranslations();
  const headings: TocHeading[] = [
    { id: "report", text: t("responsibleDisclosure.content.introTitle"), level: 2 },
    { id: "commitment", text: t("responsibleDisclosure.content.commitment.title"), level: 2 },
    { id: "guidelines", text: t("responsibleDisclosure.content.guidelines.title"), level: 2 },
    { id: "scope", text: t("responsibleDisclosure.content.scope.title"), level: 2 },
    { id: "hall-of-fame", text: "Hall of Fame", level: 2 },
  ];

  return (
    <TextPage headings={headings}>
      <div className="mb-12">
        <h2 id="report" className="mb-6 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
          {t('responsibleDisclosure.content.introTitle')}
        </h2>
        <p className="body-text mb-8">
          {t('responsibleDisclosure.content.intro')}
        </p>

        <Card variant="highlight" className="mb-8">
          <p className="text-lg text-body-color dark:text-body-color-dark">
            {t('responsibleDisclosure.content.email')}{' '}
            <a
              href="mailto:security@aliasvault.com"
              className="font-semibold block mt-2 text-link"
            >
              {t('responsibleDisclosure.content.emailAddress')}
            </a>
          </p>
        </Card>

        <div className="mb-8">
          <p className="body-text">
            {t('responsibleDisclosure.content.fullPolicy.description')}
            <Link
              href="https://github.com/aliasvault/aliasvault/blob/main/SECURITY.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-base font-semibold text-link ml-1"
            >
              {t('responsibleDisclosure.content.fullPolicy.linkText')}
              <svg
                className="ml-1 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </Link>
          </p>
        </div>

        <h2 id="commitment" className="mb-6 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
          {t('responsibleDisclosure.content.commitment.title')}
        </h2>
        <p className="body-text mb-4">
          {t('responsibleDisclosure.content.commitment.description')}
        </p>
        <ul className="mb-8 list-disc pl-6 text-body-color dark:text-body-color-dark">
          <li className="mb-2">{t('responsibleDisclosure.content.commitmentList.acknowledge')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.commitmentList.investigate')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.commitmentList.timeline')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.commitmentList.credit')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.commitmentList.cve')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.commitmentList.coordinate')}</li>
        </ul>
      </div>

      <div className="mb-12">
        <h2 id="guidelines" className="mb-6 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
          {t('responsibleDisclosure.content.guidelines.title')}
        </h2>
        <p className="body-text mb-4">
          {t('responsibleDisclosure.content.guidelines.description')}
        </p>
        <ul className="mb-8 list-disc pl-6 text-body-color dark:text-body-color-dark">
          <li className="mb-2">{t('responsibleDisclosure.content.guidelines.items.noHarm')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.guidelines.items.minimal')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.guidelines.items.confidential')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.guidelines.items.legal')}</li>
          <li className="mb-2">{t('responsibleDisclosure.content.guidelines.items.scope')}</li>
        </ul>
      </div>

      <div className="mb-12">
        <h2 id="scope" className="mb-6 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
          {t('responsibleDisclosure.content.scope.title')}
        </h2>
        <p className="body-text">
          {t('responsibleDisclosure.content.scope.description')}
        </p>
      </div>

      <HallOfFame />
    </TextPage>
  );
};

export default ResponsibleDisclosureContent;