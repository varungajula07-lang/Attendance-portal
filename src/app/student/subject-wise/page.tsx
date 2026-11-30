"use client";

import React, { useMemo } from "react";
import { PortalShell } from "@/components/layout/PortalShell";
import { SubjectSummaryGrid } from "@/components/attendance/SubjectSummaryGrid";
import { usePortal } from "@/context/PortalContext";
import { buildSubjectSummaries } from "@/lib/attendanceUtils";

export default function StudentSubjectWisePage() {
  const { currentUser, attendanceRecords } = usePortal();
  const studentId = currentUser?.studentId ?? "STU-2026-0801";

  const myRecords = useMemo(
    () => attendanceRecords.filter((r) => r.studentId === studentId),
    [attendanceRecords, studentId]
  );

  const subjectSummaries = useMemo(
    () => buildSubjectSummaries(myRecords),
    [myRecords]
  );

  return (
    <PortalShell
      requiredRole="student"
      title="Subject-wise Attendance"
      subtitle="Classes conducted, present periods, absent periods, and subject attendance percentages"
    >
      <SubjectSummaryGrid summaries={subjectSummaries} mode="table" />
      <SubjectSummaryGrid summaries={subjectSummaries} mode="cards" />
    </PortalShell>
  );
}
