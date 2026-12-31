import { getTranslations } from "next-intl/server";
import TextPage from "@/components/Common/TextPage";

const SECTIONS = [
  { key: "whyAliasVault", id: "why-aliasvault", paragraphs: ["paragraph1", "paragraph2", "paragraph3"] },
  { key: "internetPrivacy", id: "internet-privacy", paragraphs: ["paragraph1", "paragraph2", "paragraph3", "paragraph4"] },
  { key: "takingBackControl", id: "taking-back-control", paragraphs: ["paragraph1", "paragraph2", "paragraph3"] },
  { key: "ourVision", id: "our-vision", paragraphs: ["paragraph1", "paragraph2", "paragraph3", "paragraph4"] },
] as const;

const MissionSection = async () => {
  const t = await getTranslations("mission.sections");

  return (
    <TextPage headings={SECTIONS.map(({ key, id }) => ({ id, text: t(`${key}.title`), level: 2 }))}>
      <div id="mission" className="space-y-16">
        {SECTIONS.map(({ key, id, paragraphs }) => (
          <div key={key}>
            <h2 id={id} className="mb-4 text-[26px] font-bold !leading-tight text-black dark:text-white sm:text-3xl md:text-4xl">
              {t(`${key}.title`)}
            </h2>
            <div className="body-text space-y-4 !leading-relaxed md:text-lg">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{t(`${key}.${paragraph}`)}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </TextPage>
  );
};

export default MissionSection;
