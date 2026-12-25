import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

/** `compact`: bare icon for the mobile menu; default matches the footer language switcher: labelled text on small screens, a bordered icon button on desktop. */
const ThemeToggler = ({ compact = false }: { compact?: boolean }) => {
  const t = useTranslations("common");
  const { theme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label={compact ? t("toggleTheme") : undefined}
      title={t("toggleTheme")}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={
        compact
          ? "flex items-center justify-center rounded-full text-current transition-colors hover:text-primary"
          : "flex items-center gap-2 rounded-lg py-1.5 text-base text-black/80 transition-colors hover:text-primary dark:text-white/85 dark:hover:text-primary lg:border lg:border-gray-300 lg:bg-white lg:px-3 lg:text-gray-700 lg:hover:bg-gray-50 lg:hover:text-gray-700 lg:dark:border-gray-600 lg:dark:bg-gray-800 lg:dark:text-gray-200 lg:dark:hover:bg-gray-700 lg:dark:hover:text-gray-200"
      }
    >
      <FiMoon className="h-4 w-4 dark:hidden" aria-hidden />
      <FiSun className="hidden h-4 w-4 dark:block" aria-hidden />
      {!compact && (
        <span className="lg:sr-only">
          <span className="dark:hidden">{t("darkMode")}</span>
          <span className="hidden dark:inline">{t("lightMode")}</span>
        </span>
      )}
    </button>
  );
};

export default ThemeToggler;
