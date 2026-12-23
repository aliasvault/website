"use client";
import { Link, usePathname } from "@/i18n/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "@/components/Common/Logo";
import { buttonClasses } from "@/components/Common/Button";
import TopBar from "./TopBar";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";
import { LOGIN_URL, SIGNUP_URL, getNavEntries } from "./navigation";

const MOBILE_MENU_ID = "mobile-menu";

// `banner` is an optional server-rendered slot (the status banner). When active
// it renders as a full-width strip at the top of the header, growing the header
// height so the nav stays fully visible rather than being overlapped.
const Header = ({ banner, githubStars }: { banner?: ReactNode; githubStars?: number | null }) => {
  const t = useTranslations();
  const pathname = usePathname();
  const entries = getNavEntries();

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Snap to the new scroll state on load and page changes; only animate real scrolling.
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    setAnimate(false);
    setScrolled(window.scrollY > 10);
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setAnimate(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`header fixed inset-x-0 top-0 z-[9999] flex flex-col ${
        animate ? "transition-[background-color,box-shadow] duration-300" : ""
      } ${
        mobileOpen
          ? "h-[100dvh] bg-white dark:bg-gray-dark lg:h-auto"
          : scrolled
            ? "bg-white/90 shadow-header-floating backdrop-blur-md dark:bg-gray-dark/90 dark:shadow-header-floating-dark"
            : "bg-white/0 shadow-header-clear dark:bg-gray-dark/0"
      }`}
    >
      {banner}
      <TopBar collapsed={scrolled} animate={animate} githubStars={githubStars} />

      <div className="container">
        <div className="flex h-[72px] items-center gap-4 xl:gap-8">
          {/* Offset the blank left edge of the logo artwork. */}
          <Link href="/" className="-ml-[3px] shrink-0" aria-label="AliasVault">
            <Logo width={168} height={42} />
          </Link>

          <DesktopNav entries={entries} />

          <div className="ml-auto flex items-center gap-2">
            <a
              href={LOGIN_URL}
              className="hidden rounded-full px-3 py-2 text-[15px] font-medium text-black/80 transition-colors hover:text-primary dark:text-white/75 dark:hover:text-primary sm:inline-flex"
            >
              {t("navigation.logIn")}
            </a>
            <a href={SIGNUP_URL} className={buttonClasses({ size: "sm", className: "hidden whitespace-nowrap sm:inline-flex" })}>
              {t("navigation.createAccount")}
            </a>
            {/* Short label on phones; too tight below 360px. */}
            <a href={SIGNUP_URL} className={buttonClasses({ size: "sm", className: "whitespace-nowrap max-[359px]:hidden sm:hidden" })}>
              {t("navigation.signUp")}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? t("navigation.closeMenu") : t("navigation.openMenu")}
              aria-expanded={mobileOpen}
              aria-controls={MOBILE_MENU_ID}
              className="-mr-2 ml-1 flex h-10 w-10 items-center justify-center rounded-lg text-black ring-primary focus-visible:ring-2 dark:text-white lg:hidden"
            >
              {mobileOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <MobileMenu id={MOBILE_MENU_ID} entries={entries} onNavigate={() => setMobileOpen(false)} />
      )}
    </header>
  );
};

export default Header;
