"use client";

import React, { useState } from "react";
import { Plus, Layers, CheckCircle2, AlertCircle } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";

export default function AdminClassesPage() {
  const { classes, students, addClass, addSectionToClass } = usePortal();

  const [className, setClassName] = useState("");
  const [sectionsInput, setSectionsInput] = useState("A, B");
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id ?? "");
  const [newSection, setNewSection] = useState("C");
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addClass(className, sectionsInput.split(","));
    setFeedback(res);
    if (res.ok) {
      setClassName("");
    }
  };

  const handleAddSection = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addSectionToClass(selectedClassId, newSection);
    setFeedback(res);
    if (res.ok) {
      setNewSection("");
    }
  };

  return (
    <PortalShell
      requiredRole="admin"
      title="Classes & Sections"
      subtitle="Manage grade levels from Nursery through Class 12 and active sections"
    >
      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Interactive Add Forms */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleAddClass}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Layers className="h-4 w-4 text-[#0f294a]" />
            <h2 className="text-base font-bold text-slate-900">
              Add Sample Class
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Class Name
              </label>
              <input
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="e.g. Class 11 or Class 12"
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Initial Sections (comma-separated)
              </label>
              <input
                type="text"
                value={sectionsInput}
                onChange={(e) => setSectionsInput(e.target.value)}
                placeholder="A, B, C"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Class</span>
            </button>
          </div>
        </form>

        <form
          onSubmit={handleAddSection}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Plus className="h-4 w-4 text-[#0f294a]" />
            <h2 className="text-base font-bold text-slate-900">
              Add Sample Section
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Select Class
              </label>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                New Section Label
              </label>
              <input
                type="text"
                value={newSection}
                onChange={(e) => setNewSection(e.target.value)}
                placeholder="e.g. C or D"
                maxLength={3}
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 uppercase focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
            >
              <Plus className="h-4 w-4" />
              <span>Add Section</span>
            </button>
          </div>
        </form>
      </div>

      {/* Classes & Sections Directory */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">
            Active Classes &amp; Sections ({classes.length} classes)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Class Name</th>
                <th className="px-5 py-3.5">Class ID</th>
                <th className="px-5 py-3.5">Sections</th>
                <th className="px-5 py-3.5 text-right">Enrolled Students</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classes.map((cls) => {
                const count = students.filter((s) => s.classId === cls.id).length;
                return (
                  <tr key={cls.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {cls.name}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                      {cls.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {cls.sections.map((sec) => (
                          <span
                            key={sec}
                            className="inline-flex rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#0f294a]"
                          >
                            Section {sec}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-slate-700 tabular-nums">
                      {count}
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
