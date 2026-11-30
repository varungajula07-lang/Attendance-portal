"use client";

import React from "react";
import { AttendanceRecord } from "@/types/attendance";
import { formatDisplayDate, getPeriodSlot } from "@/lib/attendanceUtils";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";

interface PeriodBreakdownTableProps {
  date: string;
  records: AttendanceRecord[];
  title?: string;
}

export function PeriodBreakdownTable({
  date,
  records,
  title,
}: PeriodBreakdownTableProps) {
  const sorted = [...records].sort((a, b) => a.period - b.period);

  if (sorted.length === 0) {
    return (
      <EmptyState
        title={`No classes recorded for ${formatDisplayDate(date)}`}
        description="This date is either a school holiday, Sunday, or attendance has not been submitted yet."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            {title ?? `Date: ${formatDisplayDate(date)}`}
          </h3>
          <p className="text-xs text-slate-500">
            Period-wise attendance record ({sorted.length} periods)
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="text-emerald-700">
            Present: {sorted.filter((r) => r.status === "Present").length}
          </span>
          <span className="text-rose-700">
            Absent: {sorted.filter((r) => r.status === "Absent").length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            <tr>
              <th className="px-5 py-3">Period</th>
              <th className="px-5 py-3">Timing</th>
              <th className="px-5 py-3">Subject</th>
              <th className="px-5 py-3">Faculty</th>
              <th className="px-5 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((rec) => {
              const slot = getPeriodSlot(rec.period);
              return (
                <tr key={rec.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-semibold text-slate-900 tabular-nums">
                    {rec.period}
                  </td>
                  <td className="px-5 py-3 text-xs text-slate-500 tabular-nums">
                    {slot.timeRange}
                  </td>
                  <td className="px-5 py-3 font-semibold text-slate-900">
                    {rec.subjectName}
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {rec.submittedByName}
                  </td>
                  <td className="px-5 py-3 text-right">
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
