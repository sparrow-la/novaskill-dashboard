import { LAUNCH, PERIODS, type PeriodId } from "@/data/novaskill";
import { septemberForecast } from "@/lib/calc";
import { BarChart } from "../charts/BarChart";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import styles from "./FlowSection.module.css";

type Props = {
  period: PeriodId;
  onPeriodChange: (id: PeriodId) => void;
};

export function FlowSection({ period, onPeriodChange }: Props) {
  const select = (key: string) => onPeriodChange(key as PeriodId);
  const [june, july, august] = PERIODS;
  const warmJul = Math.round((july.warm / june.warm - 1) * 100);
  const warmAug = Math.round((august.warm / july.warm - 1) * 100);
  const hotJul = Math.round((july.hot / june.hot - 1) * 100);
  const hotAug = Math.round((august.hot / july.hot - 1) * 100);
  const sep = septemberForecast();
  const warmPacePct = sep.warmPacePct;
  const warmSep = sep.warm;
  const warmPerHot = sep.warmPerHot;
  const hotSep = sep.hot;
  const hotSepGrowth = Math.round((hotSep / august.hot - 1) * 100);

  return (
    <Section
      id="flow"
      eyebrow="01 · Поток обращений и горячих заявок"
      title="Поток по месяцам"
      lead={
        <span className={styles.lead}>
          Прогнозируемый сценарий сентября: тёплые около {warmSep} в день при среднем темпе +{warmPacePct}%, горячие около {hotSep} при 1 заявке на{" "}
          {warmPerHot.toLocaleString("ru-RU", { maximumFractionDigits: 1 })} тёплых.
        </span>
      }
    >
      <Card title="Тёплые контакты и горячие заявки в день">
        <BarChart
          months={[
            { key: june.id, label: june.label, warm: june.warm, hot: june.hot, warmGrowth: null, hotGrowth: null },
            { key: july.id, label: july.label, warm: july.warm, hot: july.hot, warmGrowth: warmJul, hotGrowth: hotJul },
            {
              key: august.id,
              label: august.label,
              warm: august.warm,
              hot: august.hot,
              warmGrowth: warmAug,
              hotGrowth: hotAug,
            },
            {
              key: "sep",
              label: "Сентябрь",
              warm: warmSep,
              hot: hotSep,
              warmGrowth: warmPacePct,
              hotGrowth: hotSepGrowth,
              forecast: true,
            },
          ]}
          activeKey={period}
          onSelect={select}
        />
        <p className={styles.note}>
          В дни живого запуска: в среднем <b>{LAUNCH.avgContacts}</b> новых контактов, пик — <b>{LAUNCH.peakContacts}</b>.
          Пиковое количество горячих заявок за день — <b>{LAUNCH.peakHot}</b>. В августе одна горячая заявка приходится
          примерно на <b>9,8</b> нового тёплого контакта.
        </p>
      </Card>
    </Section>
  );
}
