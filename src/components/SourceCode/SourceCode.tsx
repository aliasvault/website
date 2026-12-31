import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { SiCodeberg, SiGithub, SiGitlab } from "react-icons/si";
import { useTranslations } from "next-intl";
import AnchorHeading from "@/components/Common/AnchorHeading";
import Card from "@/components/Common/Card";
import TextPage from "@/components/Common/TextPage";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/Common/Button";
import type { TocHeading } from "@/lib/lexical";

export default function SourceCode() {
  const t = useTranslations();
  const headings: TocHeading[] = [
    { id: "foss", text: t("sourceCode.sections.foss.title"), level: 2 },
    { id: "self-hosting", text: t("sourceCode.sections.selfHosting.title"), level: 2 },
    { id: "support", text: t("sourceCode.sections.support.title"), level: 2 },
    { id: "roadmap", text: t("platforms.roadmap.title"), level: 2 },
  ];

  return (
    <TextPage headings={headings}>
      <div className="space-y-6">
        <AnchorHeading as="h2" id="foss" className="mb-2 text-2xl font-bold text-black dark:text-white sm:text-3xl">
          {t("sourceCode.sections.foss.title")}
        </AnchorHeading>

        <p className="body-text">
          {t("sourceCode.sections.foss.paragraph1")}
        </p>
        <p className="body-text">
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
          <p className="body-text mb-4">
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
          <p className="body-text mb-4">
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
          <p className="body-text mb-4">
            {t("platforms.roadmap.description")}
          </p>

          <Card>
            <h3 className="mb-3 text-lg font-semibold text-black dark:text-white">
              {t("platforms.roadmap.statusTitle")}
            </h3>
            <ul className="body-text list-disc space-y-2 pl-6">
              <li>{t("platforms.roadmap.statusItems.releases")}</li>
              <li>{t("platforms.roadmap.statusItems.production")}</li>
              <li>{t("platforms.roadmap.statusItems.migration")}</li>
              <li>{t("platforms.roadmap.statusItems.feedback")}</li>
            </ul>
          </Card>

          <p className="body-text mt-4">
            {t("platforms.roadmap.roadmapLink")}{" "}
            <Link href="/roadmap" className="text-link">
              {t("platforms.roadmap.roadmapLinkText")}
            </Link>
            .
          </p>
        </div>
      </div>
    </TextPage>
  );
}

