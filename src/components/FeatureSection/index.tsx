import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import IconTile from "@/components/Common/IconTile";
import { GlowOrb } from "@/components/Common/Decor";

interface FeatureItem {
  name: string;
  description: string;
  status: 'available' | 'upcoming' | 'unavailable';
}

interface FeatureSectionProps {
  title: string;
  description: string;
  features: FeatureItem[];
  imageSrc: string;
  imageAlt: string;
  reversed?: boolean;
}

const FeatureSection = ({
  title,
  description,
  features,
  imageSrc,
  imageAlt,
  reversed = false,
}: FeatureSectionProps) => {
  const t = useTranslations();
  return (
    <section className="group py-16 first:pt-0 md:py-20 md:first:pt-0" data-aos="fade-up" data-aos-delay="0">
      <div className="container">
        <div className="flex flex-wrap items-center group-first:items-start">
          {/* Image Column */}
          <div
            className={`w-full px-4 lg:w-1/2 ${
              reversed ? "lg:order-2" : ""
            }`}
          >
            <div className="relative z-0 mx-auto mb-12 max-w-[500px] text-center lg:m-0 lg:text-left" data-aos="fade-up" data-aos-delay="150">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={500}
                height={500}
                className="mx-auto rounded-lg"
              />
              {/* Soft glow behind the screenshot */}
              <GlowOrb
                tone="orange"
                size="26rem"
                className={`${reversed ? "-left-28" : "-right-28"} -bottom-28 -z-10 hidden opacity-20 dark:opacity-[0.14] lg:block`}
              />
            </div>
          </div>

          {/* Content Column */}
          <div
            className={`w-full px-4 lg:w-1/2 ${
              reversed ? "lg:order-1" : ""
            }`}
          >
            <div className="max-w-[570px]" data-aos="fade-up" data-aos-delay="0">
              <SectionTitle
                title={title}
                paragraph={description}
                mb="40px"
                center={false}
              />

              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <IconTile className="mr-4">
                      {feature.status === 'available' ? (
                        <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : feature.status === 'upcoming' ? (
                        <svg className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </IconTile>
                    <div>
                      <h3 className="mb-2 text-xl font-bold text-black dark:text-white">
                        {feature.name}
                        {feature.status === 'upcoming' && (
                          <Link
                            href="/roadmap"
                            className="ml-2 text-xs font-normal text-yellow-500 hover:underline"
                          >
                            ({t('featureSection.comingSoon')})
                          </Link>
                        )}
                      </h3>
                      <p className="body-text">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;