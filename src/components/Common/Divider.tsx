/** Thin line between two sections of a page; set the spacing with `className`. */
const Divider = ({ className = "" }: { className?: string }) => (
  <hr className={`border-gray-200 dark:border-gray-800 ${className}`} />
);

export default Divider;
