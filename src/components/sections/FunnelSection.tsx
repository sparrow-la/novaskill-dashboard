"use client";

import { useState } from "react";
import { FUNNEL, type FunnelKind, type Period } from "@/data/novaskill";
import { cx, fmtAuto } from "@/lib/format";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import { Segmented } from "../ui/Segmented";
import styles from "./FunnelSection.module.css";

const KINDS: FunnelKind[] = ["warm", "hot"];

export function FunnelSection({ period }: { period: Period }) {
  const [kind, setKind] = useState<FunnelKind>("warm");
  const funnel = FUNNEL[kind];
  const perDay = kind === "warm" ? period.warm : period.hot;
  const month = period.label.toLowerCase();
  const paid = funnel.steps[funnel.steps.length - 1].value;

  return (
    <Section
      id="funnel"
      eyebrow="03 · Воронка"
      title="Горячая заявка оплачивается в 6 раз чаще тёплого контакта"
      lead={`Из 100 ${funnel.base} до полной оплаты доходят ${paid}. Справа — сколько это в день за ${month}.`}
      actions={
        <Segmented
          ariaLabel="Тип воронки"
          tone="orange"
          options={KINDS.map((k) => ({ value: k, label: FUNNEL[k].label }))}
          value={kind}
          onChange={setKind}
        />
      }
    >
      <Card>
        <div className={cx(styles.funnel, kind === "hot" && styles.hot)}>
          {funnel.steps.map((s) => (
            <div key={s.name} className={styles.step}>
              <div className={styles.name}>{s.name}</div>
              <div className={styles.track}>
                <i className={styles.fill} style={{ width: `${Math.max(s.value, 9)}%` }}>
                  {s.value} из 100
                </i>
              </div>
              <div className={`${styles.abs} num`}>
                {fmtAuto((perDay * s.value) / 100)}
                <small>в день · {month}</small>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
}
