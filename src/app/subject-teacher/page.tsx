"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Lock,
  ArrowRight,
  CheckSquare,
} from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { StatCard } from "@/components/ui/StatCard";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";
import { formatDisplayDate, getPeriodSlot } from "@/lib/attendanceUtils";

export default function SubjectTeacherDashboardPage() {
  const { currentUser, assignments, submissions } = usePortal();

  const teacherId = currentUser?.teacherId ?? "TCH-03";

  const myAssignments = useMemo(
    () =>
      assignments
        .filter((a) => a.teacherId === teacherId)
        .sort((a, b) => a.period - b.period),
    [assignments, teacherId]
  );

  const uniqueClassCount = useMemo(
    () => new Set(myAssignments.map((a) => `${a.classId}-${a.section}`)).size,
    [myAssignments]
  );

  const uniqueSubjectCount = useMemo(
    () => new Set(myAssignments.map((a) => a.subjectId)).size,
    [myAssignments]
  );

  const todayPeriodStatuses = useMemo(() => {
    return myAssignments.map((asg) => {
      const sub = submissions.find(
        (s) =>
          s.date === TODAY_DATE &&
          s.classId === asg.classId &&
          s.section === asg.section &&
          s.subjectId === asg.subjectId &&
          s.period === asg.period
      );
      return { assignment: asg, submission: sub };
    });
  }, [myAssignments, submissions]);

  const submittedTodayCount = todayPeriodStatuses.filter(
    (item) => Boolean(item.submission)
  ).length;
  const pendingTodayCount = todayPeriodStatuses.length - submittedTodayCount;

  return (
    <PortalShell
      requiredRole="subject_teacher"
      title="Subject Teacher Dashboard"
      subtitle={`Assigned schedule & roll-call status for ${formatDisplayDate(
        TODAY_DATE
      )}`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Assigned Classes"
          value={uniqueClassCount}
          subtitle="Active class-sections"
          icon={<Layers className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Assigned Subjects"
          value={uniqueSubjectCount}
          subtitle="Subjects taught"
          icon={<BookOpen className="h-5 w-5" />}
          accent="blue"
        />
        <StatCard
          title="Today's Periods"
          value={myAssignments.length}
          subtitle="Scheduled sessions"
          icon={<Clock className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Pending Attendance"
          value={pendingTodayCount}
          subtitle="Awaiting submission"
          icon={<CheckSquare className="h-5 w-5" />}
          accent="amber"
        />
        <StatCard
          title="Submitted Today"
          value={submittedTodayCount}
          subtitle="Submitted & locked"
          icon={<Lock className="h-5 w-5" />}
          accent="emerald"
        />
      </div>

      {/* Today's Assigned Periods Schedule */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Today&apos;s Assigned Periods ({formatDisplayDate(TODAY_DATE)})
            </h2>
            <p className="text-xs text-slate-500">
              Select a pending period to mark attendance, or inspect locked
              submissions.
            </p>
          </div>
          <Link
            href="/subject-teacher/mark-attendance"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
          >
            <span>Open Mark Attendance</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Period &amp; Time</th>
                <th className="px-5 py-3.5">Class &amp; Section</th>
                <th className="px-5 py-3.5">Subject</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {todayPeriodStatuses.map(({ assignment, submission }) => {
                const slot = getPeriodSlot(assignment.period);
                const query = `classId=${assignment.classId}&section=${assignment.section}&subjectId=${assignment.subjectId}&period=${assignment.period}`;
                return (
                  <tr key={assignment.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {slot.label}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {slot.timeRange}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-800">
                      {assignment.className} - Section {assignment.section}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#0f294a]">
                      {assignment.subjectName}
                    </td>
                    <td className="px-5 py-3.5">
                      {submission ? (
                        <div className="flex flex-col gap-1">
                          <AttendanceStatusBadge status="Locked" />
                          <span className="text-[11px] text-slate-500 tabular-nums">
                            {submission.presentCount}/{submission.totalStudents}{" "}
                            Present · {submission.submittedAt}
                          </span>
                        </div>
                      ) : (
                        <AttendanceStatusBadge status="Pending" />
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/subject-teacher/mark-attendance?${query}`}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          submission
                            ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            : "bg-blue-700 text-white hover:bg-blue-800"
                        }`}
                      >
                        {submission ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5 text-blue-700" />
                            <span>View Locked</span>
                          </>
                        ) : (
                          <>
                            <CheckSquare className="h-3.5 w-3.5" />
                            <span>Mark Attendance</span>
                          </>
                        )}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </PortalShell>
  );
}
