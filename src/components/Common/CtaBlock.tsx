import type { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import Card, { type CardVariant } from "@/components/Common/Card";
import { buttonClasses, type ButtonSize } from "@/components/Common/Button";

interface CtaButtonProps {
  label: string;
  href: string;
  /** Open in a new tab with an external-link icon; otherwise a locale-aware internal link with an arrow. */
  external?: boolean;
  size?: ButtonSize;
  className?: string;
}

/** Primary button link with a trailing arrow (internal) or external-link icon. */
export const CtaButton = ({ label, href, external = false, size = "md", className = "" }: CtaButtonProps) => {
  const buttonClassName = buttonClasses({ size, className });

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClassName}>
      {label}
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  ) : (
    <Link href={href} className={buttonClassName}>
      {label}
      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
};

interface CtaBlockProps {
  title: string;
  description?: string;
  buttonLabel: string;
  href: string;
  /** Open in a new tab with an external-link icon; otherwise a locale-aware internal link with an arrow. */
  external?: boolean;
  /** Optional icon shown left of the text, e.g. `SiGithub`. */
  icon?: IconType;
  /** Heading element, so the block fits the heading outline of the page it is used on. */
  headingAs?: "h2" | "h3";
  /** `highlight` draws more attention, e.g. inside article text. */
  variant?: CardVariant;
  className?: string;
}

/**
 * Small full-width call to action: a neutral card with a title and description,
 * and a separate button (stacked on small screens). Only the button is clickable.
 */
const CtaBlock = ({
  title,
  description,
  buttonLabel,
  href,
  external = false,
  icon: Icon,
  headingAs: Heading = "h3",
  variant,
  className = "",
}: CtaBlockProps) => {
  return (
    <Card variant={variant} className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${className}`}>
      <div className="flex items-center gap-4">
        {Icon && <Icon className="h-8 w-8 shrink-0 text-black dark:text-white" aria-hidden="true" />}
        <div>
          <Heading className="text-lg font-semibold text-black dark:text-white">{title}</Heading>
          {/* Explicit size so article prose styles (.rich-text p) don't enlarge it. */}
          {description && <p className="body-text text-base leading-relaxed">{description}</p>}
        </div>
      </div>
      <CtaButton label={buttonLabel} href={href} external={external} className="shrink-0" />
    </Card>
  );
};

export default CtaBlock;
