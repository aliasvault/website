"use client";

import Link from "next/link";
import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useMemo, useState } from "react";
import AnimatedBackground, { HeroWaves } from "./AnimatedBackground";
import { buttonClasses } from "@/components/Common/Button";
import { SIGNUP_URL } from "@/components/Header/navigation";
import Badge from "@/components/Common/Badge";
import Stars from "@/components/Common/Stars";
import { formatStarCount } from "@/lib/github-stars";

/** AliasVault store/extension badges under the hero buttons. */
const PLATFORMS = [
  { alt: "appStore", href: "https://apps.apple.com/app/id6745490915", iconLight: "/images/app-store/apple-light.svg", iconDark: "/images/app-store/apple-dark.svg" },
  { alt: "android", href: "https://play.google.com/store/apps/details?id=net.aliasvault.app", iconLight: "/images/app-store/android.svg", iconDark: "/images/app-store/android.svg" },
  { alt: "chrome", href: "https://chromewebstore.google.com/detail/aliasvault/bmoggiinmnodjphdjnmpcnlleamkfedj", iconLight: "/images/browser-icons/chrome.svg", iconDark: "/images/browser-icons/chrome.svg" },
  { alt: "firefox", href: "https://addons.mozilla.org/en-US/firefox/addon/aliasvault/", iconLight: "/images/browser-icons/firefox.svg", iconDark: "/images/browser-icons/firefox.svg" },
  { alt: "edge", href: "https://microsoftedge.microsoft.com/addons/detail/aliasvault/kabaanafahnjkfkplbnllebdmppdemfo", iconLight: "/images/browser-icons/edge.svg", iconDark: "/images/browser-icons/edge.svg" },
  { alt: "safari", href: "https://apps.apple.com/app/id6743163173", iconLight: "/images/browser-icons/safari.svg", iconDark: "/images/browser-icons/safari.svg" },
] as const;

const useNarrowViewport = () => {
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return narrow;
};

interface HeroProps {
  rating?: { average: number; count: number };
  githubStars?: number | null;
}

const Hero = ({ rating, githubStars }: HeroProps) => {
  const t = useTranslations('hero');
  const format = useFormatter();
  const hasLongTitleWord = (t.raw('title') as string).split(/\s+/).some((word) => word.length > 12);
  const prefersReducedMotion = useReducedMotion();
  const narrowViewport = useNarrowViewport();
  const reduceMotion = prefersReducedMotion === true;
  const { containerVariants, itemVariants, imageVariants, badgeContainerVariants, badgeVariants } =
    useMemo(() => {
      if (reduceMotion) {
        const instant = { type: "tween" as const, duration: 0.12, ease: "easeOut" as const };
        return {
          containerVariants: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0, delayChildren: 0 } },
          },
          itemVariants: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, y: 0, transition: instant },
          },
          imageVariants: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, scale: 1, y: 0, transition: instant },
          },
          badgeContainerVariants: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0, delayChildren: 0 } },
          },
          badgeVariants: {
            hidden: { opacity: 0 },
            visible: { opacity: 1, scale: 1, y: 0, transition: instant },
          },
        };
      }

      if (narrowViewport) {
        const tween = { type: "tween" as const, duration: 0.22, ease: "easeOut" as const };
        return {
          containerVariants: {
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.06, delayChildren: 0 },
            },
          },
          itemVariants: {
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: tween },
          },
          imageVariants: {
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { ...tween, delay: 0.08 },
            },
          },
          badgeContainerVariants: {
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.04, delayChildren: 0.12 },
            },
          },
          badgeVariants: {
            hidden: { opacity: 0, y: 6 },
            visible: { opacity: 1, y: 0, transition: tween },
          },
        };
      }

      return {
        containerVariants: {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.05,
            },
          },
        },
        itemVariants: {
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              type: "spring" as const,
              stiffness: 100,
              damping: 12,
            },
          },
        },
        imageVariants: {
          hidden: { opacity: 0, scale: 0.9, y: 20 },
          visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
              type: "spring" as const,
              stiffness: 80,
              damping: 15,
              delay: 0.18,
            },
          },
        },
        badgeContainerVariants: {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.05,
              delayChildren: 0.28,
            },
          },
        },
        badgeVariants: {
          hidden: { opacity: 0, scale: 0.8, y: 10 },
          visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
              type: "spring" as const,
              stiffness: 150,
              damping: 10,
            },
          },
        },
      };
    }, [reduceMotion, narrowViewport]);

  return (
    <>
      <section
        id="home"
        className="relative z-10 overflow-hidden bg-white pb-8 pt-[120px] dark:bg-gray-dark md:pb-[140px] md:pt-[150px] xl:pt-[160px]"
      >
        {/* Animated gradient background */}
        <AnimatedBackground />

        {/* Layering (no z-index on .container, so its columns share the section's stacking
            context): background < screenshot < waves (z-[1]) < copy (z-[2]). */}
        <HeroWaves className="z-[1]" />

        <div className="container relative">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="relative z-[2] w-full px-4 lg:w-1/2">
              <motion.div
                className="text-center lg:text-left"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Phone sizes scale with the container width (viewport minus padding), so the title fills two lines. */}
                <motion.h1
                  className={`mb-5 text-balance font-bold leading-tight text-black dark:text-white ${
                    hasLongTitleWord
                      ? "text-[min(calc((100vw-2rem)/12.1),2.125rem)] sm:text-4xl md:text-5xl lg:text-[2.25rem] xl:text-[2.75rem] 2xl:text-5xl"
                      : "text-[min(calc((100vw-2rem)/9.75),2.5rem)] sm:text-[2.5rem] md:text-5xl lg:text-[2.5rem] xl:text-[3.25rem] 2xl:text-[3.5rem]"
                  }`}
                  variants={itemVariants}
                >
                  {t.rich('title', { br: () => <br /> })}
                </motion.h1>
                <motion.p
                  className="body-text mb-4 text-pretty !leading-relaxed sm:text-lg md:text-xl"
                  variants={itemVariants}
                >
                  {t.rich('description', {
                    em: (chunks) => (
                      <span className="bg-[linear-gradient(transparent_88%,#f4954173_88%)] px-0.5 font-medium text-black dark:text-white">
                        {chunks}
                      </span>
                    ),
                  })}
                </motion.p>
                <motion.ul
                  className="mb-6 inline-flex flex-col gap-2.5 text-left"
                  variants={itemVariants}
                >
                  {(["devices", "aliases", "inbox"] as const).map((key) => (
                    <li
                      key={key}
                      className="flex items-center gap-3 text-[0.9375rem] sm:text-base text-black dark:text-white"
                    >
                      <svg className="h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {t(`highlights.${key}`)}
                    </li>
                  ))}
                </motion.ul>
                <motion.p
                  className="mb-10 text-pretty text-sm font-medium sm:whitespace-pre-line !leading-relaxed text-black/70 dark:text-white/70 sm:text-base"
                  variants={itemVariants}
                >
                  {t('tagline')}
                </motion.p>
                <motion.div
                  className="flex flex-col items-center justify-center lg:items-start lg:justify-start space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
                  variants={itemVariants}
                >
                  <Link
                    href={SIGNUP_URL}
                    target="_blank"
                    className={buttonClasses({ size: "lg", className: "group relative overflow-hidden hover:scale-105" })}
                  >
                    <span className="relative z-10">{t('cta')}</span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-400"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                  <Link
                    href="https://github.com/aliasvault/aliasvault"
                    className="group inline-flex items-center justify-center py-4 text-base font-semibold transition-colors duration-300 hover:text-primary dark:text-white dark:hover:text-primary"
                  >
                    <svg
                      className="mr-2 h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {t('github')}
                    {/* Mirrors GitHub's own Star button (Primer colours), with the live count. */}
                    <span
                      className="ml-3 inline-flex h-7 items-center gap-1.5 rounded-md border border-[#1f2328]/15 bg-[#f6f8fa] px-2.5 text-xs font-medium text-[#24292f] transition-colors duration-200 group-hover:border-[#1f2328]/40 group-hover:bg-[#eaeef2] group-hover:text-[#1f2328] dark:border-[#f0f6fc]/10 dark:bg-[#21262d] dark:text-[#c9d1d9] dark:group-hover:border-[#f0f6fc]/30 dark:group-hover:bg-[#30363d] dark:group-hover:text-[#f0f6fc]"
                      title={t('alt.githubStars')}
                    >
                      <svg className="h-4 w-4 fill-[#59636e] transition-colors duration-200 group-hover:fill-[#9a6700] dark:fill-[#9198a1] dark:group-hover:fill-[#e3b341]" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                      </svg>
                      Star
                      {typeof githubStars === 'number' && (
                        <span className="rounded-full bg-[#818b98]/20 px-1.5 py-0.5 font-semibold leading-none transition-colors duration-200 group-hover:bg-[#818b98]/30 dark:bg-[#656c76]/40 dark:group-hover:bg-[#656c76]/60">
                          {formatStarCount(githubStars)}
                        </span>
                      )}
                    </span>
                  </Link>
                </motion.div>
                <motion.div
                  className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
                  variants={badgeContainerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {PLATFORMS.map((p) => (
                    <motion.div key={p.alt} variants={badgeVariants}>
                      <Badge href={p.href} iconLight={p.iconLight} iconDark={p.iconDark} alt={t(`alt.${p.alt}`)} />
                    </motion.div>
                  ))}
                  <motion.div variants={badgeVariants} className="ml-2 flex items-center gap-2">
                    <Image src="/images/flags/nl.svg" width={24} height={16} alt={t('alt.madeInNL')} title={t('alt.madeInNL')} />
                    <Image src="/images/flags/gdpr.svg" width={24} height={24} alt={t('alt.gdpr')} title={t('alt.gdpr')} />
                  </motion.div>
                </motion.div>
                {rating && (
                  <motion.div className="mt-4 flex justify-center lg:justify-start" variants={itemVariants}>
                    <a
                      href="#ratings"
                      className="inline-flex items-center gap-2 text-sm text-body-color transition-colors hover:text-black dark:text-body-color-dark dark:hover:text-white"
                    >
                      <Stars value={rating.average} />
                      <span>
                        {t.rich('rating', {
                          average: format.number(rating.average, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
                          count: rating.count,
                          strong: (chunks) => <strong className="font-semibold text-black dark:text-white">{chunks}</strong>,
                        })}
                      </span>
                    </a>
                  </motion.div>
                )}
              </motion.div>
            </div>
            <div className="w-full px-4 lg:w-1/2">
              <motion.div
                className="mt-8 text-center lg:mt-0"
                variants={imageVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div
                  className="relative z-0"
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -inset-[12%] -z-10 hidden opacity-60 dark:opacity-50 md:block"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 55%, rgba(244,149,65,0.55) 0%, rgba(251,176,64,0.3) 30%, rgba(214,131,56,0.12) 52%, rgba(214,131,56,0) 70%)",
                      maskImage: "linear-gradient(to bottom, #000 40%, transparent 68%)",
                      WebkitMaskImage: "linear-gradient(to bottom, #000 40%, transparent 68%)",
                    }}
                  />
                  <Image
                    src="/images/hero/hero-light.png"
                    alt={t('alt.heroImage')}
                    width={1000}
                    height={1000}
                    priority
                    sizes="(max-width: 992px) 100vw, 50vw"
                    style={{ width: "100%", height: "auto" }}
                    className="hero-screenshot mx-auto dark:hidden"
                  />
                  <Image
                    src="/images/hero/hero-dark.png"
                    alt={t('alt.heroImage')}
                    width={1000}
                    height={1000}
                    priority
                    sizes="(max-width: 992px) 100vw, 50vw"
                    style={{ width: "100%", height: "auto" }}
                    className="hero-screenshot mx-auto hidden dark:block"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
