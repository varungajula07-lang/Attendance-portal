"use client";

import React from "react";
import { Student } from "@/types/attendance";
import { EmptyState } from "@/components/ui/EmptyState";

interface StudentTableProps {
  students: Student[];
  attendancePercentages?: Map<string, number>;
  onSelectStudent?: (student: Student) => void;
}

export function StudentTable({
  students,
  attendancePercentages,
  onSelectStudent,
}: StudentTableProps) {
  if (students.length === 0) {
    return (
      <EmptyState
        title="No students found"
        description="Adjust your search query or class/section filter to view enrolled students."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            <tr>
              <th className="px-5 py-3.5">Roll No</th>
              <th className="px-5 py-3.5">Student ID</th>
              <th className="px-5 py-3.5">Student Name</th>
              <th className="px-5 py-3.5">Class</th>
              <th className="px-5 py-3.5">Section</th>
              {attendancePercentages && (
                <th className="px-5 py-3.5 text-right">Attendance %</th>
              )}
              {onSelectStudent && (
                <th className="px-5 py-3.5 text-right">Action</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((st) => {
              const pct = attendancePercentages?.get(st.id);
              const pctColor =
                pct === undefined
                  ? "bg-slate-100 text-slate-600"
                  : pct >= 85
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : pct >= 75
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-rose-50 text-rose-700 border-rose-200";
              return (
                <tr key={st.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-semibold text-slate-800 tabular-nums">
                    {String(st.rollNumber).padStart(2, "0")}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                    {st.id}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {st.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{st.className}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      Section {st.section}
                    </span>
                  </td>
                  {attendancePercentages && (
                    <td className="px-5 py-3.5 text-right">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums ${pctColor}`}
                      >
                        {pct !== undefined ? `${pct}%` : "N/A"}
                      </span>
                    </td>
                  )}
                  {onSelectStudent && (
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectStudent(st)}
                        className="text-xs font-semibold text-blue-700 hover:text-[#0f294a] hover:underline"
                      >
                        View Records
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
