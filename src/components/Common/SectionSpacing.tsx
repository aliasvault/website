import Divider from "@/components/Common/Divider";

const SectionSpacing = ({
  className = '',
  withBorder = false
}: {
  className?: string;
  withBorder?: boolean;
}) => {
  return (
    <div className={`container ${className}`}>
      {withBorder && <Divider />}
    </div>
  );
};

export default SectionSpacing;