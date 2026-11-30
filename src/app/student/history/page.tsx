"use client";

import React, { useMemo } from "react";
import { PortalShell } from "@/components/layout/PortalShell";
import { MonthlyAttendanceCalendar } from "@/components/attendance/MonthlyAttendanceCalendar";
import { usePortal } from "@/context/PortalContext";

export default function StudentHistoryPage() {
  const { currentUser, attendanceRecords } = usePortal();
  const studentId = currentUser?.studentId ?? "STU-2026-0801";

  const myRecords = useMemo(
    () => attendanceRecords.filter((r) => r.studentId === studentId),
    [attendanceRecords, studentId]
  );

  return (
    <PortalShell
      requiredRole="student"
      title="Monthly Attendance Calendar"
      subtitle="Click any date to inspect period-wise attendance details"
    >
      <MonthlyAttendanceCalendar
        records={myRecords}
        initialYear={2026}
        initialMonthZeroBased={10}
        initialSelectedDate="2026-11-30"
      />
    </PortalShell>
  );
}
