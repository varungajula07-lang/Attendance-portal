"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";
import { getPeriodSlot } from "@/lib/attendanceUtils";

export default function SubjectTeacherClassesPage() {
  const { currentUser, assignments, students } = usePortal();
  const teacherId = currentUser?.teacherId ?? "TCH-03";

  const myAssignments = useMemo(
    () =>
      assignments
        .filter((a) => a.teacherId === teacherId)
        .sort((a, b) => a.className.localeCompare(b.className) || a.period - b.period),
    [assignments, teacherId]
  );

  return (
    <PortalShell
      requiredRole="subject_teacher"
      title="My Assigned Classes"
      subtitle="You can only view and mark attendance for your assigned classes, subjects, and periods"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {myAssignments.map((asg) => {
          const slot = getPeriodSlot(asg.period);
          const studentCount = students.filter(
            (s) => s.classId === asg.classId && s.section === asg.section
          ).length;
          const query = `classId=${asg.classId}&section=${asg.section}&subjectId=${asg.subjectId}&period=${asg.period}`;

          return (
            <div
              key={asg.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#0f294a]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {asg.subjectName}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {slot.label}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {asg.className} · Section {asg.section}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Timing: {slot.timeRange}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600 tabular-nums">
                  Enrolled Students: {studentCount}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href={`/subject-teacher/mark-attendance?${query}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
                >
                  <span>Mark Roll Call</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </PortalShell>
  );
}
