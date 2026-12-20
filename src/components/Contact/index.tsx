import Image from "next/image";
import { useTranslations } from "next-intl";
import { FiArrowRight, FiClock, FiGlobe, FiMail } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import AnchorHeading from "@/components/Common/AnchorHeading";
import { buttonClasses } from "@/components/Common/Button";
import Card from "@/components/Common/Card";
import IconTile from "@/components/Common/IconTile";
import { getStatusPageUrl } from "@/lib/status-banner";

const ContactContent = () => {
  const t = useTranslations();
  const statusUrl = getStatusPageUrl();
  const companyFacts = [
    { label: t('contact.content.company.name'), value: 'AliasVault' },
    { label: t('contact.content.company.launched'), value: '2024' },
    {
      label: t('contact.content.company.location'),
      value: (
        <>
          <Image
            src="/images/flags/nl.svg"
            width={16}
            height={11}
            alt=""
            aria-hidden="true"
            className="w-4 rounded-[2px] ring-1 ring-black/10 dark:ring-white/10"
          />
          {t('footer.location')}
        </>
      ),
    },
    { label: t('contact.content.company.kvk'), value: '51592193' },
  ];

  return (
    <section className="pb-16 pt-8">
      <div className="container">
        <div className="mx-auto">
          {/* Primary channel and company details */}
          <div className="mb-12 grid gap-6 lg:grid-cols-5 xl:grid-cols-3">
            <Card id="contact" variant="highlight" padding="lg" className="flex flex-col lg:col-span-3 xl:col-span-2">
              <div className="mb-4 flex items-center gap-4">
                <IconTile>
                  <FiMail className="h-6 w-6" aria-hidden="true" />
                </IconTile>
                <h2 className="text-2xl font-bold text-black dark:text-white">{t('contact.content.email.title')}</h2>
              </div>
              <p className="body-text mb-6 max-w-2xl">
                {t('contact.content.email.description')}
              </p>
              <div className="mb-6">
                <a href="mailto:support@aliasvault.com" className={buttonClasses()}>
                  <FiMail className="h-4 w-4" aria-hidden="true" />
                  support@aliasvault.com
                </a>
              </div>
              <ul className="mt-auto flex flex-wrap gap-x-8 gap-y-2 border-t border-primary/20 pt-5 text-sm text-body-color dark:border-primary/25 dark:text-body-color-dark">
                <li className="flex items-center gap-2">
                  <FiGlobe className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {t('contact.content.email.languages')}
                </li>
                <li className="flex items-center gap-2">
                  <FiClock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {t('contact.content.email.responseTime')}
                </li>
              </ul>
            </Card>

            <Card id="company" padding="lg" className="flex flex-col lg:col-span-2 xl:col-span-1">
              <h2 className="mb-4 text-lg font-semibold text-black dark:text-white">{t('contact.content.company.title')}</h2>
              <dl className="mb-6 divide-y divide-body-color/15 text-sm dark:divide-body-color-dark/15">
                {companyFacts.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                    <dt className="whitespace-nowrap text-body-color dark:text-body-color-dark">{label}</dt>
                    <dd className="flex items-center gap-2 text-right font-medium text-black dark:text-white">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/legal-notice" className="group mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
                {t('contact.content.company.legalNotice')}
                <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Card>
          </div>

          <div className="mb-12">
            <AnchorHeading
              as="h3"
              id="status"
              className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
              copyLabel="Copy link"
            >
              {t('contact.content.status.title')}
            </AnchorHeading>
            <p className="body-text">
              {t('contact.content.status.description')}
            </p>
            <div className="mt-4">
              <a
                  href={statusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
              >
                {t('contact.content.status.link')}
              </a>
            </div>
          </div>

          <div className="mb-12">
            <AnchorHeading
              as="h3"
              id="faq"
              className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
              copyLabel="Copy link"
            >
              {t('contact.content.faq.title')}
            </AnchorHeading>
            <p className="body-text">
              {t('contact.content.faq.description')}
            </p>
            <div className="mt-4">
            <Link
                  href="/faq"
                  className="text-primary hover:underline"
              >
                {t('contact.content.faq.links.faq')}
              </Link>
              {" • "}
              <Link
                  href="/docs"
                  className="text-primary hover:underline"
              >
                {t('contact.content.faq.links.docs')}
              </Link>
            </div>
          </div>

          <div className="mb-12">
            <AnchorHeading
              as="h3"
              id="support"
              className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
              copyLabel="Copy link"
            >
              {t('contact.content.support.title')}
            </AnchorHeading>
            <p className="body-text">
              {t('contact.content.support.description')}
            </p>
            <ul className="mt-4 list-disc pl-6 text-body-color dark:text-body-color-dark">
              <li className="mb-2">
                <a
                    href="https://github.com/aliasvault/aliasvault/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                >
                  {t('contact.content.support.links.github')}
                </a>
              </li>
              <li className="mb-2">
                <a
                    href="https://discord.gg/DsaXMTEtpF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                >
                  {t('contact.content.support.links.discord')}
                </a>
              </li>
            </ul>
          </div>

          <div className="mb-12">
            <AnchorHeading
              as="h3"
              id="feature-requests"
              className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
              copyLabel="Copy link"
            >
              {t('contact.content.features.title')}
            </AnchorHeading>
            <p className="body-text">
              {t('contact.content.features.description')}
            </p>
            <div className="mt-4">
              <a
                  href="https://github.com/aliasvault/aliasvault/discussions/categories/ideas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
              >
                {t('contact.content.features.links.submit')}
              </a>
              {" • "}
              <a
                  href="https://discord.gg/DsaXMTEtpF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
              >
               {t('contact.content.features.links.discuss')}
              </a>
            </div>
          </div>

          <div className="mb-12">
            <AnchorHeading
              as="h3"
              id="security"
              className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
              copyLabel="Copy link"
            >
              {t('contact.content.security.title')}
            </AnchorHeading>
            <p className="body-text">
              {t('contact.content.security.description')}
            </p>
            <div className="mt-4">
              <Link
                  href="/responsible-disclosure"
                  className="text-primary hover:underline"
              >
                {t('contact.content.security.links.disclosure')}
              </Link>
              {" • "}
              <a
                  href="mailto:security@aliasvault.com"
                  className="text-primary hover:underline"
              >
                {t('contact.content.security.links.email')}
              </a>
            </div>
          </div>

          <div className="mt-12">
            <AnchorHeading
              as="h3"
              id="donations"
              className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
              copyLabel="Copy link"
            >
              {t('contact.content.donations.title')}
            </AnchorHeading>
            <p className="body-text">
              {t('contact.content.donations.description')}
            </p>
            <div className="mt-4">
              <Link
                  href="/support-us"
                  className="text-primary hover:underline"
              >
                {t('contact.content.donations.link')}
              </Link>
            </div>
          </div>

          <div className="mt-12 border-t border-body-color/20 pt-8 dark:border-body-color-dark/20">
            <p className="body-text">
              {t('contact.content.closing.text')}{" "}
              <a
                href="mailto:support@aliasvault.com"
                className="text-primary hover:underline"
              >
                support@aliasvault.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactContent;