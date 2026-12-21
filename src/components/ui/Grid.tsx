import { cx } from "@/lib/format";
import styles from "./Grid.module.css";

type Props = {
  cols: 2 | 3 | 4;
  /** Для cols=2: левая колонка шире правой */
  wideFirst?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function Grid({ cols, wideFirst, className, children }: Props) {
  return (
    <div className={cx(styles.grid, styles[`c${cols}`], wideFirst && styles.wideFirst, className)}>{children}</div>
  );
}
