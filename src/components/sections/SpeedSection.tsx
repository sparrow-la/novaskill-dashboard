import { SPEED } from "@/data/novaskill";
import { Card } from "../ui/Card";
import { ProgressRow } from "../ui/ProgressRow";
import { Section } from "../ui/Section";

export function SpeedSection() {
  return (
    <Section
      id="speed"
      eyebrow="04 · Скорость обработки"
      title={
        <>
          Медиана первого касания — <span className="text-red" style={{ whiteSpace: "nowrap" }}>{SPEED.medianFirstTouch}</span>
        </>
      }
    >
      <Card>
        <ProgressRow label="Получают ответ за 15 минут" value={SPEED.within15min} color="var(--red)" />
        <ProgressRow label="Получают ответ за 3 рабочих часа" value={SPEED.within3h} color="var(--orange)" />
        <ProgressRow
          label="На входящие сообщения сначала отвечает только автоматика"
          value={SPEED.botOnly}
          color="var(--red)"
        />
      </Card>
    </Section>
  );
}
