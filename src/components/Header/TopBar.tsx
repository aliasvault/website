"use client";

import { useTranslations } from "next-intl";
import { FiGithub, FiStar } from "react-icons/fi";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getStatusPageUrl } from "@/lib/status-banner";
import { formatStarCount } from "@/lib/github-stars";
import ThemeToggler from "./ThemeToggler";
import { GITHUB_URL } from "./navigation";

const NlFlag = () => (
  <svg viewBox="0 0 9 6" className="h-2.5 w-[15px] rounded-[2px]" aria-hidden>
    <rect width="9" height="2" fill="#AE1C28" />
    <rect y="2" width="9" height="2" fill="#FFFFFF" />
    <rect y="4" width="9" height="2" fill="#21468B" />
  </svg>
);

const linkClass = "transition-colors hover:text-primary";

/**
 * Slim utility bar above the main navigation (desktop only): trust signals on
 * the left, status link and language/theme on the right. Collapses on scroll.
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
      className={`hidden lg:grid ${animate ? "transition-[grid-template-rows,opacity] duration-300 ease-out" : ""}`}
      style={{ gridTemplateRows: collapsed ? "0fr" : "1fr", opacity: collapsed ? 0 : 1 }}
      inert={collapsed}
    >
      {/* Clip only while collapsed, so the language dropdown can open below the bar. */}
      <div className={`min-h-0 ${collapsed ? "overflow-hidden" : "overflow-visible"}`}>
        <div className="border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="container flex h-9 items-center justify-between gap-6 text-[13px] text-body-color dark:text-body-color-dark">
            <ul className="hidden items-center gap-5 xl:flex">
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1.5 ${linkClass}`}>
                  <FiGithub className="h-3.5 w-3.5 text-primary" aria-hidden />
                  {t("topbar.openSource")}
                  {githubStars ? (
                    <span
                      className="ml-0.5 inline-flex items-center gap-1 rounded-full bg-black/[0.05] px-1.5 py-px text-[12px] font-medium dark:bg-white/[0.08]"
                      title={t("topbar.githubStars", { count: githubStars })}
                    >
                      <FiStar className="h-3 w-3" aria-hidden />
                      {formatStarCount(githubStars)}
                    </span>
                  ) : null}
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <NlFlag />
                <span aria-hidden>
                  {t("topbar.madeIn")}
                  <span className="mx-1.5 opacity-50">·</span>
                  {t("topbar.since")}
                </span>
                <span className="sr-only">{t("topbar.basedIn")}</span>
              </li>
            </ul>

            <div className="ml-auto flex items-center gap-5">
              <a href={getStatusPageUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {t("topbar.status")}
              </a>
              <span className="h-3.5 w-px bg-black/10 dark:bg-white/15" aria-hidden />
              <LanguageSwitcher variant="compact" />
              <ThemeToggler compact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
