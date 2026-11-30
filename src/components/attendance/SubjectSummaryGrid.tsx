"use client";

import React from "react";
import { SubjectAttendanceSummary } from "@/lib/attendanceUtils";

interface SubjectSummaryGridProps {
  summaries: SubjectAttendanceSummary[];
  mode?: "cards" | "table";
}

export function SubjectSummaryGrid({
  summaries,
  mode = "table",
}: SubjectSummaryGridProps) {
  if (mode === "cards") {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {summaries.map((item) => {
          const barColor =
            item.percentage >= 85
              ? "bg-emerald-500"
              : item.percentage >= 75
              ? "bg-amber-500"
              : "bg-rose-500";
          return (
            <div
              key={item.subjectId}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.subjectName}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.totalClasses} classes conducted
                  </p>
                </div>
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#0f294a] tabular-nums">
                  {item.percentage}%
                </span>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${barColor}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-medium text-emerald-700 tabular-nums">
                  Present: {item.presentPeriods}
                </span>
                <span className="font-medium text-rose-700 tabular-nums">
                  Absent: {item.absentPeriods}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            <tr>
              <th className="px-5 py-3.5">Subject Name</th>
              <th className="px-5 py-3.5 text-right">Classes Conducted</th>
              <th className="px-5 py-3.5 text-right">Present Periods</th>
              <th className="px-5 py-3.5 text-right">Absent Periods</th>
              <th className="px-5 py-3.5 text-right">Attendance %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {summaries.map((item) => {
              const pctBadge =
                item.percentage >= 85
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : item.percentage >= 75
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-rose-50 text-rose-700 border-rose-200";
              return (
                <tr key={item.subjectId} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {item.subjectName}
                  </td>
                  <td className="px-5 py-3.5 text-right font-medium text-slate-700 tabular-nums">
                    {item.totalClasses}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-emerald-700 tabular-nums">
                    {item.presentPeriods}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-rose-700 tabular-nums">
                    {item.absentPeriods}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums ${pctBadge}`}
                    >
                      {item.percentage}%
                    </span>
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
