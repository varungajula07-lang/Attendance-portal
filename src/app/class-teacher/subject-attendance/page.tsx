"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PortalShell } from "@/components/layout/PortalShell";
import {
  AttendanceFilters,
  AttendanceFilterValues,
} from "@/components/attendance/AttendanceFilters";
import { AttendanceRecordTable } from "@/components/attendance/AttendanceRecordTable";
import { StatCard } from "@/components/ui/StatCard";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";
import {
  calculateAttendanceSummary,
  getStudentMap,
} from "@/lib/attendanceUtils";
import { CheckCircle2, ClipboardCheck, Percent, XCircle } from "lucide-react";

function SubjectAttendanceInner() {
  const { currentUser, students, subjects, attendanceRecords, settings } =
    usePortal();
  const searchParams = useSearchParams();

  const classId = currentUser?.assignedClassId ?? "CLS-8";
  const section = currentUser?.assignedSection ?? "A";
  const initialStudent = searchParams.get("studentId") ?? "";

  const [filters, setFilters] = useState<AttendanceFilterValues>({
    date: initialStudent ? "" : TODAY_DATE,
    classId,
    section,
    subjectId: "",
    period: "",
    studentId: initialStudent,
  });

  const classStudents = useMemo(
    () =>
      students
        .filter((s) => s.classId === classId && s.section === section)
        .sort((a, b) => a.rollNumber - b.rollNumber),
    [students, classId, section]
  );

  const studentMap = useMemo(() => getStudentMap(classStudents), [classStudents]);

  const filteredRecords = useMemo(() => {
    return attendanceRecords
      .filter((r) => {
        if (r.classId !== classId || r.section !== section) return false;
        if (filters.date && r.date !== filters.date) return false;
        if (filters.subjectId && r.subjectId !== filters.subjectId) return false;
        if (filters.period && String(r.period) !== filters.period) return false;
        if (filters.studentId && r.studentId !== filters.studentId) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.period - b.period);
  }, [attendanceRecords, classId, section, filters]);

  const summary = useMemo(
    () => calculateAttendanceSummary(filteredRecords),
    [filteredRecords]
  );

  return (
    <PortalShell
      requiredRole="class_teacher"
      title={`Subject Attendance · Class 8 - Section ${section}`}
      subtitle="View all attendance records submitted by Subject Teachers for your class"
    >
      <AttendanceFilters
        values={filters}
        onChange={setFilters}
        onReset={() =>
          setFilters({
            date: "",
            classId,
            section,
            subjectId: "",
            period: "",
            studentId: "",
          })
        }
        subjects={subjects}
        periodSlots={settings.periodSlots}
        students={classStudents}
        showStudentFilter
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Matching Records"
          value={summary.total}
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Present"
          value={summary.present}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          title="Absent"
          value={summary.absent}
          icon={<XCircle className="h-5 w-5" />}
          accent="rose"
        />
        <StatCard
          title="Attendance Rate"
          value={`${summary.percentage}%`}
          icon={<Percent className="h-5 w-5" />}
          accent="blue"
        />
      </div>

      <AttendanceRecordTable
        records={filteredRecords.slice(0, 100)}
        studentMap={studentMap}
        showStudentColumn
        showTeacherColumn
      />
    </PortalShell>
  );
}

export default function ClassTeacherSubjectAttendancePage() {
  return (
    <Suspense fallback={null}>
      <SubjectAttendanceInner />
    </Suspense>
  );
}
