"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { StudentTable } from "@/components/attendance/StudentTable";
import { usePortal } from "@/context/PortalContext";

export default function AdminStudentsPage() {
  const { students, classes } = usePortal();

  const [search, setSearch] = useState("");
  const [classId, setClassId] = useState("");
  const [section, setSection] = useState("");

  const selectedClass = classes.find((c) => c.id === classId);
  const availableSections = selectedClass ? selectedClass.sections : ["A", "B", "C"];

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((st) => {
      if (classId && st.classId !== classId) return false;
      if (section && st.section !== section) return false;
      if (!q) return true;
      return (
        st.name.toLowerCase().includes(q) ||
        st.id.toLowerCase().includes(q) ||
        String(st.rollNumber).includes(q)
      );
    });
  }, [students, classId, section, search]);

  return (
    <PortalShell
      requiredRole="admin"
      title="Students Directory"
      subtitle="Search and filter enrolled students across classes and sections"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Search Student
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by student name, ID, or roll number..."
                className="w-full rounded-lg border border-slate-200 py-2 pr-3 pl-9 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Class
            </label>
            <select
              value={classId}
              onChange={(e) => {
                setClassId(e.target.value);
                setSection("");
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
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
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Section
            </label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              <option value="">All Sections</option>
              {availableSections.map((sec) => (
                <option key={sec} value={sec}>
                  Section {sec}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Showing {filteredStudents.length} of {students.length} students
        </span>
      </div>

      <StudentTable students={filteredStudents} />
    </PortalShell>
  );
}
