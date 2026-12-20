'use client';

import { locales, localeLabels, localeFlags } from '@/i18n/config';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useEffect, useRef, useState } from 'react';
import { FiGlobe } from 'react-icons/fi';

/** `compact`: small text trigger that opens downward (header); default opens upward (footer). */
export default function LanguageSwitcher({ variant = 'default' }: { variant?: 'default' | 'compact' }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const compact = variant === 'compact';

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === locale) {
      setIsOpen(false);
      return; // No need to switch if already on the target locale
    }

    // Use next-intl's router which handles locale switching properly
    // The pathname from usePathname() is already locale-neutral
    router.push(pathname, { locale: newLocale });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={
          compact
            ? 'flex items-center gap-1.5 transition-colors hover:text-primary'
            : 'flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors'
        }
        aria-label={t('common.languageSelector')}
        aria-expanded={isOpen}
      >
        {compact ? (
          <FiGlobe className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <span className="text-lg">{localeFlags[locale as keyof typeof localeFlags]}</span>
        )}
        <span className={compact ? '' : 'hidden sm:inline text-sm font-medium'}>
          {localeLabels[locale as keyof typeof localeLabels]}
        </span>
        <svg
          className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className={`absolute right-0 ${compact ? 'top-full mt-2' : 'bottom-full mb-2'} w-48 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg z-50`}>
          {locales.map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                locale === lang
                  ? 'bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              <span className="text-lg">{localeFlags[lang]}</span>
              <span className="text-sm font-medium">{localeLabels[lang]}</span>
              {locale === lang && (
                <svg
                  className="w-4 h-4 ml-auto text-primary-600 dark:text-primary-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}