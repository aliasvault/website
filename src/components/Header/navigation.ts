import type { IconType } from "react-icons";
import {
  FiActivity,
  FiBookOpen,
  FiCode,
  FiCompass,
  FiEdit3,
  FiGrid,
  FiHeart,
  FiHelpCircle,
  FiImage,
  FiLifeBuoy,
  FiMail,
  FiMap,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { getStatusPageUrl } from "@/lib/status-banner";

export const LOGIN_URL = "https://app.aliasvault.com/user/login";
export const SIGNUP_URL = "https://app.aliasvault.com/user/setup";
export const GITHUB_URL = "https://github.com/aliasvault/aliasvault";
export const DOCS_URL = "https://docs.aliasvault.com";

/** A menu row. Title and description come from `navigation.items.<key>`. */
export interface NavLink {
  key: string;
  href: string;
  icon: IconType;
  external?: boolean;
}

/** Plain links shown in a side column of a menu, labelled by `navigation.compareItems.<key>`. */
export interface NavAsideLink {
  key: string;
  href: string;
}

export interface NavMenu {
  links: NavLink[];
  /** Which edge of the trigger the panel lines up with. */
  align: "start" | "center" | "end";
  aside?: { key: "compare"; links: NavAsideLink[] };
}

/** A main menu link, labelled by `navigation.<key>`, with an optional hover dropdown. */
export interface NavEntry {
  key: "product" | "pricing" | "download" | "resources" | "contact";
  href: string;
  menu?: NavMenu;
}

export const getNavEntries = (): NavEntry[] => [
  {
    key: "product",
    href: "/features",
    menu: {
      align: "start",
      links: [
        { key: "features", href: "/features", icon: FiGrid },
        { key: "security", href: "/security", icon: FiShield },
        { key: "openSource", href: "/open-source", icon: FiCode },
        { key: "roadmap", href: "/roadmap", icon: FiMap },
      ],
      aside: {
        key: "compare",
        links: [
          { key: "1password", href: "/alternative-to/1password" },
          { key: "bitwarden", href: "/alternative-to/bitwarden" },
          { key: "protonPass", href: "/alternative-to/proton-pass" },
          { key: "simplelogin", href: "/alternative-to/simplelogin" },
        ],
      },
    },
  },
  { key: "pricing", href: "/pricing" },
  { key: "download", href: "/download" },
  {
    key: "resources",
    href: "/blog",
    menu: {
      align: "center",
      links: [
        { key: "blog", href: "/blog", icon: FiEdit3 },
        { key: "faq", href: "/faq", icon: FiHelpCircle },
        { key: "help", href: "/help", icon: FiLifeBuoy },
        {
          key: "status",
          href: getStatusPageUrl(),
          icon: FiActivity,
          external: true,
        },
        { key: "docs", href: DOCS_URL, icon: FiBookOpen, external: true },
      ],
    },
  },
  {
    key: "contact",
    href: "/contact",
    menu: {
      align: "end",
      links: [
        { key: "contact", href: "/contact", icon: FiMail },
        { key: "about", href: "/about", icon: FiUsers },
        { key: "mission", href: "/mission", icon: FiCompass },
        { key: "supportUs", href: "/support-us", icon: FiHeart },
        { key: "pressKit", href: "/press-kit", icon: FiImage },
      ],
    },
  },
];

/** Every href in an entry's dropdown, for highlighting the active section. */
export const menuHrefs = (entry: NavEntry): string[] => [
  ...(entry.menu?.links ?? []).map((l) => l.href),
  ...(entry.menu?.aside?.links ?? []).map((l) => l.href),
];

/** True when `pathname` (locale-neutral) is `href` or one of its subpages. */
export const isActivePath = (pathname: string, href: string) =>
  !href.startsWith("http") &&
  (pathname === href || pathname.startsWith(`${href}/`));
