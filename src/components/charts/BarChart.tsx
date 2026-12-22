import { cx } from "@/lib/format";
import styles from "./BarChart.module.css";

export type MonthFlow = {
  key: string;
  label: string;
  warm: number;
  hot: number;
  warmGrowth: number | null;
  hotGrowth: number | null;
  forecast?: boolean;
};

type Props = {
  months: MonthFlow[];
  activeKey: string;
  onSelect: (key: string) => void;
};

export function BarChart({ months, activeKey, onSelect }: Props) {
  const max = Math.max(...months.flatMap((m) => [m.warm, m.hot]));

  return (
    <div>
      <div className={styles.legend}>
        <span>
          <i className={styles.warmMark} /> Тёплые контакты
        </span>
        <span>
          <i className={styles.hotMark} /> Горячие заявки
        </span>
      </div>
      <div className={styles.chart}>
        {months.map((m) => {
          const on = m.key === activeKey;
          const growthLabel = (value: number | null) => (value === null ? "база" : `+${value}%`);
          const body = (
            <>
              <span className={styles.pair}>
                <span className={styles.series}>
                  <span className={cx(styles.value, "num")}>{m.warm}</span>
                  <span className={cx(styles.delta, styles.warmDelta, "num")}>{growthLabel(m.warmGrowth)}</span>
                  <span className={cx(styles.col, styles.warm)} style={{ height: `${(m.warm / max) * 100}%` }} />
                </span>
                <span className={styles.series}>
                  <span className={cx(styles.value, "num")}>{m.hot}</span>
                  <span className={cx(styles.delta, styles.hotDelta, "num")}>{growthLabel(m.hotGrowth)}</span>
                  <span className={cx(styles.col, styles.hot)} style={{ height: `${(m.hot / max) * 100}%` }} />
                </span>
              </span>
              <span className={styles.label}>{m.label}</span>
            </>
          );

          if (m.forecast) {
            return (
              <div
                key={m.key}
                className={cx(styles.group, styles.forecast)}
                aria-label={`${m.label}, прогноз: тёплые ${m.warm} (+${m.warmGrowth}%), горячие ${m.hot} (+${m.hotGrowth}%)`}
              >
                {body}
              </div>
            );
          }

          return (
            <button
              key={m.key}
              type="button"
              className={cx(styles.group, on && styles.on)}
              onClick={() => onSelect(m.key)}
              aria-pressed={on}
              aria-label={
                m.warmGrowth === null
                  ? `${m.label}: тёплые ${m.warm}, горячие ${m.hot}, базовый месяц`
                  : `${m.label}: тёплые ${m.warm} (+${m.warmGrowth}%), горячие ${m.hot} (+${m.hotGrowth}%)`
              }
            >
              {body}
            </button>
          );
        })}
      </div>
    </div>
  );
}
