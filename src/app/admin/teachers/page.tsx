"use client";

import React from "react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";

export default function AdminTeachersPage() {
  const { teachers, assignments } = usePortal();

  return (
    <PortalShell
      requiredRole="admin"
      title="Teachers Directory"
      subtitle="Faculty profiles, assigned subjects, and assigned classes"
    >
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3.5">Teacher ID</th>
                <th className="px-5 py-3.5">Teacher Name</th>
                <th className="px-5 py-3.5">Assigned Subjects</th>
                <th className="px-5 py-3.5">Assigned Classes</th>
                <th className="px-5 py-3.5">Supervision Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((t) => {
                const teacherAsg = assignments.filter(
                  (a) => a.teacherId === t.id
                );
                const uniqueSubjects = Array.from(
                  new Set(teacherAsg.map((a) => a.subjectName))
                );
                const uniqueClasses = Array.from(
                  new Set(teacherAsg.map((a) => `${a.className}-${a.section}`))
                );

                return (
                  <tr key={t.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-600">
                      {t.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.designation}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {uniqueSubjects.length > 0 ? (
                          uniqueSubjects.map((sub) => (
                            <span
                              key={sub}
                              className="inline-flex rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-[#0f294a]"
                            >
                              {sub}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">Unassigned</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {uniqueClasses.length > 0 ? (
                          uniqueClasses.map((cls) => (
                            <span
                              key={cls}
                              className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                            >
                              {cls}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      {t.isClassTeacher && t.classTeacherOf ? (
                        <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          Class Teacher · {t.classTeacherOf.className}-
                          {t.classTeacherOf.section}
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                          Subject Teacher
                        </span>
                      )}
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
