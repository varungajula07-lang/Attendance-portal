"use client";

import React, { useMemo, useState } from "react";
import { X } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { PeriodBreakdownTable } from "@/components/attendance/PeriodBreakdownTable";
import { usePortal } from "@/context/PortalContext";
import {
  buildDailySummaries,
  DailyAttendanceSummary,
  formatShortDate,
} from "@/lib/attendanceUtils";

export default function StudentDailyAttendancePage() {
  const { currentUser, attendanceRecords } = usePortal();
  const studentId = currentUser?.studentId ?? "STU-2026-0801";

  const myRecords = useMemo(
    () => attendanceRecords.filter((r) => r.studentId === studentId),
    [attendanceRecords, studentId]
  );

  const dailySummaries = useMemo(
    () => buildDailySummaries(myRecords),
    [myRecords]
  );

  const [selectedDay, setSelectedDay] = useState<DailyAttendanceSummary | null>(
    dailySummaries[0] ?? null
  );

  return (
    <PortalShell
      requiredRole="student"
      title="Daily Attendance History"
      subtitle="Click any school day to open the complete period-wise attendance record"
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs xl:col-span-7">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Total Periods</th>
                  <th className="px-5 py-3.5 text-right">Present</th>
                  <th className="px-5 py-3.5 text-right">Absent</th>
                  <th className="px-5 py-3.5 text-right">Daily Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dailySummaries.map((day) => {
                  const isSelected = selectedDay?.date === day.date;
                  return (
                    <tr
                      key={day.date}
                      onClick={() => setSelectedDay(day)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-blue-50/70"
                          : "hover:bg-slate-50/80"
                      }`}
                    >
                      <td className="px-5 py-3.5 font-semibold text-[#0f294a] underline-offset-2 hover:underline tabular-nums">
                        {formatShortDate(day.date)}
                      </td>
                      <td className="px-5 py-3.5 text-right text-slate-700 tabular-nums">
                        {day.totalPeriods}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-emerald-700 tabular-nums">
                        {day.presentPeriods}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-rose-700 tabular-nums">
                        {day.absentPeriods}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <AttendanceStatusBadge status={day.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-5">
          {selectedDay ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs xl:hidden">
                <span className="text-xs font-semibold text-slate-700">
                  Showing periods for {formatShortDate(selectedDay.date)}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDay(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <PeriodBreakdownTable
                date={selectedDay.date}
                records={selectedDay.records}
              />
            </div>
          ) : null}
        </div>
      </div>
    </PortalShell>
  );
}
