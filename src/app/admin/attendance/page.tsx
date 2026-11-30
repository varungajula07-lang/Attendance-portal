"use client";

import React, { useMemo, useState } from "react";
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

const INITIAL_FILTER: AttendanceFilterValues = {
  date: TODAY_DATE,
  classId: "",
  section: "",
  subjectId: "",
  period: "",
  studentId: "",
};

export default function AdminAttendancePage() {
  const { attendanceRecords, students, classes, subjects, settings } =
    usePortal();
  const [filters, setFilters] = useState<AttendanceFilterValues>(INITIAL_FILTER);

  const studentMap = useMemo(() => getStudentMap(students), [students]);

  const filteredRecords = useMemo(() => {
    return attendanceRecords
      .filter((r) => {
        if (filters.date && r.date !== filters.date) return false;
        if (filters.classId && r.classId !== filters.classId) return false;
        if (filters.section && r.section !== filters.section) return false;
        if (filters.subjectId && r.subjectId !== filters.subjectId) return false;
        if (filters.period && String(r.period) !== filters.period) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.period - b.period);
  }, [attendanceRecords, filters]);

  const summary = useMemo(
    () => calculateAttendanceSummary(filteredRecords),
    [filteredRecords]
  );

  return (
    <PortalShell
      requiredRole="admin"
      title="School-wide Attendance Records"
      subtitle="Inspect period-wise attendance records across all classes, sections, and subjects"
    >
      <AttendanceFilters
        values={filters}
        onChange={setFilters}
        onReset={() =>
          setFilters({
            date: "",
            classId: "",
            section: "",
            subjectId: "",
            period: "",
            studentId: "",
          })
        }
        subjects={subjects}
        periodSlots={settings.periodSlots}
        classes={classes}
        showClassFilters
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Filtered Records"
          value={summary.total}
          icon={<ClipboardCheck className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard
          title="Present Entries"
          value={summary.present}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          title="Absent Entries"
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
        records={filteredRecords.slice(0, 120)}
        studentMap={studentMap}
        showClassColumn
        showStudentColumn
        showTeacherColumn
      />
      {filteredRecords.length > 120 && (
        <p className="text-center text-xs text-slate-500">
          Showing the first 120 of {filteredRecords.length} matching records. Use
          filters above to narrow by date, class, or subject.
        </p>
      )}
    </PortalShell>
  );
}
