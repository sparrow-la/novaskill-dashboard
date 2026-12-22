import { PERIODS, type PeriodId } from "@/data/novaskill";
import { Button } from "./ui/Button";
import { Segmented } from "./ui/Segmented";
import styles from "./Header.module.css";

const NAV = [
  { href: "#flow", label: "Поток" },
  { href: "#timing", label: "Время" },
  { href: "#team", label: "Команда" },
  { href: "#speed", label: "Скорость" },
  { href: "#funnel", label: "Воронка" },
  { href: "#load", label: "Нагрузка" },
  { href: "#staff", label: "Вывод" },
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
        <div className={styles.actions}>
          <Button size="sm" href="#staff">
            Показать рекомендацию
          </Button>
          <Segmented
            ariaLabel="Период"
            options={PERIODS.map((p) => ({ value: p.id, label: p.label }))}
            value={period}
            onChange={onPeriodChange}
            stretch
          />
        </div>
      </div>
    </header>
  );
}
