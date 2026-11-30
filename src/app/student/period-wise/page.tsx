"use client";

import React, { useMemo, useState } from "react";
import { Calendar } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { PeriodBreakdownTable } from "@/components/attendance/PeriodBreakdownTable";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";

export default function StudentPeriodWisePage() {
  const { currentUser, attendanceRecords } = usePortal();
  const studentId = currentUser?.studentId ?? "STU-2026-0801";
  const [selectedDate, setSelectedDate] = useState(TODAY_DATE);

  const dateRecords = useMemo(
    () =>
      attendanceRecords
        .filter((r) => r.studentId === studentId && r.date === selectedDate)
        .sort((a, b) => a.period - b.period),
    [attendanceRecords, studentId, selectedDate]
  );

  return (
    <PortalShell
      requiredRole="student"
      title="Period-wise Attendance History"
      subtitle="Select any school date to inspect attendance for each individual period"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f294a]/10 text-[#0f294a]">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Select Attendance Date
            </p>
            <p className="text-xs text-slate-600">
              View Period 1 through Period 6 subject records
            </p>
          </div>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <PeriodBreakdownTable date={selectedDate} records={dateRecords} />
    </PortalShell>
  );
}
