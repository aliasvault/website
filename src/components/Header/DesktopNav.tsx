"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { Link, usePathname } from "@/i18n/navigation";
import IconTile from "@/components/Common/IconTile";
import { isActivePath, menuHrefs, type NavEntry, type NavLink, type NavMenu } from "./navigation";

const itemClass = (active: boolean, open = false) =>
  `inline-flex items-center gap-1 rounded-full px-2 py-2 text-[15px] xl:px-3 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
    active
      ? "text-primary"
      : `text-black/80 hover:bg-black/[0.04] hover:text-black dark:text-white/75 dark:hover:bg-white/[0.06] dark:hover:text-white ${
          open ? "bg-black/[0.04] text-black dark:bg-white/[0.06] dark:text-white" : ""
        }`
  }`;

const panelAlign = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

/** One row in a menu panel: icon tile, title and a one-line description. */
export function MenuLink({ link, onNavigate }: { link: NavLink; onNavigate?: () => void }) {
  const t = useTranslations("navigation.items");
  const Icon = link.icon;
  const body = (
    <>
      <IconTile size="sm">
        <Icon className="h-[18px] w-[18px]" aria-hidden />
      </IconTile>
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-sm font-semibold text-black transition-colors group-hover:text-primary dark:text-white">
          {t(`${link.key}.title`)}
          {link.external && <FiArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
        </span>
        <span className="mt-0.5 block text-sm leading-snug text-body-color dark:text-body-color-dark">
          {t(`${link.key}.description`)}
        </span>
      </span>
    </>
  );
  const className =
    "group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gray-light dark:hover:bg-white/[0.04]";

  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate}>
      {body}
    </a>
  ) : (
    <Link href={link.href} className={className} onClick={onNavigate}>
      {body}
    </Link>
  );
}

function MenuPanel({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  const t = useTranslations("navigation");

  if (menu.aside) {
    return (
      <div className="grid w-[760px] grid-cols-[1fr_210px] gap-2">
        <ul className="grid grid-cols-2 gap-1">
          {menu.links.map((link) => (
            <li key={link.key}>
              <MenuLink link={link} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
        <div className="rounded-xl bg-gray-light p-4 dark:bg-white/[0.03]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-body-color dark:text-body-color-dark">
            {t(menu.aside.key)}
          </p>
          <ul className="space-y-2.5">
            {menu.aside.links.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  className="text-sm font-medium text-black transition-colors hover:text-primary dark:text-white dark:hover:text-primary"
                >
                  {t(`compareItems.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <ul className="w-[340px] space-y-0.5">
      {menu.links.map((link) => (
        <li key={link.key}>
          <MenuLink link={link} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

export default function DesktopNav({ entries }: { entries: NavEntry[] }) {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const openMenu = (key: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(key);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 150);
  };

  useEffect(() => setOpen(null), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      navRef.current?.querySelector<HTMLAnchorElement>(`[data-menu="${open}"]`)?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <nav ref={navRef} aria-label={t("mainLabel")} className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {entries.map((entry) => {
          const { menu } = entry;
          const isOpen = !!menu && open === entry.key;
          const active = [entry.href, ...menuHrefs(entry)].some((href) => isActivePath(pathname, href));

          return (
            <li
              key={entry.key}
              className="relative"
              // Dropdowns are optional extras: they open on mouse hover or keyboard focus, never on tap.
              onPointerEnter={menu ? (e) => e.pointerType === "mouse" && openMenu(entry.key) : undefined}
              onPointerLeave={menu ? (e) => e.pointerType === "mouse" && closeSoon() : undefined}
              onFocus={menu ? (e) => e.target.matches(":focus-visible") && openMenu(entry.key) : undefined}
              onBlur={
                menu
                  ? (e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
                    }
                  : undefined
              }
            >
              <Link href={entry.href} data-menu={menu ? entry.key : undefined} className={itemClass(active, isOpen)}>
                {t(entry.key)}
                {menu && (
                  <FiChevronDown
                    className={`h-4 w-4 opacity-60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                )}
              </Link>

              {menu && (
                // pt-3 keeps the hover area continuous between trigger and panel.
                // pointer-events-none so a fading panel can't be hovered back open.
                <div
                  className={`absolute top-full z-20 pt-3 transition-all duration-150 ${panelAlign[menu.align]} ${
                    isOpen
                      ? "visible translate-y-0 opacity-100"
                      : "pointer-events-none invisible -translate-y-1 opacity-0"
                  }`}
                >
                  <div className="rounded-2xl border border-gray-200 bg-white p-2 shadow-xl shadow-black/[0.08] dark:border-white/10 dark:bg-[#242A37] dark:shadow-black/60">
                    <MenuPanel menu={menu} onNavigate={() => setOpen(null)} />
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
