import { STAFFING } from "@/data/novaskill";

/** Округление вверх без артефактов плавающей точки (9.0000001 → 9). */
const ceil = (x: number) => Math.ceil(x - 1e-9);

const hoursPerContact = STAFFING.hoursPerDay / STAFFING.baseContacts;

export function requiredHours(contacts: number): number {
  return contacts * hoursPerContact;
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
