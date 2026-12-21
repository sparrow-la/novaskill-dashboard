import { EVENING, LAUNCH, PERIODS, type PeriodId } from "@/data/novaskill";
import { BarChart } from "../charts/BarChart";
import { DayTimeline } from "../charts/DayTimeline";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { Section } from "../ui/Section";
import styles from "./FlowSection.module.css";

type Props = {
  period: PeriodId;
  onPeriodChange: (id: PeriodId) => void;
};

export function FlowSection({ period, onPeriodChange }: Props) {
  const select = (key: string) => onPeriodChange(key as PeriodId);

  return (
    <Section
      id="flow"
      eyebrow="01 · Поток"
      title="За три месяца поток почти удвоился"
      lead="Нажмите на столбец или переключите период вверху страницы."
    >
      <Grid cols={3}>
        <Card title="Новые тёплые контакты в день">
          <BarChart
            bars={PERIODS.map((p) => ({ key: p.id, label: p.label, value: p.warm }))}
            activeKey={period}
            onSelect={select}
          />
        </Card>
        <Card title="Горячие заявки в день">
          <BarChart
            bars={PERIODS.map((p) => ({ key: p.id, label: p.label, value: p.hot }))}
            activeKey={period}
            onSelect={select}
            tone="orange"
          />
        </Card>
        <Card title="Когда приходят контакты">
          <DayTimeline fromHour={EVENING.fromHour} toHour={EVENING.toHour} share={EVENING.share} />
          <p className={styles.note}>
            <b>{Math.round(EVENING.share * 100)}% контактов</b> приходят с 18:30 до 22:30, когда рабочий день у
            большинства уже закончен.
          </p>
          <p className={styles.note}>
            Запуски: в среднем <b>{LAUNCH.avgContacts}</b> контактов в день, пик <b>{LAUNCH.peakContacts}</b>, до{" "}
            <b>{LAUNCH.peakHot}</b> горячих заявок. Пик длится около {LAUNCH.durationDays} дней.
          </p>
        </Card>
      </Grid>
    </Section>
  );
}
