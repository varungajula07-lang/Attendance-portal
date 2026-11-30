"use client";

import React from "react";
import { Filter, RotateCcw } from "lucide-react";
import { PeriodSlot, SchoolClass, Student, Subject } from "@/types/attendance";

export interface AttendanceFilterValues {
  date: string;
  classId: string;
  section: string;
  subjectId: string;
  period: string;
  studentId: string;
}

interface AttendanceFiltersProps {
  values: AttendanceFilterValues;
  onChange: (next: AttendanceFilterValues) => void;
  onReset: () => void;
  subjects: Subject[];
  periodSlots: PeriodSlot[];
  classes?: SchoolClass[];
  students?: Student[];
  showClassFilters?: boolean;
  showStudentFilter?: boolean;
}

export function AttendanceFilters({
  values,
  onChange,
  onReset,
  subjects,
  periodSlots,
  classes = [],
  students = [],
  showClassFilters = false,
  showStudentFilter = false,
}: AttendanceFiltersProps) {
  const selectedClass = classes.find((c) => c.id === values.classId);
  const availableSections = selectedClass ? selectedClass.sections : ["A", "B", "C"];

  const update = (key: keyof AttendanceFilterValues, val: string) => {
    const next = { ...values, [key]: val };
    if (key === "classId") {
      next.section = "";
      next.studentId = "";
    }
    onChange(next);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600 uppercase">
          <Filter className="h-3.5 w-3.5 text-[#0f294a]" />
          <span>Filter Attendance Records</span>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Date
          </label>
          <input
            type="date"
            value={values.date}
            onChange={(e) => update("date", e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          />
        </div>

        {showClassFilters && (
          <>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Class
              </label>
              <select
                value={values.classId}
                onChange={(e) => update("classId", e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                <option value="">All Classes</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Section
              </label>
              <select
                value={values.section}
                onChange={(e) => update("section", e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
              >
                <option value="">All Sections</option>
                {availableSections.map((sec) => (
                  <option key={sec} value={sec}>
                    Section {sec}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Subject
          </label>
          <select
            value={values.subjectId}
            onChange={(e) => update("subjectId", e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">All Subjects</option>
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Period
          </label>
          <select
            value={values.period}
            onChange={(e) => update("period", e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="">All Periods</option>
            {periodSlots.map((slot) => (
              <option key={slot.period} value={String(slot.period)}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>

        {showStudentFilter && (
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Student
            </label>
            <select
              value={values.studentId}
              onChange={(e) => update("studentId", e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              <option value="">All Students</option>
              {students.map((st) => (
                <option key={st.id} value={st.id}>
                  #{String(st.rollNumber).padStart(2, "0")} · {st.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
