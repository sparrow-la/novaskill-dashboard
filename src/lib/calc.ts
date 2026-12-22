import { PERIODS, STAFFING } from "@/data/novaskill";

/** Округление вверх без артефактов плавающей точки (9.0000001 → 9). */
const ceil = (x: number) => Math.ceil(x - 1e-9);

const hoursPerContact = STAFFING.hoursPerDay / STAFFING.baseContacts;

export function requiredHours(contacts: number): number {
  return contacts * hoursPerContact;
}

/** Прогноз сентября: средний темп тёплых за июнь–август, горячие по августовской пропорции. */
export function septemberForecast() {
  const june = PERIODS[0];
  const july = PERIODS[1];
  const august = PERIODS[2];
  const warmPace = (july.warm / june.warm + august.warm / july.warm) / 2;
  const warm = Math.round(august.warm * warmPace);
  const warmPerHot = august.warm / august.hot;
  const hot = Math.round(warm / warmPerHot);
  return {
    warmPace,
    warmPacePct: Math.round((warmPace - 1) * 100),
    warm,
    hot,
    warmPerHot,
  };
}

export type ManagerCapacity = {
  minutesPerContact: number;
  warmPerShift: number;
  hotPerShift: number;
  warmPerWeek5x2: number;
};

/** Капасити одного менеджера: 7 полезных часов в смене. Горячие — внутри потока августа, 1 на 9,8 тёплых. */
export function calcManagerCapacity(augustHot: number): ManagerCapacity {
  const warmPerShift = STAFFING.usefulHoursPerShift / hoursPerContact;
  return {
    minutesPerContact: hoursPerContact * 60,
    warmPerShift,
    hotPerShift: warmPerShift * (augustHot / STAFFING.baseContacts),
    warmPerWeek5x2: warmPerShift * STAFFING.shiftsPerWeek5x2,
  };
}

export type Staffing = {
  hours: number;
  perShift: number;
  needPerShift: number;
  base5x2: number;
  baseAlt: number;
  withReserve: number;
};

export function calcStaffing(contacts: number): Staffing {
  const { usefulHoursPerShift, workDaysPerWeek, shiftsPerWeek5x2, shiftsPerWeekAlt, reserveShare } = STAFFING;
  const hours = requiredHours(contacts);
  const weeklyHours = hours * workDaysPerWeek;
  const base5x2 = ceil(weeklyHours / (usefulHoursPerShift * shiftsPerWeek5x2));
  return {
    hours,
    perShift: hours / usefulHoursPerShift,
    needPerShift: ceil(hours / usefulHoursPerShift),
    base5x2,
    baseAlt: ceil(weeklyHours / (usefulHoursPerShift * shiftsPerWeekAlt)),
    withReserve: ceil(base5x2 * (1 + reserveShare)),
  };
}

export type LoadStatus = "deficit" | "balance" | "reserve";

export type Load = {
  hours: number;
  utilization: number;
  status: LoadStatus;
  hoursPerManager: number;
  contactsPerManager: number;
  minPerShift: number;
  /** >0 — нехватка часов, <0 — простой */
  gapHours: number;
};

export const BALANCE_FROM = 0.8;

export function calcLoad(contacts: number, managers: number): Load {
  const hours = requiredHours(contacts);
  const capacity = managers * STAFFING.usefulHoursPerShift;
  const utilization = hours / capacity;
  return {
    hours,
    utilization,
    status: utilization > 1 ? "deficit" : utilization >= BALANCE_FROM ? "balance" : "reserve",
    hoursPerManager: hours / managers,
    contactsPerManager: contacts / managers,
    minPerShift: ceil(hours / STAFFING.usefulHoursPerShift),
    gapHours: hours - capacity,
  };
}
