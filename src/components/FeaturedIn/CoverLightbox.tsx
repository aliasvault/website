"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import Lightbox from "@/components/Common/Lightbox";

interface CoverLightboxProps {
  image: { src: string; width: number; height: number };
  publication: string;
  caption: string;
  className: string;
  children: ReactNode;
}

/** A press logo that opens the magazine cover in a lightbox, like the demo video. */
export default function CoverLightbox({ image, publication, caption, className, children }: CoverLightboxProps) {
  const [open, setOpen] = useState(false);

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
            style={{ "--cover-ratio": image.width / image.height, maxWidth: image.width } as CSSProperties}
            className="h-auto w-[min(calc(100vw-2rem),calc((100dvh-8rem)*var(--cover-ratio)))] rounded-md shadow-2xl sm:w-[min(calc(100vw-5rem),calc((100dvh-8rem)*var(--cover-ratio)))]"
          />
          <figcaption className="mt-3 text-center text-sm text-white/80">
            <span className="font-semibold text-white">{publication}</span> · {caption}
          </figcaption>
        </figure>
      </Lightbox>
    </>
  );
}
