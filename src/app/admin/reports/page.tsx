"use client";

import React, { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { SubjectSummaryGrid } from "@/components/attendance/SubjectSummaryGrid";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";
import {
  buildDailySummaries,
  buildSubjectSummaries,
  formatShortDate,
} from "@/lib/attendanceUtils";

type ReportTab = "daily" | "subject" | "monthly";

export default function AdminReportsPage() {
  const { attendanceRecords, classes } = usePortal();
  const [tab, setTab] = useState<ReportTab>("daily");
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const dailyRows = useMemo(
    () => buildDailySummaries(attendanceRecords),
    [attendanceRecords]
  );

  const subjectRows = useMemo(
    () => buildSubjectSummaries(attendanceRecords),
    [attendanceRecords]
  );

  const monthlyClassRows = useMemo(() => {
    const map = new Map<
      string,
      { className: string; section: string; total: number; present: number }
    >();
    for (const r of attendanceRecords) {
      if (!r.date.startsWith("2026-11")) continue;
      const key = `${r.classId}-${r.section}`;
      const existing = map.get(key) ?? {
        className: r.className,
        section: r.section,
        total: 0,
        present: 0,
      };
      existing.total += 1;
      if (r.status === "Present") existing.present += 1;
      map.set(key, existing);
    }
    return Array.from(map.values()).map((row) => ({
      ...row,
      absent: row.total - row.present,
      percentage:
        row.total > 0 ? Math.round((row.present / row.total) * 1000) / 10 : 0,
    }));
  }, [attendanceRecords]);

  const handleSimulatedExport = () => {
    setExportNotice(
      `Generated ${tab.toUpperCase()} attendance report summary for November 2026 (${classes.length} classes).`
    );
  };

  return (
    <PortalShell
      requiredRole="admin"
      title="Attendance Reports"
      subtitle="Daily, subject-wise, and monthly school attendance analytics"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "daily", label: "Daily Attendance Report" },
              { id: "subject", label: "Subject-wise Report" },
              { id: "monthly", label: "Monthly Summary (Nov 2026)" },
            ] as { id: ReportTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                tab === item.id
                  ? "bg-[#0f294a] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSimulatedExport}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Report Summary</span>
        </button>
      </div>

      {exportNotice && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-[#0f294a]">
          {exportNotice}
        </div>
      )}

      {tab === "daily" && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Total Entries</th>
                  <th className="px-5 py-3.5 text-right">Present</th>
                  <th className="px-5 py-3.5 text-right">Absent</th>
                  <th className="px-5 py-3.5 text-right">Attendance %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dailyRows.map((row) => {
                  const pct =
                    row.totalPeriods > 0
                      ? Math.round((row.presentPeriods / row.totalPeriods) * 1000) /
                        10
                      : 0;
                  return (
                    <tr key={row.date} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {formatShortDate(row.date)}
                        {row.date === TODAY_DATE && (
                          <span className="ml-2 rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                            Today
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right text-slate-700 tabular-nums">
                        {row.totalPeriods}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-emerald-700 tabular-nums">
                        {row.presentPeriods}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-rose-700 tabular-nums">
                        {row.absentPeriods}
                      </td>
                      <td className="px-5 py-3.5 text-right font-bold text-[#0f294a] tabular-nums">
                        {pct}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "subject" && <SubjectSummaryGrid summaries={subjectRows} mode="table" />}

      {tab === "monthly" && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
            <h3 className="text-sm font-bold text-slate-900">
              November 2026 Class &amp; Section Attendance Summary
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Class</th>
                  <th className="px-5 py-3.5">Section</th>
                  <th className="px-5 py-3.5 text-right">Period Entries</th>
                  <th className="px-5 py-3.5 text-right">Present</th>
                  <th className="px-5 py-3.5 text-right">Absent</th>
                  <th className="px-5 py-3.5 text-right">Monthly %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {monthlyClassRows.map((row) => (
                  <tr
                    key={`${row.className}-${row.section}`}
                    className="hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {row.className}
                    </td>
                    <td className="px-5 py-3.5">Section {row.section}</td>
                    <td className="px-5 py-3.5 text-right text-slate-700 tabular-nums">
                      {row.total}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-emerald-700 tabular-nums">
                      {row.present}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-rose-700 tabular-nums">
                      {row.absent}
                    </td>
                    <td className="px-5 py-3.5 text-right font-bold text-[#0f294a] tabular-nums">
                      {row.percentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </PortalShell>
  );
}
