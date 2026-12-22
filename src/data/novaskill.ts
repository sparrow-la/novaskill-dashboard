/** Исходные данные: июнь–август 2026, CRM + телефония + платформа курса. */

export type PeriodId = "jun" | "jul" | "aug";

export type Period = {
  id: PeriodId;
  label: string;
  /** Новые тёплые контакты в день */
  warm: number;
  /** Горячие заявки в день */
  hot: number;
  /** Дней в месяце, 2026 */
  days: number;
};

export const PERIODS: Period[] = [
  { id: "jun", label: "Июнь", warm: 92, hot: 9, days: 30 },
  { id: "jul", label: "Июль", warm: 127, hot: 14, days: 31 },
  { id: "aug", label: "Август", warm: 176, hot: 18, days: 31 },
];

export const LAUNCH = {
  avgContacts: 420,
  peakContacts: 690,
  peakHot: 86,
  durationDays: 2,
};

export const EVENING = {
  share: 0.64,
  fromHour: 18.5,
  toHour: 22.5,
};

export const CONTRACTOR = {
  staff: 12,
  perShift: 9.2,
  callsPerManager: 96,
  messagesPerManager: 118,
  phoneMinutes: 128,
  activityHours: 6.2,
};

export const SPEED = {
  medianFirstTouch: "8 ч 40 мин",
  medianFirstTouchShort: "8 ч 40 м",
  within15min: 6,
  within3h: 34,
  botOnly: 65,
};

export type FunnelKind = "warm" | "hot";

export type FunnelStep = { name: string; value: number };

export const FUNNEL: Record<FunnelKind, { label: string; base: string; steps: FunnelStep[] }> = {
  warm: {
    label: "Тёплые контакты",
    base: "тёплых контактов",
    steps: [
      { name: "Пришли", value: 100 },
      { name: "Начали диалог", value: 64 },
      { name: "Оформили заказ / внесли деньги", value: 18 },
      { name: "Полностью оплатили за 14 дней", value: 7 },
    ],
  },
  hot: {
    label: "Горячие заявки",
    base: "горячих заявок",
    steps: [
      { name: "Пришли", value: 100 },
      { name: "Начали диалог", value: 82 },
      { name: "Оформили заказ / внесли деньги", value: 61 },
      { name: "Полностью оплатили за 14 дней", value: 43 },
    ],
  },
};

/** Допущения для расчёта штата. */
export const STAFFING = {
  /** Полезных часов в день на текущий поток (август) */
  hoursPerDay: 48,
  /** Поток, к которому относятся hoursPerDay */
  baseContacts: 176,
  usefulHoursPerShift: 7,
  workDaysPerWeek: 7,
  shiftsPerWeek5x2: 5,
  shiftsPerWeekAlt: 6,
  reserveShare: 0.2,
};
