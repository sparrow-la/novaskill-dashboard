"use client";

import { useState } from "react";
import { CONTRACTOR, LAUNCH, STAFFING, type Period } from "@/data/novaskill";
import { BALANCE_FROM, calcLoad, type LoadStatus } from "@/lib/calc";
import { cx, fmt } from "@/lib/format";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { Section } from "../ui/Section";
import { Segmented } from "../ui/Segmented";
import styles from "./LoadSection.module.css";

type DayType = "regular" | "launch" | "peak";

const DAY_TYPES: { value: DayType; label: string }[] = [
  { value: "regular", label: "Обычный день" },
  { value: "launch", label: `Запуск · ${LAUNCH.avgContacts}` },
  { value: "peak", label: `Пик · ${LAUNCH.peakContacts}` },
];

const STATUS: Record<LoadStatus, { label: string; color: string }> = {
  deficit: { label: "Дефицит", color: "var(--red)" },
  balance: { label: "Баланс", color: "var(--accent)" },
  reserve: { label: "Резерв", color: "var(--blue)" },
};

const PRESETS = [
  { n: 7, label: "7 · рекомендуемо" },
  { n: 9, label: "9 · как у подрядчика" },
  { n: 5, label: "5 · экономия" },
];

const MIN = 3;
const MAX = 30;

export function LoadSection({ period }: { period: Period }) {
  const [managers, setManagers] = useState(7);
  const [dayType, setDayType] = useState<DayType>("regular");

  const contacts =
    dayType === "launch" ? LAUNCH.avgContacts : dayType === "peak" ? LAUNCH.peakContacts : period.warm;
  const load = calcLoad(contacts, managers);
  const status = STATUS[load.status];

  const scenario =
    dayType === "regular"
      ? period.label.toLowerCase()
      : dayType === "launch"
        ? "средний день запуска"
        : "пиковый день запуска";

  let verdict: string;
  if (load.status === "deficit") verdict = `Не хватает ${fmt(load.gapHours)} ч в день — ответы будут уходить на следующий день.`;
  else if (load.status === "balance") verdict = "Команда загружена ровно, запас небольшой.";
  else verdict = `Свободно ${fmt(-load.gapHours)} ч в день — переплата за простой.`;

  return (
    <Section
      id="load"
      eyebrow="04 · Сценарий загрузки"
      title="Сколько менеджеров нужно в смене?"
      lead={`Передвиньте ползунок. Расчёт: ${STAFFING.hoursPerDay} полезных часов в день на поток августа (${STAFFING.baseContacts} контактов), один менеджер даёт ${STAFFING.usefulHoursPerShift} полезных часов за смену.`}
    >
      <Grid cols={2} wideFirst>
        <Card>
          <div className={styles.controlsHead}>
            <div>
              <div className={styles.label}>Менеджеров в смене</div>
              <div className={`${styles.bigValue} num`}>{managers}</div>
            </div>
            <Segmented ariaLabel="Тип дня" options={DAY_TYPES} value={dayType} onChange={setDayType} />
          </div>

          <input
            className={styles.slider}
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={managers}
            onChange={(e) => setManagers(Number(e.target.value))}
            aria-label="Менеджеров в смене"
            style={{ "--progress": `${((managers - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties}
          />
          <div className={styles.scale}>
            <span>{MIN}</span>
            <span>{MAX}</span>
          </div>
          <p className={styles.note}>У подрядчика сейчас в среднем {fmt(CONTRACTOR.perShift, 1)} человека в смене.</p>

          <div className={styles.presets}>
            {PRESETS.map((p) => (
              <Button key={p.n} variant="ghost" size="sm" onClick={() => setManagers(p.n)}>
                {p.label}
              </Button>
            ))}
          </div>
        </Card>

        <Card>
          <div className={styles.statusHead}>
            <div className={styles.label}>Загрузка одного менеджера</div>
            <span className={cx(styles.status, styles[load.status])}>
              {status.label} · {fmt(load.utilization * 100)}%
            </span>
          </div>

          <div className={styles.gauge}>
            <div
              className={styles.gaugeFill}
              style={{ width: `${Math.min(load.utilization, 1) * 100}%`, background: status.color }}
            />
            <div className={styles.gaugeMark} style={{ left: `${BALANCE_FROM * 100}%` }} />
          </div>
          <div className={styles.gaugeScale}>
            <span>0%</span>
            <span style={{ left: `${BALANCE_FROM * 100}%` }}>{BALANCE_FROM * 100}%</span>
            <span>100%+</span>
          </div>

          <div className={styles.stats}>
            <div>
              <div className={`${styles.statValue} num`}>{fmt(load.hoursPerManager, 1)} ч</div>
              <div className={styles.note}>полезной работы из {STAFFING.usefulHoursPerShift} ч</div>
            </div>
            <div>
              <div className={`${styles.statValue} num`}>{fmt(load.contactsPerManager)}</div>
              <div className={styles.note}>контактов на человека в день</div>
            </div>
          </div>

          <p className={styles.note}>
            Сценарий: {scenario}, {contacts} контактов → {fmt(load.hours)} ч работы, нужно минимум {load.minPerShift} в
            смене. {verdict}
            {dayType !== "regular" &&
              ` Пик длится около ${LAUNCH.durationDays} дней — его выгоднее отдать подрядчику, чем держать людей в штате.`}
          </p>
        </Card>
      </Grid>
    </Section>
  );
}
