"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { FiFileText } from "react-icons/fi";
import Lightbox from "@/components/Common/Lightbox";
import { buttonClasses } from "@/components/Common/Button";

interface CoverLightboxProps {
  image: { src: string; width: number; height: number };
  publication: string;
  caption: string;
  /** PDF of the article itself, offered under the cover. */
  pdf?: string;
  className: string;
  children: ReactNode;
}

/** A press logo that opens the magazine cover in a lightbox, like the demo video. */
export default function CoverLightbox({ image, publication, caption, pdf, className, children }: CoverLightboxProps) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("featuredIn");

  // Room kept free below the cover for the caption, plus the PDF button if there is one.
  const coverStyle = {
    "--cover-ratio": image.width / image.height,
    "--cover-max-h": `calc(100dvh - ${pdf ? 12 : 8}rem)`,
    maxWidth: image.width,
  } as CSSProperties;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title={`${publication}: ${caption}`}
        className={`${className} cursor-zoom-in`}
      >
        {children}
      </button>
      <Lightbox isOpen={open} onClose={() => setOpen(false)} label={publication}>
        <figure className="flex max-h-full flex-col items-center">
          <Image
            src={image.src}
            alt={publication}
            width={image.width}
            height={image.height}
            sizes="(max-width: 768px) 100vw, 70vh"
            style={coverStyle}
            className="h-auto w-[min(calc(100vw-2rem),calc(var(--cover-max-h)*var(--cover-ratio)))] rounded-md shadow-2xl sm:w-[min(calc(100vw-5rem),calc(var(--cover-max-h)*var(--cover-ratio)))]"
          />
          <figcaption className="mt-3 text-center text-sm text-white/80">
            <span className="font-semibold text-white">{publication}</span> · {caption}
          </figcaption>
          {pdf && (
            <a
              href={pdf}
              target="_blank"
              rel="noopener"
              className={buttonClasses({ size: "sm", className: "mt-4" })}
            >
              <FiFileText className="h-4 w-4" aria-hidden />
              {t("readArticle")}
            </a>
          )}
        </figure>
      </Lightbox>
    </>
  );
}
