"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { PortalShell } from "@/components/layout/PortalShell";
import { StudentTable } from "@/components/attendance/StudentTable";
import { usePortal } from "@/context/PortalContext";

export default function ClassTeacherMyClassPage() {
  const { currentUser, students, attendanceRecords } = usePortal();
  const router = useRouter();

  const classId = currentUser?.assignedClassId ?? "CLS-8";
  const section = currentUser?.assignedSection ?? "A";

  const classStudents = useMemo(
    () =>
      students
        .filter((s) => s.classId === classId && s.section === section)
        .sort((a, b) => a.rollNumber - b.rollNumber),
    [students, classId, section]
  );

  const attendancePercentages = useMemo(() => {
    const map = new Map<string, number>();
    for (const st of classStudents) {
      const recs = attendanceRecords.filter((r) => r.studentId === st.id);
      const present = recs.filter((r) => r.status === "Present").length;
      const pct =
        recs.length > 0 ? Math.round((present / recs.length) * 1000) / 10 : 100;
      map.set(st.id, pct);
    }
    return map;
  }, [classStudents, attendanceRecords]);

  return (
    <PortalShell
      requiredRole="class_teacher"
      title={`My Class · Class 8 - Section ${section}`}
      subtitle="Enrolled students and cumulative attendance percentages"
    >
      <StudentTable
        students={classStudents}
        attendancePercentages={attendancePercentages}
        onSelectStudent={(student) =>
          router.push(
            `/class-teacher/subject-attendance?studentId=${student.id}`
          )
        }
      />
    </PortalShell>
  );
}
