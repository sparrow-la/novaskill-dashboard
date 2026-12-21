import { LAUNCH, STAFFING, type Period } from "@/data/novaskill";
import { calcStaffing } from "@/lib/calc";
import { cx, fmt } from "@/lib/format";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { Section } from "../ui/Section";
import styles from "./StaffSection.module.css";

type Props = {
  period: Period;
  onShowRecommendation: () => void;
};

function People({ total, reserve = 0 }: { total: number; reserve?: number }) {
  return (
    <div className={styles.people} aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cx(styles.person, i >= total - reserve && styles.reserve)} />
      ))}
    </div>
  );
}

export function StaffSection({ period, onShowRecommendation }: Props) {
  const s = calcStaffing(period.warm);
  const { usefulHoursPerShift: shiftH, workDaysPerWeek: days, shiftsPerWeek5x2: shifts, reserveShare } = STAFFING;
  const reserveFactor = 1 + reserveShare;

  const cards = [
    {
      title: "Расчётная потребность в смене",
      value: s.needPerShift,
      formula: `${fmt(s.hours)} ч ÷ ${shiftH} ч = ${fmt(s.perShift, 1)} → ${s.needPerShift}`,
      people: <People total={s.needPerShift} />,
    },
    {
      title: "Базовый штат, график 5/2",
      value: s.base5x2,
      formula: `${fmt(s.hours)} ч × ${days} дн ÷ (${shiftH} ч × ${shifts} смен) = ${fmt((s.hours * days) / (shiftH * shifts), 1)} → ${s.base5x2}`,
      people: <People total={s.base5x2} />,
    },
    {
      title: `Штат с резервом (+${Math.round(reserveShare * 100)}%)`,
      value: s.withReserve,
      formula: `${s.base5x2} × ${fmt(reserveFactor, 1)} = ${fmt(s.base5x2 * reserveFactor, 1)} → ${s.withReserve}`,
      people: <People total={s.withReserve} reserve={s.withReserve - s.base5x2} />,
      highlight: true,
    },
  ];

  return (
    <Section
      id="staff"
      eyebrow="05 · Расчёт штата"
      title={`Нужно ${s.withReserve} человек`}
      lead={`Поток за ${period.label.toLowerCase()}: ${period.warm} контактов в день, ${fmt(s.hours)} полезных часов. Отдел работает ${days} дней в неделю.`}
    >
      <Grid cols={3}>
        {cards.map((c) => (
          <Card key={c.title} title={c.title} highlight={c.highlight}>
            <div className={`${styles.big} num`}>{c.value}</div>
            <div className={styles.formula}>{c.formula}</div>
            {c.people}
          </Card>
        ))}
      </Grid>
      <p className={styles.note}>
        Если сотрудник работает {STAFFING.shiftsPerWeekAlt} смен в неделю, базовый штат — {s.baseAlt} человек. Резерв
        покрывает отпуска, больничные и обычные пики; запуски на {LAUNCH.avgContacts}–{LAUNCH.peakContacts} контактов
        закрывает подрядчик.
      </p>
      <div className={styles.actions}>
        <Button onClick={onShowRecommendation}>Показать рекомендацию →</Button>
      </div>
    </Section>
  );
}
