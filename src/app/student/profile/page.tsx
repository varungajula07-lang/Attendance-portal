"use client";

import React, { useMemo } from "react";
import { GraduationCap, ShieldCheck, UserCheck } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { usePortal } from "@/context/PortalContext";
import { calculateAttendanceSummary } from "@/lib/attendanceUtils";

export default function StudentProfilePage() {
  const { currentUser, students, teachers, attendanceRecords, settings } =
    usePortal();

  const studentId = currentUser?.studentId ?? "STU-2026-0801";
  const student = students.find((s) => s.id === studentId) ?? students[0];

  const classTeacher = teachers.find(
    (t) =>
      t.isClassTeacher &&
      t.classTeacherOf?.classId === student.classId &&
      t.classTeacherOf?.section === student.section
  );

  const myRecords = useMemo(
    () => attendanceRecords.filter((r) => r.studentId === student.id),
    [attendanceRecords, student.id]
  );

  const summary = useMemo(
    () => calculateAttendanceSummary(myRecords),
    [myRecords]
  );

  return (
    <PortalShell
      requiredRole="student"
      title="My Profile"
      subtitle="Student attendance identity and academic enrollment details"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0f294a] text-xl font-bold text-white">
              {currentUser?.avatarInitials ?? "AV"}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {student.name}
              </h2>
              <p className="text-sm font-medium text-blue-700">
                {student.className} · Section {student.section} · Roll No.{" "}
                {String(student.rollNumber).padStart(2, "0")}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-500">
                Student ID: {student.id}
              </p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                School
              </dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {settings.schoolName}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Academic Year
              </dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {student.academicYear}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Class Teacher
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 font-semibold text-slate-900">
                <UserCheck className="h-4 w-4 text-[#0f294a]" />
                <span>{classTeacher?.name ?? "Mr. Rajesh Kulkarni"}</span>
              </dd>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <dt className="text-xs font-semibold text-slate-500 uppercase">
                Portal Access Scope
              </dt>
              <dd className="mt-1 flex items-center gap-1.5 font-semibold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Read-Only Attendance + Requests</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <GraduationCap className="h-5 w-5 text-[#0f294a]" />
            <h3 className="text-base font-bold text-slate-900">
              Cumulative Attendance Standing
            </h3>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-slate-600">Overall Percentage</span>
              <span className="text-3xl font-bold text-[#0f294a] tabular-nums">
                {summary.percentage}%
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${summary.percentage}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 text-center">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Conducted</p>
                <p className="mt-1 text-lg font-bold text-slate-900 tabular-nums">
                  {summary.total}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="text-xs text-emerald-700">Present</p>
                <p className="mt-1 text-lg font-bold text-emerald-800 tabular-nums">
                  {summary.present}
                </p>
              </div>
              <div className="rounded-xl bg-rose-50 p-3">
                <p className="text-xs text-rose-700">Absent</p>
                <p className="mt-1 text-lg font-bold text-rose-800 tabular-nums">
                  {summary.absent}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
