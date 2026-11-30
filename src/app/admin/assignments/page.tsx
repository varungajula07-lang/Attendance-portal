"use client";

import React, { useState } from "react";
import { ClipboardList, Plus, CheckCircle2, AlertCircle } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";
import { getPeriodSlot } from "@/lib/attendanceUtils";

export default function AdminAssignmentsPage() {
  const { teachers, classes, subjects, assignments, settings, addAssignment } =
    usePortal();

  const [teacherId, setTeacherId] = useState(teachers[0]?.id ?? "");
  const [classId, setClassId] = useState("CLS-8");
  const [section, setSection] = useState("C");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [period, setPeriod] = useState<number>(1);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const selectedClass = classes.find((c) => c.id === classId);
  const availableSections = selectedClass?.sections ?? ["A"];

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addAssignment({
      teacherId,
      classId,
      section,
      subjectId,
      period,
    });
    setFeedback(res);
  };

  return (
    <PortalShell
      requiredRole="admin"
      title="Teacher Assignments"
      subtitle="Map teachers to classes, sections, subjects, and timetable periods"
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

      {/* Simulate New Assignment */}
      <form
        onSubmit={handleAssign}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ClipboardList className="h-4 w-4 text-[#0f294a]" />
          <h2 className="text-base font-bold text-slate-900">
            Simulate Teacher Assignment
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Teacher
            </label>
            <select
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Class
            </label>
            <select
              value={classId}
              onChange={(e) => {
                const nextCls = classes.find((c) => c.id === e.target.value);
                setClassId(e.target.value);
                setSection(nextCls?.sections[0] ?? "A");
              }}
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
              Section
            </label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {availableSections.map((sec) => (
                <option key={sec} value={sec}>
                  Section {sec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Subject
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Period
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {settings.periodSlots.map((slot) => (
                <option key={slot.period} value={slot.period}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761]"
          >
            <Plus className="h-4 w-4" />
            <span>Assign Teacher</span>
          </button>
        </div>
      </form>

      {/* Assignments Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">
            Active Subject &amp; Period Assignments ({assignments.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Teacher</th>
                <th className="px-5 py-3.5">Class</th>
                <th className="px-5 py-3.5">Section</th>
                <th className="px-5 py-3.5">Subject</th>
                <th className="px-5 py-3.5">Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assignments.map((asg) => {
                const slot = getPeriodSlot(asg.period);
                return (
                  <tr key={asg.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {asg.teacherName}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">{asg.className}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        Section {asg.section}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#0f294a]">
                      {asg.subjectName}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      <span className="font-semibold">Period {asg.period}</span>
                      <span className="ml-2 text-xs text-slate-500">
                        ({slot.timeRange})
                      </span>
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
