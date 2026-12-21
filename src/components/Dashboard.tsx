"use client";

import { useCallback, useState } from "react";
import { PERIODS, type PeriodId } from "@/data/novaskill";
import { Header } from "./Header";
import { RecommendationModal } from "./RecommendationModal";
import { FlowSection } from "./sections/FlowSection";
import { FunnelSection } from "./sections/FunnelSection";
import { HeroSection } from "./sections/HeroSection";
import { LoadSection } from "./sections/LoadSection";
import { SpeedSection } from "./sections/SpeedSection";
import { StaffSection } from "./sections/StaffSection";
import styles from "./Dashboard.module.css";

export function Dashboard() {
  const [periodId, setPeriodId] = useState<PeriodId>("aug");
  const [recoOpen, setRecoOpen] = useState(false);
  const period = PERIODS.find((p) => p.id === periodId) ?? PERIODS[PERIODS.length - 1];

  const openReco = useCallback(() => setRecoOpen(true), []);
  const closeReco = useCallback(() => setRecoOpen(false), []);

  return (
    <>
      <Header period={periodId} onPeriodChange={setPeriodId} />
      <main>
        <HeroSection period={period} onShowRecommendation={openReco} />
        <FlowSection period={periodId} onPeriodChange={setPeriodId} />
        <SpeedSection />
        <FunnelSection period={period} />
        <LoadSection period={period} />
        <StaffSection period={period} onShowRecommendation={openReco} />
      </main>
      <footer className={styles.footer}>
        <div className="wrap">
          Данные условные: CRM, телефония и платформа курса, июнь–август 2026. Значения округлены для наглядности.
        </div>
      </footer>
      <RecommendationModal open={recoOpen} onClose={closeReco} />
    </>
  );
}
