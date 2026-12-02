import { FaStar } from "react-icons/fa";

interface StarsProps {
  /** Rating out of 5; partial stars are filled proportionally (4.7 → 94%). */
  value: number;
  className?: string;
  label?: string;
}

const row = (className: string) =>
  [0, 1, 2, 3, 4].map((i) => <FaStar key={i} className={`shrink-0 ${className}`} />);

/** Five stars filled up to `value`, in the brand colour. */
const Stars = ({ value, className = "h-4 w-4", label }: StarsProps) => {
  const filled = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span
      className="relative inline-flex shrink-0"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <span className="flex gap-0.5 text-gray-300 dark:text-white/15">{row(className)}</span>
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-primary"
        style={{ width: `${filled}%` }}
      >
        {row(className)}
      </span>
    </span>
  );
};

export default Stars;
