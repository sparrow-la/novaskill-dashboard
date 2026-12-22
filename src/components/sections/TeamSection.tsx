import { CONTRACTOR } from "@/data/novaskill";
import { fmt } from "@/lib/format";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { Section } from "../ui/Section";
import styles from "./TeamSection.module.css";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

const FACTS = [
  {
    value: fmt(CONTRACTOR.staff),
    label: "менеджеров в штате подрядчика",
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Icon>
    ),
  },
  {
    value: fmt(CONTRACTOR.perShift, 1),
    label: "среднее количество менеджеров в смене",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
        <path d="M16 14h.01" />
        <path d="M8 18h.01" />
        <path d="M12 18h.01" />
      </Icon>
    ),
  },
  {
    value: fmt(CONTRACTOR.callsPerManager),
    label: "попыток звонка на менеджера в день",
    icon: (
      <Icon>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
      </Icon>
    ),
  },
  {
    value: fmt(CONTRACTOR.messagesPerManager),
    label: "сообщений на менеджера в день",
    icon: (
      <Icon>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </Icon>
    ),
  },
  {
    value: `${fmt(CONTRACTOR.phoneMinutes)} мин`,
    label: "телефон полностью, включая гудки, в день",
    icon: (
      <Icon>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        <path d="M14.05 2a9 9 0 0 1 8 7.94" />
        <path d="M14.05 6A5 5 0 0 1 18 10" />
      </Icon>
    ),
  },
  {
    value: `${fmt(CONTRACTOR.activityHours, 1)} ч`,
    label: "зафиксированная активность на менеджера в день",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </Icon>
    ),
  },
];

export function TeamSection() {
  return (
    <Section id="team" eyebrow="03 · Текущая аутсорсинговая команда" title="Команда подрядчика">
      <Grid cols={3}>
        {FACTS.map((f) => (
          <Card key={f.label}>
            <div className={styles.factHead}>{f.icon}</div>
            <div className={`${styles.factValue} num`}>{f.value}</div>
            <div className={styles.factLabel}>{f.label}</div>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
