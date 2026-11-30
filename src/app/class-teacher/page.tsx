"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Users,
  CheckCircle2,
  XCircle,
  FileEdit,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { StatCard } from "@/components/ui/StatCard";
import { SubjectSummaryGrid } from "@/components/attendance/SubjectSummaryGrid";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";
import {
  buildSubjectSummaries,
  calculateAttendanceSummary,
  formatDisplayDate,
} from "@/lib/attendanceUtils";

export default function ClassTeacherDashboardPage() {
  const { currentUser, students, attendanceRecords, correctionRequests } =
    usePortal();

  const classId = currentUser?.assignedClassId ?? "CLS-8";
  const section = currentUser?.assignedSection ?? "A";

  const classStudents = useMemo(
    () =>
      students.filter((s) => s.classId === classId && s.section === section),
    [students, classId, section]
  );

  const classRecords = useMemo(
    () =>
      attendanceRecords.filter(
        (r) => r.classId === classId && r.section === section
      ),
    [attendanceRecords, classId, section]
  );

  const todayRecords = useMemo(
    () => classRecords.filter((r) => r.date === TODAY_DATE),
    [classRecords]
  );

  const todaySummary = useMemo(
    () => calculateAttendanceSummary(todayRecords),
    [todayRecords]
  );

  const subjectSummaries = useMemo(
    () => buildSubjectSummaries(todayRecords.length > 0 ? todayRecords : classRecords),
    [todayRecords, classRecords]
  );

  const pendingRequests = useMemo(
    () =>
      correctionRequests.filter(
        (req) =>
          req.classId === classId &&
          req.section === section &&
          req.status === "Pending"
      ),
    [correctionRequests, classId, section]
  );

  return (
    <PortalShell
      requiredRole="class_teacher"
      title="Class Teacher Dashboard"
      subtitle={`Supervising Class 8 - Section ${section} · ${formatDisplayDate(
        TODAY_DATE
      )}`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Assigned Class"
          value={`Class 8 - ${section}`}
          subtitle="Supervisor authority"
          icon={<GraduationCap className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Total Students"
          value={classStudents.length}
          subtitle="Active class roster"
          icon={<Users className="h-5 w-5" />}
          accent="blue"
        />
        <StatCard
          title="Today's Rate"
          value={`${todaySummary.percentage}%`}
          subtitle={`${todaySummary.present}/${todaySummary.total} period entries`}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          title="Today's Absences"
          value={todaySummary.absent}
          subtitle="Period absence entries"
          icon={<XCircle className="h-5 w-5" />}
          accent="rose"
        />
        <StatCard
          title="Pending Corrections"
          value={pendingRequests.length}
          subtitle="Awaiting your review"
          icon={<FileEdit className="h-5 w-5" />}
          accent="amber"
        />
      </div>

      {/* Subject-wise attendance overview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Today&apos;s Subject-wise Attendance (Class 8 - {section})
            </h2>
            <p className="text-xs text-slate-500">
              Consolidated from all Subject Teacher submissions
            </p>
          </div>
          <Link
            href="/class-teacher/subject-attendance"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
          >
            <span>Inspect all subject records</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <SubjectSummaryGrid summaries={subjectSummaries} mode="cards" />
      </div>

      {/* Pending Correction Requests Preview */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Pending Correction Requests
            </h2>
            <p className="text-xs text-slate-500">
              As Class Teacher, you are the correction authority for Class 8 -{" "}
              {section}.
            </p>
          </div>
          <Link
            href="/class-teacher/corrections"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
          >
            <span>Manage Requests</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {pendingRequests.length === 0 ? (
            <p className="px-5 py-6 text-center text-sm text-slate-500">
              All correction requests for Class 8 - {section} have been
              reviewed.
            </p>
          ) : (
            pendingRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {req.studentName}
                    </span>
                    <span className="text-xs text-slate-500">
                      (Roll {String(req.rollNumber).padStart(2, "0")})
                    </span>
                    <AttendanceStatusBadge status={req.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {req.subjectName} · Period {req.period} · {req.date} —{" "}
                    <span className="font-medium">
                      {req.currentStatus} → {req.requestedStatus}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{req.reason}</p>
                </div>

                <Link
                  href="/class-teacher/corrections"
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0f294a] hover:bg-slate-50"
                >
                  Review &amp; Correct
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </PortalShell>
  );
}
