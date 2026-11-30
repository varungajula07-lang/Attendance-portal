"use client";

import React, { useState } from "react";
import { BookOpen, Plus, CheckCircle2, AlertCircle } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";

export default function AdminSubjectsPage() {
  const { subjects, assignments, addSubject } = usePortal();

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("STEM");
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addSubject(code, name, department);
    setFeedback(res);
    if (res.ok) {
      setCode("");
      setName("");
    }
  };

  return (
    <PortalShell
      requiredRole="admin"
      title="Subjects"
      subtitle="Curriculum subjects mapped to period-wise attendance tracking"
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

      <form
        onSubmit={handleAdd}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <BookOpen className="h-4 w-4 text-[#0f294a]" />
          <h2 className="text-base font-bold text-slate-900">
            Add Sample Subject
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Subject Code
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. PHY-101"
              required
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 uppercase focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Subject Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Physics"
              required
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              <option value="STEM">STEM</option>
              <option value="Languages">Languages</option>
              <option value="Humanities">Humanities</option>
              <option value="Technology">Technology</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Subject</span>
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Code</th>
                <th className="px-5 py-3.5">Subject Name</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5 text-right">Assigned Periods</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subjects.map((sub) => {
                const count = assignments.filter(
                  (a) => a.subjectId === sub.id
                ).length;
                return (
                  <tr key={sub.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-600">
                      {sub.code}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {sub.name}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        {sub.department}
                      </span>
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
