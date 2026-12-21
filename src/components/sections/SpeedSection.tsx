import { CONTRACTOR, SPEED, STAFFING } from "@/data/novaskill";
import { fmt } from "@/lib/format";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { ProgressRow } from "../ui/ProgressRow";
import { Section } from "../ui/Section";
import styles from "./SpeedSection.module.css";

export function SpeedSection() {
  const activity = CONTRACTOR.perShift * CONTRACTOR.activityHours;
  const facts = [
    { value: fmt(CONTRACTOR.staff), label: "менеджеров в штате" },
    { value: fmt(CONTRACTOR.perShift, 1), label: "в среднем в смене" },
    { value: `${fmt(CONTRACTOR.activityHours, 1)} ч`, label: "активность на человека" },
    { value: `${CONTRACTOR.callsPerManager} / ${CONTRACTOR.messagesPerManager}`, label: "звонков / сообщений на человека в день" },
  ];

  return (
    <Section
      id="speed"
      eyebrow="02 · Скорость обработки — главная проблема"
      title={
        <>
          Клиент ждёт ответа <span className="text-red">{SPEED.medianFirstTouch}</span>
        </>
      }
      lead="Вечерние заявки обрабатываются на следующий день. Пока клиент ждёт, его интерес остывает."
    >
      <Grid cols={2} wideFirst>
        <Card>
          <ProgressRow label="Ответ в течение 15 минут" value={SPEED.within15min} color="var(--red)" />
          <ProgressRow label="Ответ в течение 3 рабочих часов" value={SPEED.within3h} color="var(--orange)" />
          <ProgressRow label="Первым отвечает только автоматика" value={SPEED.botOnly} color="var(--red)" />
        </Card>
        <Card title="Подрядчик: мощности хватает, графика — нет">
          <div className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label}>
                <div className={`${styles.factValue} num`}>{f.value}</div>
                <div className={styles.factLabel}>{f.label}</div>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            {fmt(CONTRACTOR.perShift, 1)} человека × {fmt(CONTRACTOR.activityHours, 1)} ч ≈ <b>{fmt(activity)} ч</b>{" "}
            активности при потребности <b>{STAFFING.hoursPerDay} ч</b>. Людей хватает, но они работают не тогда, когда
            приходят клиенты.
          </p>
        </Card>
      </Grid>
    </Section>
  );
}
