import Link from "next/link";
import Image from "next/image";

interface BrowserBadgeProps {
  href?: string;
  iconLight: string;
  iconDark: string;
  alt: string;
  className?: string;
  disabled?: boolean;
}

const BrowserBadge = ({ href, iconLight, iconDark, alt, className = "", disabled = false }: BrowserBadgeProps) => {
  const commonClasses = `inline-flex items-center justify-center rounded-md border border-gray-200 bg-white p-2 shadow-three transition-all duration-200
    ${disabled ? 'cursor-not-allowed' : 'hover:border-primary hover:bg-gray-light hover:shadow-two'}
    dark:border-transparent dark:bg-slate-600 dark:shadow-none ${disabled ? '' : 'dark:hover:border-transparent dark:hover:bg-slate-700 dark:hover:shadow-none'}
    ${className}`;

  return disabled ? (
    <div className={commonClasses} title={alt}>
      <Image
        src={iconLight}
        alt={alt}
        width={24}
        height={24}
        className="h-6 w-6 opacity-20 dark:hidden"
      />
      <Image
        src={iconDark}
        alt={alt}
        width={24}
        height={24}
        className="hidden h-6 w-6 opacity-20 dark:block"
      />
    </div>
  ) : (
    <Link
      href={href ?? "#"}
      target="_blank"
      title={alt}
      className={commonClasses}
    >
      <Image
        src={iconLight}
        alt={alt}
        width={24}
        height={24}
        className="h-6 w-6 fill-current dark:hidden"
      />
      <Image
        src={iconDark}
        alt={alt}
        width={24}
        height={24}
        className="hidden h-6 w-6 fill-current dark:block"
      />
    </Link>
  );
};

export default BrowserBadge;