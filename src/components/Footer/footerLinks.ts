import type { IconType } from "react-icons";
import { FaRedditAlien } from "react-icons/fa";
import { SiDiscord, SiGithub, SiMastodon, SiX, SiYoutube } from "react-icons/si";
import { DOCS_URL, GITHUB_URL } from "@/components/Header/navigation";
import { getStatusPageUrl } from "@/lib/status-banner";

/** `label` is a full message key; pages also in the header reuse its label. */
export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  key: string;
  title: string;
  links: FooterLink[];
}

export const getFooterSections = (): FooterSection[] => [
  {
    key: "product",
    title: "navigation.product",
    links: [
      { label: "navigation.items.features.title", href: "/features" },
      { label: "navigation.pricing", href: "/pricing" },
      { label: "navigation.download", href: "/download" },
      { label: "navigation.items.security.title", href: "/security" },
      { label: "navigation.items.openSource.title", href: "/open-source" },
      { label: "navigation.items.roadmap.title", href: "/roadmap" },
    ],
  },
  {
    key: "support",
    title: "navigation.support",
    links: [
      { label: "navigation.items.faq.title", href: "/faq" },
      { label: "navigation.items.help.title", href: "/help" },
      { label: "navigation.items.docs.title", href: DOCS_URL, external: true },
      { label: "navigation.items.status.title", href: getStatusPageUrl(), external: true },
      { label: "navigation.items.contact.title", href: "/contact" },
      { label: "footer.links.security_audits", href: "/audits" },
      { label: "footer.links.responsible_disclosure", href: "/responsible-disclosure" },
      { label: "footer.links.report_abuse", href: "/report-abuse" },
    ],
  },
  {
    key: "company",
    title: "navigation.company",
    links: [
      { label: "navigation.items.blog.title", href: "/blog" },
      { label: "navigation.items.about.title", href: "/about" },
      { label: "navigation.items.mission.title", href: "/mission" },
      { label: "navigation.items.supportUs.title", href: "/support-us" },
      { label: "navigation.items.pressKit.title", href: "/press-kit" },
    ],
  },
  {
    key: "compare",
    title: "navigation.compare",
    links: [
      { label: "navigation.compareItems.1password", href: "/alternative-to/1password" },
      { label: "navigation.compareItems.bitwarden", href: "/alternative-to/bitwarden" },
      { label: "navigation.compareItems.protonPass", href: "/alternative-to/proton-pass" },
      { label: "navigation.compareItems.simplelogin", href: "/alternative-to/simplelogin" },
    ],
  },
];

export const LEGAL_LINKS: FooterLink[] = [
  { label: "footer.links.privacy", href: "/privacy-policy" },
  { label: "footer.links.terms_and_conditions", href: "/terms-and-conditions" },
  { label: "footer.links.account_deletion", href: "/account-deletion" },
  { label: "footer.links.legal_notice", href: "/legal-notice" },
];

export const SOCIAL_LINKS: { name: string; href: string; icon: IconType }[] = [
  { name: "GitHub", href: GITHUB_URL, icon: SiGithub },
  { name: "Discord", href: "https://discord.gg/DsaXMTEtpF", icon: SiDiscord },
  { name: "Reddit", href: "https://www.reddit.com/r/AliasVault/", icon: FaRedditAlien },
  { name: "Mastodon", href: "https://mastodon.social/@aliasvault", icon: SiMastodon },
  { name: "X", href: "https://x.com/AliasVault", icon: SiX },
  { name: "YouTube", href: "https://www.youtube.com/@AliasVault", icon: SiYoutube },
];
