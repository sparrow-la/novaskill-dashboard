import styles from "./ProgressRow.module.css";

type Props = {
  label: string;
  value: number;
  color: string;
};

export function ProgressRow({ label, value, color }: Props) {
  return (
    <div className={styles.row}>
      <div className={styles.top}>
        <span>{label}</span>
        <span className="num" style={{ color }}>
          {value}%
        </span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}
