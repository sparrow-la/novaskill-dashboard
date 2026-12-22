"use client";

import { useEffect, useState } from "react";
import { CONTRACTOR, LAUNCH, STAFFING, type Period } from "@/data/novaskill";
import { BALANCE_FROM, calcLoad, type LoadStatus } from "@/lib/calc";
import { cx, fmt } from "@/lib/format";
import { Card } from "../ui/Card";
import { Grid } from "../ui/Grid";
import { Section } from "../ui/Section";
import styles from "./LoadSection.module.css";

const LAUNCH_MULT = LAUNCH.avgContacts / STAFFING.baseContacts;
const PEAK_MULT = LAUNCH.peakContacts / STAFFING.baseContacts;
const REGULAR_DAYS = STAFFING.workDaysPerWeek - LAUNCH.durationDays;

const STATUS: Record<LoadStatus, { label: string; color: string }> = {
  deficit: { label: "Дефицит", color: "var(--red)" },
  balance: { label: "Баланс", color: "var(--accent)" },
  reserve: { label: "Резерв", color: "var(--blue)" },
};

const MANAGERS_MIN = 1;
const DAY_MIN = 1;
const DAY_MAX = LAUNCH.peakContacts;

function weekFromBase(base: number) {
  const launch = Math.round(base * LAUNCH_MULT);
  const peak = Math.round(base * PEAK_MULT);
  const peakAdj = Math.max(peak - launch, 0);
  const weekly = REGULAR_DAYS * base + LAUNCH.durationDays * launch + peakAdj;
  const avgDaily = weekly / STAFFING.workDaysPerWeek;
  return { launch, peak, peakAdj, weekly, avgDaily };
}

const MANAGERS_MAX = Math.max(30, calcLoad(weekFromBase(DAY_MAX).avgDaily, 1).minPerShift);

export function LoadSection({ period }: { period: Period }) {
  const [regularDay, setRegularDay] = useState(period.warm);
  const week = weekFromBase(regularDay);
  const [managers, setManagers] = useState(() => calcLoad(weekFromBase(period.warm).avgDaily, 1).minPerShift);

  useEffect(() => {
    setRegularDay(period.warm);
  }, [period.id, period.warm]);

  const load = calcLoad(week.avgDaily, managers);
  const regularLoad = calcLoad(regularDay, CONTRACTOR.perShift);
  const managersValue = Math.min(Math.max(managers, MANAGERS_MIN), MANAGERS_MAX);
  const status = STATUS[load.status];

  return (
    <Section
      id="load"
      eyebrow="06 · Загрузка команды"
      title="Сколько менеджеров нужно в смене?"
      lead={`Сценарий недели — допущение модели: 5 обычных дней и 2 дня запуска с пиком. Ползунок задаёт базу обычного дня, запуск и пик растут множителями августа ${LAUNCH.avgContacts} / ${STAFFING.baseContacts} и ${LAUNCH.peakContacts} / ${STAFFING.baseContacts}.`}
    >
      <Grid cols={2} wideFirst>
        <Card>
          <div className={styles.controlsHead}>
            <div>
              <div className={styles.label}>База обычного дня, контактов</div>
              <div className={`${styles.bigValue} ${styles.slot} num`}>{regularDay}</div>
            </div>
          </div>

          <input
            className={styles.slider}
            type="range"
            min={DAY_MIN}
            max={DAY_MAX}
            step={1}
            value={regularDay}
            onChange={(e) => setRegularDay(Number(e.target.value))}
            aria-label="База обычного дня, контактов"
            style={{ "--progress": `${((regularDay - DAY_MIN) / (DAY_MAX - DAY_MIN)) * 100}%` } as React.CSSProperties}
          />
          <div className={styles.scale}>
            <span>{DAY_MIN}</span>
            <span>{DAY_MAX}</span>
          </div>

          <div className={`${styles.controlsHead} ${styles.managersHead}`}>
            <div>
              <div className={styles.label}>Менеджеров в смене</div>
              <div className={`${styles.bigValue} ${styles.slot} num`}>{managersValue}</div>
            </div>
          </div>

          <input
            className={styles.slider}
            type="range"
            min={MANAGERS_MIN}
            max={MANAGERS_MAX}
            step={1}
            value={managersValue}
            onChange={(e) => setManagers(Number(e.target.value))}
            aria-label="Менеджеров в смене"
            style={
              {
                "--progress": `${((managersValue - MANAGERS_MIN) / (MANAGERS_MAX - MANAGERS_MIN)) * 100}%`,
              } as React.CSSProperties
            }
          />
          <div className={styles.scale}>
            <span>{MANAGERS_MIN}</span>
            <span>{MANAGERS_MAX}</span>
          </div>
        </Card>

        <Card>
          <div className={styles.weeklyTotal}>
            <div className={styles.label}>Контактов в неделю</div>
            <div className={`${styles.bigValue} ${styles.weeklySlot} num`}>{fmt(week.weekly)}</div>
          </div>

          <div className={styles.statusHead}>
            <div className={styles.label}>Загрузка в средний день недели с запусками</div>
            <span className={cx(styles.status, styles[load.status])}>
              {status.label} · {fmt(load.utilization * 100)}% (уровень нагрузки)
            </span>
          </div>
          <p className={styles.note}>
            Это недельный сценарий с запусками. Обычный день при средней смене подрядчика{" "}
            {fmt(CONTRACTOR.perShift, 1)} даёт {fmt(regularLoad.utilization * 100)}% — другая величина, без запусков.
          </p>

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
              <div className={`${styles.statValue} ${styles.slot} num`}>{fmt(load.hoursPerManager, 1)} ч</div>
              <div className={styles.note}>полезной работы из {STAFFING.usefulHoursPerShift} ч</div>
            </div>
            <div>
              <div className={`${styles.statValue} ${styles.slot} num`}>{fmt(load.contactsPerManager)}</div>
              <div className={styles.note}>контактов на человека в средний день недели</div>
            </div>
          </div>
        </Card>
      </Grid>
    </Section>
  );
}
