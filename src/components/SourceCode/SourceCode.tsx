import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { SiCodeberg, SiGithub, SiGitlab } from "react-icons/si";
import { useTranslations } from "next-intl";
import AnchorHeading from "@/components/Common/AnchorHeading";
import Card from "@/components/Common/Card";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/Common/Button";

export default function SourceCode() {
  const t = useTranslations();

  return (
    <section className="pt-9 pb-4">
      <div className="container">
        <div className="space-y-6">
          <AnchorHeading as="h2" id="foss" className="mb-2 text-2xl font-bold text-black dark:text-white sm:text-3xl">
            {t("sourceCode.sections.foss.title")}
          </AnchorHeading>

          <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
            {t("sourceCode.sections.foss.paragraph1")}
          </p>
          <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
            {t("sourceCode.sections.foss.paragraph2")}
          </p>

          <div className="pt-2">
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/aliasvault/aliasvault"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", size: "sm" })}
              >
                <SiGithub className="h-5 w-5" aria-hidden="true" />
                <span>GitHub</span>
                <span className="text-xs text-body-color dark:text-body-color-dark">{t("sourceCode.repositories.primary")}</span>
              </a>
              <a
                href="https://codeberg.org/aliasvault/aliasvault"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", size: "sm" })}
              >
                <SiCodeberg className="h-5 w-5" aria-hidden="true" />
                <span>Codeberg</span>
                <span className="text-xs text-body-color dark:text-body-color-dark">{t("sourceCode.repositories.mirror")}</span>
              </a>
              <a
                href="https://gitlab.com/aliasvault/aliasvault"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", size: "sm" })}
              >
                <SiGitlab className="h-5 w-5" aria-hidden="true" />
                <span>GitLab</span>
                <span className="text-xs text-body-color dark:text-body-color-dark">{t("sourceCode.repositories.mirror")}</span>
              </a>
            </div>
          </div>

          <div className="pt-4">
            <AnchorHeading as="h2" id="self-hosting" className="mb-2 text-2xl font-bold text-black dark:text-white sm:text-3xl">
              {t("sourceCode.sections.selfHosting.title")}
            </AnchorHeading>
            <p className="mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {t("sourceCode.sections.selfHosting.paragraph")}
            </p>
            <a
              href="https://docs.aliasvault.com/installation/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-base font-medium text-primary"
            >
              {t("sourceCode.sections.selfHosting.linkText")}
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-4">
            <AnchorHeading as="h2" id="support" className="mb-2 text-2xl font-bold text-black dark:text-white sm:text-3xl">
              {t("sourceCode.sections.support.title")}
            </AnchorHeading>
            <p className="mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {t("sourceCode.sections.support.paragraph")}
            </p>
            <Link href="/support-us" className="group inline-flex items-center gap-2 text-base font-medium text-primary">
              {t("sourceCode.sections.support.linkText")}
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="pt-4">
            <AnchorHeading as="h2" id="roadmap" className="mb-2 text-2xl font-bold text-black dark:text-white sm:text-3xl">
              {t("platforms.roadmap.title")}
            </AnchorHeading>
            <p className="mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {t("platforms.roadmap.description")}
            </p>

            <Card>
              <h3 className="mb-3 text-lg font-semibold text-black dark:text-white">
                {t("platforms.roadmap.statusTitle")}
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-base text-body-color dark:text-body-color-dark">
                <li>{t("platforms.roadmap.statusItems.releases")}</li>
                <li>{t("platforms.roadmap.statusItems.production")}</li>
                <li>{t("platforms.roadmap.statusItems.migration")}</li>
                <li>{t("platforms.roadmap.statusItems.feedback")}</li>
              </ul>
            </Card>

            <p className="mt-4 text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {t("platforms.roadmap.roadmapLink")}{" "}
              <Link href="/roadmap" className="text-primary hover:underline">
                {t("platforms.roadmap.roadmapLinkText")}
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

