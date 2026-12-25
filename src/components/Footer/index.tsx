"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { FaEnvelope } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Logo from "@/components/Common/Logo";
import { Grain, Waves } from "@/components/Common/Decor";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggler from "@/components/Header/ThemeToggler";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { LEGAL_LINKS, SOCIAL_LINKS, getFooterSections, type FooterLink } from "./footerLinks";

/**
 * Normalize a pathname between language prefixes.
 */
const normalizePath = (path: string) => {
  const stripped = path.replace(new RegExp(`^/${routing.defaultLocale}(?=/|$)`), "").replace(/\/+$/, "");
  return stripped || "/";
};

/**
 * Clicking a footer link of the current page should scroll to the top instead of doing nothing.
 */
const handleFooterLinkClick = (e: React.MouseEvent<HTMLElement>) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  const anchor = (e.target as HTMLElement).closest("a");
  if (!anchor || anchor.target === "_blank") return;

  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin || url.hash) return;

  if (normalizePath(url.pathname) === normalizePath(window.location.pathname)) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

const linkBase =
  "rounded transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 dark:hover:text-primary";
const linkColor = `${linkBase} text-body-color dark:text-body-color-dark`;
/** Higher contrast, for links on top of the waves. */
const linkColorStrong = `${linkBase} text-black/80 dark:text-white/85`;

const FooterNavLink = ({ link, className }: { link: FooterLink; className: string }) => {
  const t = useTranslations();
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {t(link.label)}
        <FiArrowUpRight className="ml-1 inline-block h-4 w-4 opacity-60" aria-hidden />
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {t(link.label)}
    </Link>
  );
};

const Footer = () => {
  const t = useTranslations();

  return (
    <footer
      className="relative z-10 overflow-hidden bg-white pt-14 dark:bg-gray-dark md:pt-20"
      onClickCapture={handleFooterLinkClick}
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-20">
          <div className="max-w-[360px]">
            {/* Offset the blank left edge of the logo artwork. */}
            <Link href="/" className="-ml-[3px] mb-5 inline-block text-black dark:text-white" aria-label="AliasVault">
              <Logo width={184} height={46} />
            </Link>
            <p className="mb-5 text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {t("footer.description")}
            </p>
            <a href="mailto:support@aliasvault.com" className={`inline-flex items-center gap-2 py-1 text-base ${linkColor}`}>
              <FaEnvelope className="h-4 w-4" aria-hidden />
              support@aliasvault.com
            </a>
            <p className="flex items-center gap-2 py-1 text-base text-body-color dark:text-body-color-dark">
              <Image src="/images/flags/nl.svg" width={16} height={11} alt="" aria-hidden="true" className="w-4 rounded-[2px] ring-1 ring-black/10 dark:ring-white/10" />
              {t("footer.location")}
            </p>
            {/* Offset the icon padding, so the first icon lines up with the text. */}
            <ul className="-ml-2.5 mt-4 flex flex-wrap">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    aria-label={name}
                    title={name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-10 w-10 items-center justify-center ${linkColor}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t("footer.navLabel")} className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {getFooterSections().map((section) => (
              <div key={section.key}>
                <h2 className="mb-2 text-base font-bold text-black dark:text-white md:mb-3">{t(section.title)}</h2>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <FooterNavLink link={link} className={`inline-block py-2 text-base leading-6 md:py-1.5 ${linkColor}`} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* No divider line: the wave band behind the legal links and copyright separates them from the rest. */}
        <div className="pt-28 md:pt-24">
          <div className="relative pb-8 md:pb-10">
            {/* Height is relative to this block, so the wave edges stay clear of the text when the links wrap. */}
            <Waves
              variant="footer"
              className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[215%] lg:h-[235%] w-screen max-w-none -translate-x-1/2 opacity-75 dark:opacity-55"
            />
            {/* The controls flow along with the legal links, and move to the right corner on desktop. */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <nav aria-label={t("footer.sections.legal")} className="contents">
                <ul className="contents">
                  {LEGAL_LINKS.map((link) => (
                    <li key={link.href}>
                      <FooterNavLink link={link} className={`inline-block py-1.5 text-base ${linkColorStrong}`} />
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex items-stretch gap-5 whitespace-nowrap lg:ml-auto lg:gap-2">
                <LanguageSwitcher />
                <ThemeToggler />
              </div>
            </div>
            {/* Right padding keeps the text clear of the scroll-to-top button. */}
            <p className="mt-5 pr-14 text-sm text-body-color dark:text-body-color-dark">
              © 2024{new Date().getFullYear() !== 2024 ? `-${new Date().getFullYear()}` : ""} {t("footer.copyright")}
            </p>
          </div>
        </div>
      </div>
      <Grain className="-z-10 opacity-[0.03] dark:opacity-[0.05]" />
    </footer>
  );
};

export default Footer;
