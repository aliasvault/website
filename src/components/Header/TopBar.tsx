"use client";

import { useTranslations } from "next-intl";
import { FiGithub, FiStar } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { formatStarCount } from "@/lib/github-stars";
import { GITHUB_URL } from "./navigation";

const NlFlag = () => (
  <svg viewBox="0 0 9 6" className="h-2.5 w-[15px] rounded-[2px]" aria-hidden>
    <rect width="9" height="2" fill="#AE1C28" />
    <rect y="2" width="9" height="2" fill="#FFFFFF" />
    <rect y="4" width="9" height="2" fill="#21468B" />
  </svg>
);

const itemClass = "flex items-center gap-1.5 px-4 leading-4 first:pl-0 last:pr-0";
const linkClass = "flex items-center gap-1.5 transition-colors hover:text-primary";

/**
 * Slim utility bar above the main navigation (desktop only): trust signals on
 * the left, language switcher on the right. Collapses on scroll.
 */
export default function TopBar({
  collapsed,
  animate,
  githubStars,
}: {
  collapsed: boolean;
  animate: boolean;
  githubStars?: number | null;
}) {
  const t = useTranslations("navigation");

  return (
    <div
      className={`hidden lg:grid ${animate ? "transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none" : ""}`}
      style={{ gridTemplateRows: collapsed ? "0fr" : "1fr", opacity: collapsed ? 0 : 1 }}
      inert={collapsed}
    >
      {/* Clip only while collapsed, so the language dropdown can open below the bar. */}
      <div className={`min-h-0 ${collapsed ? "overflow-hidden" : "overflow-visible"}`}>
        <div className="border-b border-black/[0.08] bg-white/90 dark:border-white/[0.08] dark:bg-gray-dark/90">
          <div className="container flex h-9 items-center justify-between gap-6 text-xs text-gray-600 dark:text-body-color-dark">
            <ul className="flex items-center divide-x divide-black/10 dark:divide-white/15">
              <li className={itemClass}>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <FiGithub className="h-3.5 w-3.5" aria-hidden />
                  {t("topbar.openSource")}
                  {githubStars ? (
                    <span className="ml-1 inline-flex items-center gap-1" title={t("topbar.githubStars", { count: githubStars })}>
                      <FiStar className="h-3 w-3" aria-hidden />
                      {formatStarCount(githubStars)}
                    </span>
                  ) : null}
                </a>
              </li>
              <li className={itemClass}>
                <Link href="/about" className={linkClass}>
                  <NlFlag />
                  {t("topbar.madeIn")}
                </Link>
              </li>
              <li className={itemClass}>{t("topbar.since")}</li>
            </ul>
    
            <LanguageSwitcher variant="compact" />
          </div>
        </div>
      </div>
    </div>
  );
}
