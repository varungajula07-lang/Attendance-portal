"use client";

import React from "react";
import { AttendanceRecord, Student } from "@/types/attendance";
import { formatShortDate, getPeriodSlot } from "@/lib/attendanceUtils";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";

interface AttendanceRecordTableProps {
  records: AttendanceRecord[];
  studentMap: Map<string, Student>;
  showStudentColumn?: boolean;
  showClassColumn?: boolean;
  showTeacherColumn?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function AttendanceRecordTable({
  records,
  studentMap,
  showStudentColumn = true,
  showClassColumn = false,
  showTeacherColumn = true,
  emptyTitle = "No attendance records match your filters",
  emptyDescription = "Try clearing the date, subject, or period filter to inspect all recorded sessions.",
}: AttendanceRecordTableProps) {
  if (records.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            <tr>
              <th className="px-4 py-3.5">Date</th>
              {showClassColumn && <th className="px-4 py-3.5">Class & Section</th>}
              {showStudentColumn && (
                <>
                  <th className="px-4 py-3.5">Roll No</th>
                  <th className="px-4 py-3.5">Student</th>
                </>
              )}
              <th className="px-4 py-3.5">Subject</th>
              <th className="px-4 py-3.5">Period</th>
              {showTeacherColumn && <th className="px-4 py-3.5">Marked By</th>}
              <th className="px-4 py-3.5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {records.map((rec) => {
              const student = studentMap.get(rec.studentId);
              const slot = getPeriodSlot(rec.period);
              return (
                <tr
                  key={rec.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-4 py-3 font-medium whitespace-nowrap text-slate-800 tabular-nums">
                    {formatShortDate(rec.date)}
                  </td>
                  {showClassColumn && (
                    <td className="px-4 py-3 whitespace-nowrap text-slate-700">
                      {rec.className} - {rec.section}
                    </td>
                  )}
                  {showStudentColumn && (
                    <>
                      <td className="px-4 py-3 font-semibold whitespace-nowrap text-slate-700 tabular-nums">
                        {student
                          ? String(student.rollNumber).padStart(2, "0")
                          : "--"}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="font-semibold text-slate-900">
                          {student?.name ?? rec.studentId}
                        </p>
                        <p className="text-xs text-slate-500">{rec.studentId}</p>
                      </td>
                    </>
                  )}
                  <td className="px-4 py-3 font-medium whitespace-nowrap text-slate-900">
                    {rec.subjectName}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-medium text-slate-800">
                      Period {rec.period}
                    </span>
                    <span className="ml-1.5 text-xs text-slate-500">
                      ({slot.timeRange})
                    </span>
                  </td>
                  {showTeacherColumn && (
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                      {rec.submittedByName}
                    </td>
                  )}
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <AttendanceStatusBadge status={rec.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
