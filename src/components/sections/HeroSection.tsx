import type { Period } from "@/data/novaskill";
import { PERIODS, SPEED } from "@/data/novaskill";
import { calcStaffing } from "@/lib/calc";
import { fmt } from "@/lib/format";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import styles from "./HeroSection.module.css";

type Props = {
  period: Period;
  onShowRecommendation: () => void;
};

export function HeroSection({ period, onShowRecommendation }: Props) {
  const staffing = calcStaffing(period.warm);
  const base = PERIODS[0];
  const growth = Math.round((period.warm / base.warm - 1) * 100);

  const kpis = [
    {
      label: "Тёплых контактов в день",
      value: fmt(period.warm),
      sub: period.id === base.id ? "базовый месяц" : <><span className="text-accent">+{growth}%</span> к июню</>,
    },
    { label: "Горячих заявок в день", value: fmt(period.hot), sub: `1 на ${fmt(period.warm / period.hot, 1)} тёплых` },
    { label: "Нужно полезных часов в день", value: fmt(staffing.hours), sub: `≈ ${staffing.needPerShift} менеджеров в смене` },
    {
      label: "Медиана первого ответа",
      value: <span className="text-red">{SPEED.medianFirstTouchShort}</span>,
      sub: `за 15 минут отвечают только ${SPEED.within15min}%`,
    },
  ];

  return (
    <section className={styles.hero}>
      <div className="wrap">
        <div className={styles.eyebrow}>Отчёт для коммерческого директора · июнь–август 2026</div>
        <h1 className={styles.title}>
          Переходить на собственный отдел продаж: <span className="text-accent">да</span>
        </h1>

        <div className={styles.verdict}>
          <div className={styles.badge}>Решение</div>
          <p>
            Нанять 12 менеджеров (10 базовых + 2 в резерве), 7 человек в смене, смены сдвинуть на вечер.{" "}
            <span className="muted">Подрядчика оставить только на дни запусков.</span>
          </p>
        </div>

        <Grid cols={4}>
          {kpis.map((k) => (
            <Card key={k.label} title={k.label}>
              <div className={`${styles.kpiValue} num`}>{k.value}</div>
              <div className={styles.kpiSub}>{k.sub}</div>
            </Card>
          ))}
        </Grid>

        <div className={styles.actions}>
          <Button onClick={onShowRecommendation}>Показать рекомендацию →</Button>
          <Button variant="ghost" href="#load">
            Проверить сценарий
          </Button>
        </div>
      </div>
    </section>
  );
}
