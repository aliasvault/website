import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

/** `compact`: bare icon for the mobile menu; default is a bordered button matching the footer language switcher. */
const ThemeToggler = ({ compact = false }: { compact?: boolean }) => {
  const t = useTranslations("common");
  const { theme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={
        compact
          ? "flex items-center justify-center rounded-full text-current transition-colors hover:text-primary"
          : "flex items-center justify-center rounded-lg border border-gray-300 bg-white px-3 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
      }
    >
      <FiMoon className="h-4 w-4 dark:hidden" aria-hidden />
      <FiSun className="hidden h-4 w-4 dark:block" aria-hidden />
    </button>
  );
};

export default ThemeToggler;
