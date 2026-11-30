"use client";

import React, { useMemo } from "react";
import { PortalShell } from "@/components/layout/PortalShell";
import { CorrectionRequestForm } from "@/components/attendance/CorrectionRequestForm";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { usePortal } from "@/context/PortalContext";
import { formatShortDate } from "@/lib/attendanceUtils";

export default function StudentCorrectionsPage() {
  const {
    currentUser,
    students,
    subjects,
    attendanceRecords,
    correctionRequests,
    settings,
    submitCorrectionRequest,
  } = usePortal();

  const studentId = currentUser?.studentId ?? "STU-2026-0801";
  const student = students.find((s) => s.id === studentId) ?? students[0];

  const myRecords = useMemo(
    () => attendanceRecords.filter((r) => r.studentId === student.id),
    [attendanceRecords, student.id]
  );

  const myRequests = useMemo(
    () => correctionRequests.filter((req) => req.studentId === student.id),
    [correctionRequests, student.id]
  );

  return (
    <PortalShell
      requiredRole="student"
      title="Correction Requests"
      subtitle="Request attendance corrections for review by your Class Teacher"
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <CorrectionRequestForm
            studentId={student.id}
            studentRecords={myRecords}
            subjects={subjects}
            periodSlots={settings.periodSlots}
            onSubmit={submitCorrectionRequest}
          />
        </div>

        <div className="xl:col-span-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
              <h3 className="text-base font-bold text-slate-900">
                My Submitted Requests ({myRequests.length})
              </h3>
              <p className="text-xs text-slate-500">
                Track approval status handled by your Class Teacher
              </p>
            </div>

            {myRequests.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="No correction requests yet"
                  description="Use the form on the left to submit a correction request."
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Date &amp; Period</th>
                      <th className="px-4 py-3">Subject</th>
                      <th className="px-4 py-3">Change</th>
                      <th className="px-4 py-3">Reason &amp; Review</th>
                      <th className="px-4 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myRequests.map((req) => (
                      <tr key={req.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <p className="font-semibold text-slate-800 tabular-nums">
                            {formatShortDate(req.date)}
                          </p>
                          <p className="text-xs text-slate-500">
                            Period {req.period}
                          </p>
                        </td>
                        <td className="px-4 py-3 font-medium text-[#0f294a]">
                          {req.subjectName}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="text-xs font-semibold text-slate-600">
                            {req.currentStatus} → {req.requestedStatus}
                          </span>
                        </td>
                        <td className="max-w-xs px-4 py-3 text-xs text-slate-600">
                          <p>{req.reason}</p>
                          {req.reviewNote && (
                            <p className="mt-1 rounded bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700">
                              Class Teacher Note: {req.reviewNote}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <AttendanceStatusBadge status={req.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
