import { useTranslations } from "next-intl";
import CtaBlock from "@/components/Common/CtaBlock";

const NewToAliasVault = ({ className }: { className?: string }) => {
  const t = useTranslations("newToAliasVault");

  return <CtaBlock title={t("title")} description={t("description")} buttonLabel={t("button")} href="/" headingAs="h2" className={className} />;
};

export default NewToAliasVault;
