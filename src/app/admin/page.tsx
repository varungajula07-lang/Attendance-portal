"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  Layers,
  Grid,
  Percent,
  CheckCircle2,
  XCircle,
  Activity,
  ArrowRight,
} from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { StatCard } from "@/components/ui/StatCard";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";
import { computeTodaySchoolStats, formatDisplayDate } from "@/lib/attendanceUtils";

export default function AdminDashboardPage() {
  const {
    classes,
    students,
    teachers,
    attendanceRecords,
    submissions,
    activityLog,
    correctionRequests,
  } = usePortal();

  const totalSections = useMemo(
    () => classes.reduce((acc, c) => acc + c.sections.length, 0),
    [classes]
  );

  const todayStats = useMemo(
    () => computeTodaySchoolStats(students, attendanceRecords, TODAY_DATE),
    [students, attendanceRecords]
  );

  const pendingCorrections = correctionRequests.filter(
    (r) => r.status === "Pending"
  ).length;

  return (
    <PortalShell
      requiredRole="admin"
      title="Admin Dashboard"
      subtitle={`School-wide attendance overview · ${formatDisplayDate(TODAY_DATE)}`}
    >
      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={students.length}
          subtitle="Active enrolled students"
          icon={<Users className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Total Teachers"
          value={teachers.length}
          subtitle="Subject & class faculty"
          icon={<UserCheck className="h-5 w-5" />}
          accent="blue"
        />
        <StatCard
          title="Total Classes"
          value={classes.length}
          subtitle="Nursery to Class 10+"
          icon={<Layers className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Total Sections"
          value={totalSections}
          subtitle="Across all active grades"
          icon={<Grid className="h-5 w-5" />}
          accent="blue"
        />
      </div>

      {/* Today's Attendance Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Today's Attendance %"
          value={`${todayStats.attendancePercentage}%`}
          subtitle={`${todayStats.markedStudents} students with marked periods today`}
          icon={<Percent className="h-5 w-5" />}
          accent="blue"
        />
        <StatCard
          title="Present Students Today"
          value={todayStats.presentStudents}
          subtitle="Attended scheduled sessions"
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          title="Absent Students Today"
          value={todayStats.absentStudents}
          subtitle="Marked absent across today's sessions"
          icon={<XCircle className="h-5 w-5" />}
          accent="rose"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Attendance Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#0f294a]" />
              <h2 className="text-base font-bold text-slate-900">
                Recent Attendance Activity
              </h2>
            </div>
            <Link
              href="/admin/attendance"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              <span>View all records</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {activityLog.slice(0, 6).map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-slate-400 tabular-nums">
                  {item.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* School Overview & Quick Management Links */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Today&apos;s Submission Snapshot
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5">
                <span className="text-slate-600">Period Logs Submitted Today</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {submissions.filter((s) => s.date === TODAY_DATE).length}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5">
                <span className="text-slate-600">Total Locked Submissions</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {submissions.filter((s) => s.locked).length}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-amber-50/80 px-3.5 py-2.5">
                <span className="text-amber-900">Pending Correction Requests</span>
                <span className="font-bold text-amber-800 tabular-nums">
                  {pendingCorrections}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Quick Administrative Actions
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Link
                href="/admin/classes"
                className="rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                + Add Class / Section
              </Link>
              <Link
                href="/admin/assignments"
                className="rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                Assign Subject Teacher
              </Link>
              <Link
                href="/admin/attendance"
                className="rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                Inspect School Attendance
              </Link>
              <Link
                href="/admin/reports"
                className="rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                View Monthly Reports
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
