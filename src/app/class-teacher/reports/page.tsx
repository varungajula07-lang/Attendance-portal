"use client";

import React, { useMemo } from "react";
import { PortalShell } from "@/components/layout/PortalShell";
import { SubjectSummaryGrid } from "@/components/attendance/SubjectSummaryGrid";
import { StudentTable } from "@/components/attendance/StudentTable";
import { usePortal } from "@/context/PortalContext";
import { buildSubjectSummaries } from "@/lib/attendanceUtils";

export default function ClassTeacherReportsPage() {
  const { currentUser, students, attendanceRecords } = usePortal();

  const classId = currentUser?.assignedClassId ?? "CLS-8";
  const section = currentUser?.assignedSection ?? "A";

  const classStudents = useMemo(
    () =>
      students
        .filter((s) => s.classId === classId && s.section === section)
        .sort((a, b) => a.rollNumber - b.rollNumber),
    [students, classId, section]
  );

  const classRecords = useMemo(
    () =>
      attendanceRecords.filter(
        (r) => r.classId === classId && r.section === section
      ),
    [attendanceRecords, classId, section]
  );

  const subjectSummaries = useMemo(
    () => buildSubjectSummaries(classRecords),
    [classRecords]
  );

  const attendancePercentages = useMemo(() => {
    const map = new Map<string, number>();
    for (const st of classStudents) {
      const recs = classRecords.filter((r) => r.studentId === st.id);
      const present = recs.filter((r) => r.status === "Present").length;
      const pct =
        recs.length > 0 ? Math.round((present / recs.length) * 1000) / 10 : 100;
      map.set(st.id, pct);
    }
    return map;
  }, [classStudents, classRecords]);

  return (
    <PortalShell
      requiredRole="class_teacher"
      title={`Class Attendance Reports · Class 8 - Section ${section}`}
      subtitle="Monthly subject-wise and student-wise attendance breakdown"
    >
      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Subject-wise Cumulative Summary (November 2026)
        </h2>
        <SubjectSummaryGrid summaries={subjectSummaries} mode="table" />
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Student-wise Attendance Standing
        </h2>
        <StudentTable
          students={classStudents}
          attendancePercentages={attendancePercentages}
        />
      </div>
    </PortalShell>
  );
}
