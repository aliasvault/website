"use client";
import { useTranslations } from "next-intl";
import Card from "@/components/Common/Card";

const PressKitQuotes = () => {
  const t = useTranslations("pressKitQuotes");

  return (
    <div className="py-16 md:py-20 lg:py-24 bg-gray-light dark:bg-gray-900">
      <div className="container">
        <h2 className="mb-4 text-[26px] text-center font-bold !leading-tight text-black dark:text-white sm:text-3xl md:text-4xl">
          {t("title")}
        </h2>
        <p className="body-text mb-8 text-center">
          {t("description")}
        </p>
        <div className="mx-auto max-w-6xl mt-20">
          <div className="grid gap-6 md:grid-cols-2">
            {t.raw("quotes").map((quote: { text: string; context: string }, index: number) => (
              <Card key={index}>
                <blockquote className="text-lg italic text-body-color dark:text-body-color-dark mb-4">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {quote.context}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PressKitQuotes;