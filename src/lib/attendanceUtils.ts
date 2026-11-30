import {
  AttendanceRecord,
  AttendanceStatus,
  PeriodSlot,
  Student,
} from "@/types/attendance";
import { PERIOD_SLOTS, SCHOOL_HOLIDAYS } from "@/data/mockData";

export function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatCurrentTimestamp(): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")}`;
  const timePart = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} ${timePart}`;
}

export function getPeriodSlot(period: number): PeriodSlot {
  return (
    PERIOD_SLOTS.find((slot) => slot.period === period) ?? {
      period,
      label: `Period ${period}`,
      timeRange: "Scheduled Slot",
    }
  );
}

export function calculateAttendanceSummary(records: AttendanceRecord[]) {
  const total = records.length;
  const present = records.filter((r) => r.status === "Present").length;
  const absent = total - present;
  const percentage = total > 0 ? Math.round((present / total) * 1000) / 10 : 0;
  return { total, present, absent, percentage };
}

export interface DailyAttendanceSummary {
  date: string;
  totalPeriods: number;
  presentPeriods: number;
  absentPeriods: number;
  status: "Full Present" | "Partial" | "Absent";
  records: AttendanceRecord[];
}

export function buildDailySummaries(
  records: AttendanceRecord[]
): DailyAttendanceSummary[] {
  const byDate = new Map<string, AttendanceRecord[]>();
  for (const record of records) {
    const list = byDate.get(record.date) ?? [];
    list.push(record);
    byDate.set(record.date, list);
  }

  const summaries: DailyAttendanceSummary[] = [];
  for (const [date, dayRecords] of byDate.entries()) {
    const sorted = [...dayRecords].sort((a, b) => a.period - b.period);
    const presentPeriods = sorted.filter((r) => r.status === "Present").length;
    const absentPeriods = sorted.length - presentPeriods;
    let status: DailyAttendanceSummary["status"] = "Full Present";
    if (presentPeriods === 0) status = "Absent";
    else if (absentPeriods > 0) status = "Partial";

    summaries.push({
      date,
      totalPeriods: sorted.length,
      presentPeriods,
      absentPeriods,
      status,
      records: sorted,
    });
  }

  return summaries.sort((a, b) => b.date.localeCompare(a.date));
}

export interface SubjectAttendanceSummary {
  subjectId: string;
  subjectName: string;
  totalClasses: number;
  presentPeriods: number;
  absentPeriods: number;
  percentage: number;
}

export function buildSubjectSummaries(
  records: AttendanceRecord[]
): SubjectAttendanceSummary[] {
  const bySubject = new Map<string, AttendanceRecord[]>();
  for (const record of records) {
    const list = bySubject.get(record.subjectId) ?? [];
    list.push(record);
    bySubject.set(record.subjectId, list);
  }

  const result: SubjectAttendanceSummary[] = [];
  for (const [subjectId, subRecords] of bySubject.entries()) {
    const presentPeriods = subRecords.filter((r) => r.status === "Present").length;
    const totalClasses = subRecords.length;
    const absentPeriods = totalClasses - presentPeriods;
    const percentage =
      totalClasses > 0 ? Math.round((presentPeriods / totalClasses) * 1000) / 10 : 0;

    result.push({
      subjectId,
      subjectName: subRecords[0].subjectName,
      totalClasses,
      presentPeriods,
      absentPeriods,
      percentage,
    });
  }

  return result.sort((a, b) => a.subjectName.localeCompare(b.subjectName));
}

export type CalendarDayKind = "present" | "partial" | "absent" | "holiday";

export interface CalendarDayCell {
  isoDate: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isSunday: boolean;
  holidayLabel?: string;
  kind: CalendarDayKind;
  presentCount: number;
  absentCount: number;
  totalCount: number;
  records: AttendanceRecord[];
}

export function buildMonthlyCalendarGrid(
  year: number,
  monthZeroBased: number,
  records: AttendanceRecord[]
): CalendarDayCell[] {
  const byDate = new Map<string, AttendanceRecord[]>();
  for (const rec of records) {
    const arr = byDate.get(rec.date) ?? [];
    arr.push(rec);
    byDate.set(rec.date, arr);
  }

  const firstDayOfMonth = new Date(year, monthZeroBased, 1);
  const startWeekday = firstDayOfMonth.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthZeroBased + 1, 0).getDate();

  const cells: CalendarDayCell[] = [];

  // Leading blank/previous month padding cells
  const prevMonthDays = new Date(year, monthZeroBased, 0).getDate();
  for (let i = startWeekday - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const prevMonth = monthZeroBased === 0 ? 11 : monthZeroBased - 1;
    const prevYear = monthZeroBased === 0 ? year - 1 : year;
    const isoDate = `${prevYear}-${String(prevMonth + 1).padStart(2, "0")}-${String(
      d
    ).padStart(2, "0")}`;
    cells.push({
      isoDate,
      dayNumber: d,
      isCurrentMonth: false,
      isSunday: new Date(prevYear, prevMonth, d).getDay() === 0,
      kind: "holiday",
      presentCount: 0,
      absentCount: 0,
      totalCount: 0,
      records: [],
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, monthZeroBased, day);
    const isSunday = dateObj.getDay() === 0;
    const isoDate = `${year}-${String(monthZeroBased + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;
    const holidayLabel =
      SCHOOL_HOLIDAYS[isoDate] ?? (isSunday ? "Sunday" : undefined);
    const dayRecords = [...(byDate.get(isoDate) ?? [])].sort(
      (a, b) => a.period - b.period
    );
    const presentCount = dayRecords.filter((r) => r.status === "Present").length;
    const totalCount = dayRecords.length;
    const absentCount = totalCount - presentCount;

    let kind: CalendarDayKind = "holiday";
    if (totalCount > 0) {
      if (presentCount === totalCount) kind = "present";
      else if (presentCount === 0) kind = "absent";
      else kind = "partial";
    }

    cells.push({
      isoDate,
      dayNumber: day,
      isCurrentMonth: true,
      isSunday,
      holidayLabel,
      kind,
      presentCount,
      absentCount,
      totalCount,
      records: dayRecords,
    });
  }

  // Trailing cells to complete 35 or 42 grid
  const remaining = cells.length % 7 === 0 ? 0 : 7 - (cells.length % 7);
  for (let d = 1; d <= remaining; d++) {
    const nextMonth = monthZeroBased === 11 ? 0 : monthZeroBased + 1;
    const nextYear = monthZeroBased === 11 ? year + 1 : year;
    const isoDate = `${nextYear}-${String(nextMonth + 1).padStart(2, "0")}-${String(
      d
    ).padStart(2, "0")}`;
    cells.push({
      isoDate,
      dayNumber: d,
      isCurrentMonth: false,
      isSunday: new Date(nextYear, nextMonth, d).getDay() === 0,
      kind: "holiday",
      presentCount: 0,
      absentCount: 0,
      totalCount: 0,
      records: [],
    });
  }

  return cells;
}

export function getStudentMap(students: Student[]): Map<string, Student> {
  return new Map(students.map((s) => [s.id, s]));
}

export function computeTodaySchoolStats(
  students: Student[],
  records: AttendanceRecord[],
  date: string
) {
  const todayRecords = records.filter((r) => r.date === date);
  const studentLatestStatus = new Map<string, AttendanceStatus>();

  // Derive daily presence per student: Present if present in >=1 period today, or latest period
  const byStudent = new Map<string, AttendanceRecord[]>();
  for (const r of todayRecords) {
    const list = byStudent.get(r.studentId) ?? [];
    list.push(r);
    byStudent.set(r.studentId, list);
  }

  for (const [studentId, recs] of byStudent.entries()) {
    const presentAny = recs.some((r) => r.status === "Present");
    studentLatestStatus.set(studentId, presentAny ? "Present" : "Absent");
  }

  const markedStudents = studentLatestStatus.size;
  let presentStudents = 0;
  let absentStudents = 0;
  for (const st of studentLatestStatus.values()) {
    if (st === "Present") presentStudents += 1;
    else absentStudents += 1;
  }

  const totalPeriodRecords = todayRecords.length;
  const presentPeriodRecords = todayRecords.filter(
    (r) => r.status === "Present"
  ).length;
  const percentage =
    totalPeriodRecords > 0
      ? Math.round((presentPeriodRecords / totalPeriodRecords) * 1000) / 10
      : 0;

  return {
    totalStudents: students.length,
    markedStudents,
    presentStudents,
    absentStudents,
    attendancePercentage: percentage,
  };
}
