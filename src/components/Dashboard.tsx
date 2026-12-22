"use client";

import { useState } from "react";
import { PERIODS, type PeriodId } from "@/data/novaskill";
import { Header } from "./Header";
import { FlowSection } from "./sections/FlowSection";
import { FunnelSection } from "./sections/FunnelSection";
import { HeroSection } from "./sections/HeroSection";
import { LoadSection } from "./sections/LoadSection";
import { SpeedSection } from "./sections/SpeedSection";
import { StaffSection } from "./sections/StaffSection";
import { TeamSection } from "./sections/TeamSection";
import { TimingSection } from "./sections/TimingSection";
import styles from "./Dashboard.module.css";

export function Dashboard() {
  const [periodId, setPeriodId] = useState<PeriodId>("aug");
  const period = PERIODS.find((p) => p.id === periodId) ?? PERIODS[PERIODS.length - 1];

  return (
    <>
      <Header period={periodId} onPeriodChange={setPeriodId} />
      <main>
        <HeroSection />
        <FlowSection period={periodId} onPeriodChange={setPeriodId} />
        <TimingSection />
        <TeamSection />
        <SpeedSection />
        <FunnelSection period={period} />
        <LoadSection period={period} />
        <StaffSection />
      </main>
      <footer className={styles.footer}>
        <div className="wrap">
          Источники: CRM, телефония и платформа курса, июнь–август 2026. Значения округлены.
        </div>
      </footer>
    </>
  );
}
