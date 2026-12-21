import { cx } from "@/lib/format";
import styles from "./Card.module.css";

type Props = {
  title?: string;
  highlight?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function Card({ title, highlight, className, children }: Props) {
  return (
    <div className={cx(styles.card, highlight && styles.highlight, className)}>
      {title && <div className={styles.title}>{title}</div>}
      {children}
    </div>
  );
}
