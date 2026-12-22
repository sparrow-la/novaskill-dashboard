"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { FUNNEL, PERIODS, type FunnelKind, type Period } from "@/data/novaskill";
import { cx, fmt, fmtAuto } from "@/lib/format";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import { Segmented } from "../ui/Segmented";
import styles from "./FunnelSection.module.css";

const KINDS: FunnelKind[] = ["warm", "hot"];

function FunnelBar({ value, label }: { value: number; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const widthPct = Math.max(value, 12);
  const [outside, setOutside] = useState(value < 20);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const text = labelRef.current;
    if (!track || !text) return;

    const check = () => {
      const fillPx = (track.clientWidth * widthPct) / 100;
      setOutside(text.offsetWidth + 24 > fillPx);
    };

    check();
    const observer = new ResizeObserver(check);
    observer.observe(track);
    return () => observer.disconnect();
  }, [label, widthPct]);

  return (
    <div ref={trackRef} className={styles.track}>
      <i className={styles.fill} style={{ width: `${widthPct}%` }} />
      <span
        ref={labelRef}
        className={cx("num", styles.abs, outside && styles.absOutside)}
        style={outside ? { left: `calc(${widthPct}% + 8px)` } : undefined}
      >
        {label}
      </span>
    </div>
  );
}

function funnelLead(kind: FunnelKind, period: Period) {
  const funnel = FUNNEL[kind];
  const last = funnel.steps[funnel.steps.length - 1];
  const month = period.label.toLowerCase();
  return `Слева — сколько ${funnel.base} в день за ${month} доходит до этапа. Справа — конверсия к предыдущему шагу. Итоговая конверсия ${last.value}% показана в плашке ниже.`;
}

export function FunnelSection({ period }: { period: Period }) {
  const [kind, setKind] = useState<FunnelKind>("warm");
  const funnel = FUNNEL[kind];
  const perDay = kind === "warm" ? period.warm : period.hot;

  const steps = funnel.steps.map((s, i) => ({
    ...s,
    absolute: (perDay * s.value) / 100,
    stepConversion: i === 0 ? null : (s.value / funnel.steps[i - 1].value) * 100,
  }));
  const first = steps[0];
  const last = steps[steps.length - 1];

  return (
    <Section
      id="funnel"
      eyebrow="05 · Воронка"
      title="Воронка тёплых контактов и горячих заявок"
      lead={
        <span className={styles.leadStack}>
          {PERIODS.flatMap((p) =>
            KINDS.map((k) => {
              const live = k === kind && p.id === period.id;
              return (
                <span
                  key={`${p.id}-${k}`}
                  className={live ? undefined : styles.leadGhost}
                  aria-hidden={live ? undefined : true}
                >
                  {funnelLead(k, p)}
                </span>
              );
            }),
          )}
        </span>
      }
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
          <div className={styles.legend} aria-hidden>
            <span>Человек в день</span>
            <span>CR шага</span>
          </div>
          {steps.map((s) => (
            <div key={s.name} className={styles.step}>
              <div className={styles.name}>{s.name}</div>
              <FunnelBar value={s.value} label={fmtAuto(s.absolute)} />
              <div className={`${styles.conv} num`}>
                {fmt(s.stepConversion ?? 100)}%
              </div>
            </div>
          ))}
        </div>
        <div className={cx(styles.total, kind === "hot" && styles.hot)}>
          <div>
            <div className={styles.totalLabel}>Итоговая конверсия</div>
            <div className={styles.totalPath}>
              {first.name} → {last.name.toLowerCase()}
            </div>
          </div>
          <div className={`${styles.totalAbs} num`}>
            {fmtAuto(first.absolute)} → {fmtAuto(last.absolute)}
            <small>человек в день</small>
          </div>
          <div className={`${styles.totalConv} num`}>{last.value}%</div>
        </div>
      </Card>
    </Section>
  );
}
