"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import { FiChevronRight } from "react-icons/fi";
import CopyLinkIcon from "@/components/Common/CopyLinkIcon";

export interface FindingItem {
  /** Element id and URL hash, e.g. asv-010. */
  slug: string;
  title: string;
  severity: string;
  status: string;
  fixed: boolean;
  details: ReactNode;
}

const Finding = ({ slug, title, severity, status, fixed, details, copyLabel }: FindingItem & { copyLabel: string }) => {
  const [open, setOpen] = useState<boolean>();

  useLayoutEffect(() => {
    const openFromHash = () => {
      if (window.location.hash.slice(1) === slug) setOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [slug]);

  return (
    <li
      id={slug}
      // Short divider between the items, inset on both sides.
      className="group/finding scroll-mt-8 before:mx-6 before:block before:h-px before:bg-gray-200 first:before:hidden dark:before:bg-white/10"
    >
      <div className={`relative -mx-2 flex items-start gap-2 rounded-md px-2 py-3 hover:bg-gray-100/70 dark:hover:bg-white/[0.04] ${
          open
            ? "bg-gray-100/70 dark:bg-white/[0.04]"
            : open === undefined
              ? "group-target/finding:bg-gray-100/70 dark:group-target/finding:bg-white/[0.04]"
              : ""
        }`}>
        {/* Covers the whole row, so all of it is clickable. */}
        <button
          type="button"
          className="absolute inset-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          onClick={() => setOpen(!open)}
          aria-expanded={Boolean(open)}
          aria-controls={`${slug}-details`}
          aria-labelledby={`${slug}-title`}
        />
        <FiChevronRight
          className={`pointer-events-none mt-1 h-4 w-4 shrink-0 text-body-color dark:text-body-color-dark ${
            open ? "rotate-90" : open === undefined ? "group-target/finding:rotate-90" : ""
          }`}
          aria-hidden
        />
        <span id={`${slug}-title`} className="pointer-events-none">
          <span className="font-medium text-black dark:text-white">{title}</span>{" "}
          <span className="whitespace-nowrap text-sm text-body-color dark:text-body-color-dark">
            ({severity}, <span className={fixed ? "text-green-700 dark:text-green-400" : "text-primary-700 dark:text-primary"}>{status}</span>)
          </span>
        </span>
        {open && (
          <span className="relative mt-0.5 shrink-0">
            <CopyLinkIcon sectionId={slug} label={copyLabel} />
          </span>
        )}
      </div>
      <div
        id={`${slug}-details`}
        className={`max-w-4xl pb-5 pl-6 pt-3 sm:pr-6 ${open ? "" : open === undefined ? "hidden group-target/finding:block" : "hidden"}`}
      >
        {details}
      </div>
    </li>
  );
};

/** Bullet list of audit findings; the bullet is an arrow that expands the item. */
const FindingsList = ({ items, copyLabel }: { items: FindingItem[]; copyLabel: string }) => (
  <ul>
    {items.map((item) => (
      <Finding key={item.slug} {...item} copyLabel={copyLabel} />
    ))}
  </ul>
);

export default FindingsList;
