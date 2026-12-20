import Image from "next/image";
import { useTranslations } from "next-intl";
import Card from "@/components/Common/Card";

const DISCORD_URL = "https://discord.gg/DsaXMTEtpF";
const CROWDIN_URL = "https://crowdin.com/project/aliasvault";
const CONTRIBUTORS_URL = "https://github.com/aliasvault/aliasvault/graphs/contributors";

const personIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-1/2 w-1/2" aria-hidden="true">
    <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.25c-4.4 0-8.25 2.3-8.25 5.25 0 .7.55 1.25 1.25 1.25h14c.7 0 1.25-.55 1.25-1.25 0-2.95-3.85-5.25-8.25-5.25Z" />
  </svg>
);

/** The founder and the volunteer community. */
const AboutTeam = () => {
  const t = useTranslations("about.team");

  return (
    <section id="team" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <h2 className="mb-4 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">{t("title")}</h2>
          <p className="text-base !leading-relaxed text-body-color dark:text-body-color-dark md:text-lg">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card as="article" padding="lg" className="flex flex-col gap-6 sm:flex-row">
            <div className="relative aspect-square w-32 shrink-0 self-start overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10 sm:w-40">
              <Image src="/images/founder/founder.jpg" alt={t("founder.photoAlt")} fill sizes="160px" className="object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black dark:text-white">{t("founder.name")}</h3>
              <p className="mb-4 text-sm font-medium uppercase tracking-wide text-primary">{t("founder.role")}</p>
              <p className="mb-3 text-lg font-semibold !leading-snug text-black dark:text-white">{t("founder.tagline")}</p>
              <p className="mb-4 whitespace-pre-line text-base leading-relaxed text-body-color dark:text-body-color-dark">{t("founder.bio")}</p>
              <p className="text-sm text-body-color dark:text-body-color-dark">
                <span className="font-semibold text-black dark:text-white">{t("focusLabel")}:</span> {t("founder.focus")}
              </p>
            </div>
          </Card>

          <Card variant="highlight" padding="lg" className="flex flex-col">
            <div className="mb-6 flex -space-x-3">
              {["bg-primary/30", "bg-primary/45", "bg-primary/60"].map((shade) => (
                <span key={shade} className={`flex h-14 w-14 items-center justify-center rounded-full text-white ring-4 ring-white dark:ring-gray-dark ${shade}`}>
                  {personIcon}
                </span>
              ))}
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-sm font-bold text-white ring-4 ring-white dark:ring-gray-dark">
                {t("community.count")}
              </span>
            </div>
            <h3 className="mb-3 text-2xl font-bold text-black dark:text-white">{t("community.title")}</h3>
            <p className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark">{t("community.text")}</p>
            <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t("community.join")} &rarr;</a>
              <a href={CROWDIN_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t("community.translate")} &rarr;</a>
              <a href={CONTRIBUTORS_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t("community.contributors")} &rarr;</a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
