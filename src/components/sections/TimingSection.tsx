import { EVENING, LAUNCH } from "@/data/novaskill";
import { DayTimeline } from "../charts/DayTimeline";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { Section } from "../ui/Section";
import styles from "./TimingSection.module.css";

export function TimingSection() {
  return (
    <Section id="timing" eyebrow="02 · Когда приходит поток" title="64% контактов приходят с 18:30 до 22:30">
      <Grid cols={2} wideFirst>
        <Card title="Окно прихода контактов">
          <DayTimeline fromHour={EVENING.fromHour} toHour={EVENING.toHour} share={EVENING.share} />
          <p className={styles.note}>
            <b>{Math.round(EVENING.share * 100)}% контактов</b> приходят с 18:30 до 22:30.
          </p>
        </Card>
        <Card>
          <div className={styles.facts}>
            <div>
              <div className={`${styles.factValue} num`}>7 дней</div>
              <div className={styles.factLabel}>отдел обрабатывает заявки каждую неделю</div>
            </div>
            <div>
              <div className={`${styles.factValue} num`}>{LAUNCH.durationDays} дня</div>
              <div className={styles.factLabel}>обычно длится пиковая нагрузка запуска</div>
            </div>
          </div>
        </Card>
      </Grid>
    </Section>
  );
}
