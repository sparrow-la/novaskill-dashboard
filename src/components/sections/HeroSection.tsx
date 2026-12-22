import { septemberForecast, calcStaffing } from "@/lib/calc";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  const sepStaff = calcStaffing(septemberForecast().warm);

  return (
    <section className={styles.hero}>
      <div className="wrap">
        <h1 className={styles.title}>
          Исследование нагрузки менеджеров продаж NovaSkill за период июнь–август 2026
        </h1>
        <p className={styles.goal}>
          Цель: определить необходимость перехода от внешнего отдела продаж к созданию собственного
        </p>
        <p className={styles.decision}>
          Решение: готовить собственный отдел. На прогноз сентября нужен штат{" "}
          <b>{sepStaff.withReserve}</b> человек с резервом.
        </p>
      </div>
    </section>
  );
}
