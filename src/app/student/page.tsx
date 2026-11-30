"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  Percent,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { StatCard } from "@/components/ui/StatCard";
import { SubjectSummaryGrid } from "@/components/attendance/SubjectSummaryGrid";
import { AttendanceRecordTable } from "@/components/attendance/AttendanceRecordTable";
import { usePortal } from "@/context/PortalContext";
import {
  buildSubjectSummaries,
  calculateAttendanceSummary,
  getStudentMap,
} from "@/lib/attendanceUtils";

export default function StudentDashboardPage() {
  const { currentUser, students, attendanceRecords } = usePortal();

  const studentId = currentUser?.studentId ?? "STU-2026-0801";
  const student =
    students.find((s) => s.id === studentId) ?? students[0];

  const myRecords = useMemo(
    () =>
      attendanceRecords
        .filter((r) => r.studentId === student.id)
        .sort((a, b) => b.date.localeCompare(a.date) || a.period - b.period),
    [attendanceRecords, student.id]
  );

  const summary = useMemo(
    () => calculateAttendanceSummary(myRecords),
    [myRecords]
  );

  const subjectSummaries = useMemo(
    () => buildSubjectSummaries(myRecords),
    [myRecords]
  );

  const studentMap = useMemo(() => getStudentMap([student]), [student]);

  return (
    <PortalShell
      requiredRole="student"
      title="Student Dashboard"
      subtitle={`${student.name} · ${student.id} · ${student.className} - Section ${student.section}`}
    >
      {/* Student Identity + KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Class & Section"
          value={`${student.className} - ${student.section}`}
          subtitle={`Roll No. ${String(student.rollNumber).padStart(2, "0")} · ${
            student.id
          }`}
          icon={<GraduationCap className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Overall Attendance"
          value={`${summary.percentage}%`}
          subtitle={`${summary.total} total periods conducted`}
          icon={<Percent className="h-5 w-5" />}
          accent="blue"
        />
        <StatCard
          title="Total Present Periods"
          value={summary.present}
          subtitle="Verified present periods"
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          title="Total Absent Periods"
          value={summary.absent}
          subtitle="Missed periods in term"
          icon={<XCircle className="h-5 w-5" />}
          accent="rose"
        />
      </div>

      {/* Subject-wise Attendance Summary */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Subject-wise Attendance Summary
            </h2>
            <p className="text-xs text-slate-500">
              Your personal attendance breakdown across all subjects
            </p>
          </div>
          <Link
            href="/student/subject-wise"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
          >
            <span>Detailed subject report</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <SubjectSummaryGrid summaries={subjectSummaries} mode="cards" />
      </div>

      {/* Recent Attendance History (Same table component as Class Teacher) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Recent Attendance History
            </h2>
            <p className="text-xs text-slate-500">
              Latest period-wise attendance entries for {student.name}
            </p>
          </div>
          <Link
            href="/student/my-attendance"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
          >
            <span>View all records</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <AttendanceRecordTable
          records={myRecords.slice(0, 10)}
          studentMap={studentMap}
          showStudentColumn={false}
          showTeacherColumn
        />
      </div>
    </PortalShell>
  );
}
