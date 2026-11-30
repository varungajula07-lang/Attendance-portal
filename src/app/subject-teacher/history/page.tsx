"use client";

import React, { useMemo, useState } from "react";
import { Eye, X } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { usePortal } from "@/context/PortalContext";
import { AttendanceSubmission } from "@/types/attendance";
import { formatShortDate, getStudentMap } from "@/lib/attendanceUtils";

export default function SubjectTeacherHistoryPage() {
  const { currentUser, submissions, attendanceRecords, students } = usePortal();
  const teacherId = currentUser?.teacherId ?? "TCH-03";
  const studentMap = useMemo(() => getStudentMap(students), [students]);

  const mySubmissions = useMemo(
    () =>
      submissions
        .filter((s) => s.teacherId === teacherId)
        .sort((a, b) => b.date.localeCompare(a.date) || a.period - b.period),
    [submissions, teacherId]
  );

  const [selectedSubmission, setSelectedSubmission] =
    useState<AttendanceSubmission | null>(null);

  const selectedRecords = useMemo(() => {
    if (!selectedSubmission) return [];
    return attendanceRecords
      .filter(
        (r) =>
          r.date === selectedSubmission.date &&
          r.classId === selectedSubmission.classId &&
          r.section === selectedSubmission.section &&
          r.subjectId === selectedSubmission.subjectId &&
          r.period === selectedSubmission.period
      )
      .sort((a, b) => {
        const ra = studentMap.get(a.studentId)?.rollNumber ?? 0;
        const rb = studentMap.get(b.studentId)?.rollNumber ?? 0;
        return ra - rb;
      });
  }, [selectedSubmission, attendanceRecords, studentMap]);

  return (
    <PortalShell
      requiredRole="subject_teacher"
      title="Submission History"
      subtitle="Read-only archive of locked attendance submissions (cannot be edited after submission)"
    >
      {mySubmissions.length === 0 ? (
        <EmptyState
          title="No submitted sessions yet"
          description="Submitted and locked attendance records will appear here."
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Class &amp; Section</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Period</th>
                  <th className="px-5 py-3.5">Summary</th>
                  <th className="px-5 py-3.5">Submitted At</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mySubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-slate-900 tabular-nums">
                      {formatShortDate(sub.date)}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {sub.className} - {sub.section}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#0f294a]">
                      {sub.subjectName}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700 tabular-nums">
                      Period {sub.period}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold tabular-nums">
                      <span className="text-emerald-700">
                        {sub.presentCount} P
                      </span>{" "}
                      /{" "}
                      <span className="text-rose-700">{sub.absentCount} A</span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                      {sub.submittedAt}
                    </td>
                    <td className="px-5 py-3.5">
                      <AttendanceStatusBadge status="Locked" />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedSubmission(sub)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Read-only Inspection Modal */}
      {selectedSubmission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedSubmission.className} - Section{" "}
                    {selectedSubmission.section} ·{" "}
                    {selectedSubmission.subjectName}
                  </h3>
                  <AttendanceStatusBadge status="Locked" />
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Date: {formatShortDate(selectedSubmission.date)} · Period{" "}
                  {selectedSubmission.period} · Submitted{" "}
                  {selectedSubmission.submittedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-5">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Roll No</th>
                    <th className="px-4 py-2.5">Student Name</th>
                    <th className="px-4 py-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedRecords.map((rec) => {
                    const st = studentMap.get(rec.studentId);
                    return (
                      <tr key={rec.id}>
                        <td className="px-4 py-2.5 font-semibold text-slate-700 tabular-nums">
                          {st ? String(st.rollNumber).padStart(2, "0") : "--"}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-slate-900">
                          {st?.name ?? rec.studentId}
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <AttendanceStatusBadge status={rec.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
