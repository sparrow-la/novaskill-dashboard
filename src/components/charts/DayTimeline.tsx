import styles from "./DayTimeline.module.css";

type Props = {
  fromHour: number;
  toHour: number;
  share: number;
};

const TICKS = [0, 6, 12, 18, 24];

export function DayTimeline({ fromHour, toHour, share }: Props) {
  return (
    <div>
      <div className={styles.day} role="img" aria-label={`${Math.round(share * 100)}% контактов приходят в вечернее окно`}>
        <div
          className={styles.window}
          style={{ left: `${(fromHour / 24) * 100}%`, width: `${((toHour - fromHour) / 24) * 100}%` }}
        >
          {Math.round(share * 100)}%
        </div>
      </div>
      <div className={styles.ticks}>
        {TICKS.map((h) => (
          <span key={h} style={{ left: `${(h / 24) * 100}%` }}>
            {h}:00
          </span>
        ))}
      </div>
    </div>
  );
}
