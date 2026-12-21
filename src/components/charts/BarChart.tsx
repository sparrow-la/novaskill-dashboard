import { cx } from "@/lib/format";
import styles from "./BarChart.module.css";

export type Bar = { key: string; label: string; value: number };

type Props = {
  bars: Bar[];
  activeKey: string;
  onSelect: (key: string) => void;
  tone?: "accent" | "orange";
};

export function BarChart({ bars, activeKey, onSelect, tone = "accent" }: Props) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <div className={cx(styles.chart, tone === "orange" && styles.orange)}>
      {bars.map((b) => (
        <button
          key={b.key}
          type="button"
          className={cx(styles.bar, b.key === activeKey && styles.on)}
          onClick={() => onSelect(b.key)}
          aria-pressed={b.key === activeKey}
          aria-label={`${b.label}: ${b.value}`}
        >
          <span className={cx(styles.value, "num")}>{b.value}</span>
          <span className={styles.col} style={{ height: `${(b.value / max) * 100}%` }} />
          <span className={styles.label}>{b.label}</span>
        </button>
      ))}
    </div>
  );
}
