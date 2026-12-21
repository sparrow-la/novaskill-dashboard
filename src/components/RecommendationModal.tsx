"use client";

import { useEffect, useRef } from "react";
import { LAUNCH, PERIODS, SPEED } from "@/data/novaskill";
import styles from "./RecommendationModal.module.css";

const STEPS = [
  {
    title: "Месяц 1: горячие заявки — своим менеджерам",
    text: "4–5 человек, цель — ответ за 15 минут. Горячие заявки оплачиваются в 43% случаев, поэтому эффект будет виден быстрее всего.",
  },
  {
    title: "Месяц 2: добрать штат до 10 и забрать тёплый поток",
    text: "Около 2/3 смены работают с 14:00 до 23:00, чтобы закрыть окно 18:30–22:30.",
  },
  {
    title: "Месяц 3: резерв до 12 человек, подрядчик — только на запуски",
    text: "В дни запусков нужно 17–27 человек в смене. Эту разницу закрывают подрядчик и автоматика.",
  },
  {
    title: "Как поймём, что работает",
    text: `Ответ за 15 минут: с ${SPEED.within15min}% до 60% и выше. Доля диалогов среди тёплых контактов — выше 64%. Медиана первого касания — меньше 30 минут.`,
  },
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export function RecommendationModal({ open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const first = PERIODS[0];
  const last = PERIODS[PERIODS.length - 1];
  const growth = Math.round((last.warm / first.warm - 1) * 100);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reco-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className={styles.close} aria-label="Закрыть" onClick={onClose}>
          ×
        </button>
        <div className={styles.eyebrow}>Рекомендация</div>
        <h3 id="reco-title" className={styles.title}>
          Строим собственный отдел, подрядчика оставляем для пиков
        </h3>
        <p className={styles.summary}>
          Поток вырос на {growth}% (с {first.warm} до {last.warm} контактов в день), а медиана первого ответа —{" "}
          {SPEED.medianFirstTouch}. Людей у подрядчика достаточно, но процесс и график не совпадают с вечерним спросом.
          Обычный поток покрывают 12 своих менеджеров. Запуски (до {LAUNCH.peakContacts} контактов) держать в штате
          невыгодно.
        </p>
        <ol className={styles.steps}>
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className={styles.num}>{i + 1}</span>
              <b>{s.title}</b>
              <span className={styles.text}>{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
