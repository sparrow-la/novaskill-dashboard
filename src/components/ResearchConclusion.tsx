import { CONTRACTOR, PERIODS, STAFFING } from "@/data/novaskill";
import { calcLoad, calcStaffing, septemberForecast, type Staffing } from "@/lib/calc";
import { fmt } from "@/lib/format";
import { Card } from "./ui/Card";
import { Grid } from "./ui/Grid";
import styles from "./ResearchConclusion.module.css";

function fmtHours(hours: number) {
  return Number.isInteger(hours) ? fmt(hours) : fmt(hours, 1);
}

export function getResearchConclusionIntro() {
  const august = PERIODS[2];
  const sep = septemberForecast();
  const sepStaff = calcStaffing(sep.warm);
  const augLoad = calcLoad(august.warm, CONTRACTOR.perShift);
  const sepLoad = calcLoad(sep.warm, CONTRACTOR.perShift);

  return {
    title: `Свой отдел нужен: у аутсорса не хватит ресурса. На сентябрь нужен штат ${sepStaff.withReserve}`,
    lead: `Обычный августовский день при средней смене подрядчика ${fmt(CONTRACTOR.perShift, 1)} ещё закрывается: загрузка ${fmt(augLoad.utilization * 100)}%. Прогноз сентября при той же смене выходит на ${fmt(sepLoad.utilization * 100)}%. Ниже расчёт штата по текущему потоку и прогнозу.`,
  };
}

function StaffBreakdown({
  staff,
  contactsLabel,
  hoursNote,
}: {
  staff: Staffing;
  contactsLabel: string;
  hoursNote: string;
}) {
  const reservePct = Math.round(STAFFING.reserveShare * 100);

  return (
    <>
      <p className={styles.meta}>{contactsLabel}</p>
      <p className={styles.meta}>{hoursNote}</p>
      <dl className={styles.calc}>
        <div>
          <dt>Расчётная потребность</dt>
          <dd>
            {staff.needPerShift} в смене
            <small>
              {fmtHours(staff.hours)} ч / {STAFFING.usefulHoursPerShift} ч
            </small>
          </dd>
        </div>
        <div>
          <dt>Базовый штат 5/2</dt>
          <dd>
            {staff.base5x2}
            <small>
              {STAFFING.shiftsPerWeek5x2} смен в неделю
            </small>
          </dd>
        </div>
        <div>
          <dt>При 6 сменах в неделю</dt>
          <dd>
            {staff.baseAlt}
            <small>сотрудник работает 6 смен</small>
          </dd>
        </div>
        <div className={styles.reserveRow}>
          <dt>Штат с резервом</dt>
          <dd>
            {staff.withReserve}
            <small>резерв {reservePct}% в модели отчёта</small>
          </dd>
        </div>
      </dl>
    </>
  );
}

export function ResearchConclusion() {
  const august = PERIODS[2];
  const augStaff = calcStaffing(august.warm);
  const sep = septemberForecast();
  const sepStaff = calcStaffing(sep.warm);
  const reservePct = Math.round(STAFFING.reserveShare * 100);

  return (
    <>
      <Card title="Допущения расчёта" className={styles.assumptions}>
        <ul className={styles.assumeList}>
          <li>
            Текущий поток требует около <b>{STAFFING.hoursPerDay} часов</b> полезной работы в день.
          </li>
          <li>
            Один менеджер даёт около <b>{STAFFING.usefulHoursPerShift} полезных часов</b> за смену.
          </li>
          <li>
            Отдел работает без выходных, <b>{STAFFING.workDaysPerWeek} дней</b> в неделю.
          </li>
          <li>
            Сотрудник работает <b>{STAFFING.shiftsPerWeekAlt} смен</b> в неделю. Базовый штат считаем при графике{" "}
            <b>5/2</b>.
          </li>
        </ul>
        <p className={styles.assumeNote}>
          Резерв {reservePct}% — допущение модели отчёта на отпуска, больничные и пики. Дни запуска считаются отдельно.
        </p>
      </Card>

      <Grid cols={2}>
        <Card title="Август, расчёт">
          <div className={`${styles.big} num`}>{augStaff.withReserve}</div>
          <div className={styles.caption}>штат с резервом</div>
          <StaffBreakdown
            staff={augStaff}
            contactsLabel={`${august.warm} тёплых контактов в день — факт августа.`}
            hoursNote={`${fmtHours(augStaff.hours)} ч полезной работы — допущение расчёта на этот поток.`}
          />
        </Card>
        <Card title="Сентябрь, прогноз" highlight>
          <div className={styles.valueRow}>
            <div className={`${styles.big} num`}>{sepStaff.withReserve}</div>
            <span className={styles.up} aria-label="рост" />
          </div>
          <div className={styles.caption}>штат с резервом</div>
          <StaffBreakdown
            staff={sepStaff}
            contactsLabel={`${sep.warm} тёплых контакта в день — прогноз при темпе +${sep.warmPacePct}%.`}
            hoursNote={`${fmtHours(sepStaff.hours)} ч полезной работы — расчёт от того же допущения на контакт.`}
          />
        </Card>
      </Grid>
    </>
  );
}
