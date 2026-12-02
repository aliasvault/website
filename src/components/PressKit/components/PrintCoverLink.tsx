"use client";

import type { ReactNode } from "react";
import CoverLightbox from "@/components/FeaturedIn/CoverLightbox";
import { getPressMention } from "@/lib/press-mentions";

interface PrintCoverLinkProps {
  /** Publication name as listed in src/lib/press-mentions.ts. */
  publication: string;
  /** Shown under the cover, e.g. "Dutch print magazine · Nov 2026". */
  caption: string;
  children: ReactNode;
}

/**
 * Press kit coverage entry for a print article: opens the same cover lightbox as the
 * homepage strip (cover, plus the article PDF where available). Plain text when the
 * publication has no cover image.
 */
export default function PrintCoverLink({ publication, caption, children }: PrintCoverLinkProps) {
  const mention = getPressMention(publication);
  if (!mention?.image) {
    return <span className="font-medium text-black dark:text-white">{children}</span>;
  }
  return (
    <CoverLightbox
      image={mention.image}
      pdf={mention.pdf}
      publication={mention.publication}
      caption={caption}
      className="text-left font-medium text-primary hover:underline"
    >
      {children}
    </CoverLightbox>
  );
}
