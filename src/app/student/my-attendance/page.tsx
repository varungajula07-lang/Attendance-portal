"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, Percent, XCircle } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import {
  AttendanceFilters,
  AttendanceFilterValues,
} from "@/components/attendance/AttendanceFilters";
import { AttendanceRecordTable } from "@/components/attendance/AttendanceRecordTable";
import { StatCard } from "@/components/ui/StatCard";
import { usePortal } from "@/context/PortalContext";
import {
  calculateAttendanceSummary,
  getStudentMap,
} from "@/lib/attendanceUtils";

export default function StudentMyAttendancePage() {
  const { currentUser, students, subjects, attendanceRecords, settings } =
    usePortal();

  const studentId = currentUser?.studentId ?? "STU-2026-0801";
  const student = students.find((s) => s.id === studentId) ?? students[0];

  const [filters, setFilters] = useState<AttendanceFilterValues>({
    date: "",
    classId: student.classId,
    section: student.section,
    subjectId: "",
    period: "",
    studentId: student.id,
  });

  const studentMap = useMemo(() => getStudentMap([student]), [student]);

  const filteredRecords = useMemo(() => {
    return attendanceRecords
      .filter((r) => {
        // Enforce strict student-only access
        if (r.studentId !== student.id) return false;
        if (filters.date && r.date !== filters.date) return false;
        if (filters.subjectId && r.subjectId !== filters.subjectId) return false;
        if (filters.period && String(r.period) !== filters.period) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.period - b.period);
  }, [attendanceRecords, student.id, filters]);

  const summary = useMemo(
    () => calculateAttendanceSummary(filteredRecords),
    [filteredRecords]
  );

  return (
    <PortalShell
      requiredRole="student"
      title="My Attendance"
      subtitle={`${student.name} (${student.id}) · Personal subject and period attendance log`}
    >
      {/* Shared AttendanceFilters component (student filter hidden for self-only scope) */}
      <AttendanceFilters
        values={filters}
        onChange={setFilters}
        onReset={() =>
          setFilters({
            date: "",
            classId: student.classId,
            section: student.section,
            subjectId: "",
            period: "",
            studentId: student.id,
          })
        }
        subjects={subjects}
        periodSlots={settings.periodSlots}
        showStudentFilter={false}
        showClassFilters={false}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Matching Periods"
          value={summary.total}
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Present"
          value={summary.present}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          title="Absent"
          value={summary.absent}
          icon={<XCircle className="h-5 w-5" />}
          accent="rose"
        />
        <StatCard
          title="Attendance Rate"
          value={`${summary.percentage}%`}
          icon={<Percent className="h-5 w-5" />}
          accent="blue"
        />
      </div>

      {/* Shared AttendanceRecordTable component (same layout as Class Teacher Portal) */}
      <AttendanceRecordTable
        records={filteredRecords}
        studentMap={studentMap}
        showStudentColumn={false}
        showTeacherColumn
      />
    </PortalShell>
  );
}
