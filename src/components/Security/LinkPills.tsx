import type { IconType } from "react-icons";
import type { AuditLink } from "@/lib/audits";

/** Label followed by its links as small pills, e.g. "Commit: [1c86b79d1] [97a9496b0]". */
const LinkPills = ({ label, icon: Icon, links }: { label: string; icon: IconType; links: AuditLink[] }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span className="font-semibold text-black dark:text-white">{label}:</span>
    {links.map(({ label: text, href }) => (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-2.5 py-0.5 font-medium text-black transition-colors hover:border-primary/50 hover:bg-primary/[0.06] dark:border-white/15 dark:text-white dark:hover:border-primary/50"
      >
        <Icon className="h-3.5 w-3.5 text-body-color dark:text-body-color-dark" aria-hidden />
        {text}
      </a>
    ))}
  </div>
);

export default LinkPills;
