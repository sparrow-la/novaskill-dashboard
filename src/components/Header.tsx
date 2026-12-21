import { PERIODS, type PeriodId } from "@/data/novaskill";
import { Segmented } from "./ui/Segmented";
import styles from "./Header.module.css";

const NAV = [
  { href: "#flow", label: "Поток" },
  { href: "#speed", label: "Скорость" },
  { href: "#funnel", label: "Воронка" },
  { href: "#load", label: "Нагрузка" },
  { href: "#staff", label: "Штат" },
];

type Props = {
  period: PeriodId;
  onPeriodChange: (id: PeriodId) => void;
};

export function Header({ period, onPeriodChange }: Props) {
  return (
    <header className={styles.bar}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.logo}>
          Nova<b>Skill</b> · отдел продаж
        </div>
        <nav className={styles.nav}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <Segmented
          ariaLabel="Период"
          options={PERIODS.map((p) => ({ value: p.id, label: p.label }))}
          value={period}
          onChange={onPeriodChange}
        />
      </div>
    </header>
  );
}
