import { cx } from "@/lib/format";
import styles from "./Segmented.module.css";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  tone?: "accent" | "orange";
  stretch?: boolean;
};

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  tone = "accent",
  stretch = false,
}: Props<T>) {
  return (
    <div
      className={cx(styles.seg, tone === "orange" && styles.orange, stretch && styles.stretch)}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className={cx(styles.btn, o.value === value && styles.on)}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
