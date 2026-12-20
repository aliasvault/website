"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { Link, usePathname } from "@/i18n/navigation";
import { buttonClasses } from "@/components/Common/Button";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggler from "./ThemeToggler";
import { LOGIN_URL, SIGNUP_URL, isActivePath, menuHrefs, type NavEntry } from "./navigation";

const rowClass = (active: boolean) =>
  `flex w-full items-center justify-between py-4 text-left text-base font-semibold transition-colors ${
    active ? "text-primary" : "text-black dark:text-white"
  }`;

/** Full-height menu below the header bar on small screens, with collapsible groups. */
export default function MobileMenu({
  id,
  entries,
  onNavigate,
}: {
  id: string;
  entries: NavEntry[];
  onNavigate: () => void;
}) {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div id={id} className="min-h-0 flex-1 overflow-y-auto border-t border-black/[0.06] dark:border-white/[0.08] lg:hidden">
      <nav aria-label={t("mainLabel")} className="container pb-10">
        <a href={LOGIN_URL} className={buttonClasses({ variant: "secondary", fullWidth: true, className: "mb-2 mt-4" })}>
          {t("logIn")}
        </a>
        <ul className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
          {entries.map((entry) => {
            const { menu } = entry;
            if (!menu) {
              return (
                <li key={entry.key}>
                  <Link href={entry.href} onClick={onNavigate} className={rowClass(isActivePath(pathname, entry.href))}>
                    {t(entry.key)}
                  </Link>
                </li>
              );
            }

            // The whole row toggles the group; each group lists its own page as the first link.
            const isOpen = expanded === entry.key;
            const groupId = `${id}-${entry.key}`;
            const links = [
              ...menu.links.map((l) => ({ ...l, label: t(`items.${l.key}.title`), heading: undefined })),
              ...(menu.aside?.links ?? []).map((l, i) => ({
                ...l,
                icon: undefined,
                external: false,
                label: t(`compareItems.${l.key}`),
                heading: i === 0 && menu.aside ? t(menu.aside.key) : undefined,
              })),
            ];

            return (
              <li key={entry.key}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={groupId}
                  onClick={() => setExpanded(isOpen ? null : entry.key)}
                  className={rowClass([entry.href, ...menuHrefs(entry)].some((href) => isActivePath(pathname, href)))}
                >
                  {t(entry.key)}
                  <FiChevronDown
                    className={`h-5 w-5 opacity-60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                <ul id={groupId} hidden={!isOpen} className="space-y-1 pb-4">
                  {links.map((link) => {
                    const Icon = link.icon;
                    const active = isActivePath(pathname, link.href);
                    const className = `flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] transition-colors hover:bg-gray-light dark:hover:bg-white/[0.04] ${
                      active ? "text-primary" : "text-body-color dark:text-body-color-dark"
                    }`;
                    const content = (
                      <>
                        {Icon ? (
                          <Icon className="h-[18px] w-[18px] shrink-0 text-primary" aria-hidden />
                        ) : (
                          <span className="w-[18px] shrink-0" aria-hidden />
                        )}
                        {link.label}
                        {link.external && <FiArrowUpRight className="h-4 w-4 opacity-60" aria-hidden />}
                      </>
                    );
                    return (
                      <li key={link.key}>
                        {link.heading && (
                          <p className="px-2 pb-1 pt-4 text-xs font-semibold uppercase tracking-wider text-body-color dark:text-body-color-dark">
                            {link.heading}
                          </p>
                        )}
                        {link.external ? (
                          <a href={link.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={className}>
                            {content}
                          </a>
                        ) : (
                          <Link href={link.href} onClick={onNavigate} className={className}>
                            {content}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="mt-6">
          <a href={SIGNUP_URL} className={buttonClasses({ fullWidth: true })}>
            {t("createAccount")}
          </a>
        </div>

        <div className="mt-8 flex items-center justify-between text-sm text-body-color dark:text-body-color-dark">
          <ThemeToggler compact />
          <LanguageSwitcher variant="compact" />
        </div>
      </nav>
    </div>
  );
}
