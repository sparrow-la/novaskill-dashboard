export function fmt(value: number, digits = 0): string {
  return value.toLocaleString("ru-RU", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Одна цифра после запятой только для маленьких дробных значений: 12,3 / 9 / 113. */
export function fmtAuto(value: number): string {
  return fmt(value, value < 20 && !Number.isInteger(value) ? 1 : 0);
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
