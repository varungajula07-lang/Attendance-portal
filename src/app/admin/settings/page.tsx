"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, Settings as SettingsIcon } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";

export default function AdminSettingsPage() {
  const { settings, updateSettings } = usePortal();
  const [schoolName, setSchoolName] = useState(settings.schoolName);
  const [academicYear, setAcademicYear] = useState(settings.academicYear);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      schoolName: schoolName.trim() || "Oakridge Academy",
      academicYear: academicYear.trim() || "2026–2027",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <PortalShell
      requiredRole="admin"
      title="Portal Settings"
      subtitle="Configure school branding placeholder, academic year, and attendance locking rules"
    >
      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Demo portal settings updated for the current session.</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3.5">
            <SettingsIcon className="h-4 w-4 text-[#0f294a]" />
            <h2 className="text-base font-bold text-slate-900">
              School Identity &amp; Attendance Governance
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                School Name (Updates Sidebar &amp; Login Placeholder)
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Academic Year
              </label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Lock Attendance After Subject Teacher Submission
                </p>
                <p className="text-xs text-slate-500">
                  Prevents post-submission edits; routes changes via Class Teacher
                  corrections.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0f294a]">
                <Lock className="h-3 w-3" />
                Enforced
              </span>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-[#0f294a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163761]"
            >
              Save Settings
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="border-b border-slate-100 pb-3.5 text-base font-bold text-slate-900">
            Timetable Period Schedule
          </h2>
          <div className="mt-4 space-y-2.5">
            {settings.periodSlots.map((slot) => (
              <div
                key={slot.period}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-sm"
              >
                <span className="font-semibold text-slate-900">
                  {slot.label}
                </span>
                <span className="text-xs font-medium text-slate-600 tabular-nums">
                  {slot.timeRange}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
