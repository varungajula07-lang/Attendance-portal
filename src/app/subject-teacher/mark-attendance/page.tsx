"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  XCircle,
  Lock,
  CheckCheck,
  Send,
  ShieldAlert,
} from "lucide-react";
import { PortalShell } from "@/components/layout/PortalShell";
import { AttendanceStatusBadge } from "@/components/ui/AttendanceStatusBadge";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { usePortal } from "@/context/PortalContext";
import { TODAY_DATE } from "@/data/mockData";
import { AttendanceStatus } from "@/types/attendance";
import { formatDisplayDate, getPeriodSlot } from "@/lib/attendanceUtils";

function MarkAttendanceInner() {
  const {
    currentUser,
    assignments,
    students,
    attendanceRecords,
    submissions,
    submitPeriodAttendance,
  } = usePortal();

  const searchParams = useSearchParams();
  const teacherId = currentUser?.teacherId ?? "TCH-03";

  const myAssignments = useMemo(
    () => assignments.filter((a) => a.teacherId === teacherId),
    [assignments, teacherId]
  );

  // Default to first pending assignment for today, or first assigned
  const defaultAssignment = useMemo(() => {
    const qClass = searchParams.get("classId");
    const qSec = searchParams.get("section");
    const qSub = searchParams.get("subjectId");
    const qPeriod = searchParams.get("period");

    if (qClass && qSec && qSub && qPeriod) {
      const matched = myAssignments.find(
        (a) =>
          a.classId === qClass &&
          a.section === qSec &&
          a.subjectId === qSub &&
          String(a.period) === qPeriod
      );
      if (matched) return matched;
    }

    const firstPending = myAssignments.find(
      (a) =>
        !submissions.some(
          (s) =>
            s.date === TODAY_DATE &&
            s.classId === a.classId &&
            s.section === a.section &&
            s.subjectId === a.subjectId &&
            s.period === a.period
        )
    );
    return firstPending ?? myAssignments[0];
  }, [myAssignments, submissions, searchParams]);

  const [date, setDate] = useState(TODAY_DATE);
  const [classId, setClassId] = useState(defaultAssignment?.classId ?? "");
  const [section, setSection] = useState(defaultAssignment?.section ?? "");
  const [subjectId, setSubjectId] = useState(defaultAssignment?.subjectId ?? "");
  const [period, setPeriod] = useState<number>(defaultAssignment?.period ?? 1);
  const [draftStatuses, setDraftStatuses] = useState<
    Record<string, AttendanceStatus>
  >({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [banner, setBanner] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Distinct assigned classes
  const assignedClasses = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of myAssignments) {
      map.set(a.classId, a.className);
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [myAssignments]);

  const assignedSections = useMemo(() => {
    return Array.from(
      new Set(
        myAssignments
          .filter((a) => a.classId === classId)
          .map((a) => a.section)
      )
    );
  }, [myAssignments, classId]);

  const assignedSubjects = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of myAssignments) {
      if (a.classId === classId && a.section === section) {
        map.set(a.subjectId, a.subjectName);
      }
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [myAssignments, classId, section]);

  const assignedPeriods = useMemo(() => {
    return myAssignments
      .filter(
        (a) =>
          a.classId === classId &&
          a.section === section &&
          a.subjectId === subjectId
      )
      .map((a) => a.period)
      .sort((a, b) => a - b);
  }, [myAssignments, classId, section, subjectId]);

  // Cascade valid selections when user changes Class -> Section -> Subject -> Period
  const handleClassChange = (nextClassId: string) => {
    setClassId(nextClassId);
    const firstForClass = myAssignments.find((a) => a.classId === nextClassId);
    if (firstForClass) {
      setSection(firstForClass.section);
      setSubjectId(firstForClass.subjectId);
      setPeriod(firstForClass.period);
    }
    setBanner(null);
  };

  const handleSectionChange = (nextSection: string) => {
    setSection(nextSection);
    const firstForSec = myAssignments.find(
      (a) => a.classId === classId && a.section === nextSection
    );
    if (firstForSec) {
      setSubjectId(firstForSec.subjectId);
      setPeriod(firstForSec.period);
    }
    setBanner(null);
  };

  const handleSubjectChange = (nextSubjectId: string) => {
    setSubjectId(nextSubjectId);
    const firstForSub = myAssignments.find(
      (a) =>
        a.classId === classId &&
        a.section === section &&
        a.subjectId === nextSubjectId
    );
    if (firstForSub) {
      setPeriod(firstForSub.period);
    }
    setBanner(null);
  };

  const roster = useMemo(
    () =>
      students
        .filter((s) => s.classId === classId && s.section === section)
        .sort((a, b) => a.rollNumber - b.rollNumber),
    [students, classId, section]
  );

  const existingSubmission = useMemo(
    () =>
      submissions.find(
        (s) =>
          s.date === date &&
          s.classId === classId &&
          s.section === section &&
          s.subjectId === subjectId &&
          s.period === period
      ),
    [submissions, date, classId, section, subjectId, period]
  );

  const isLocked = Boolean(existingSubmission?.locked);

  // Sync draft statuses whenever session selection changes
  useEffect(() => {
    const map: Record<string, AttendanceStatus> = {};
    if (existingSubmission) {
      for (const st of roster) {
        const rec = attendanceRecords.find(
          (r) =>
            r.studentId === st.id &&
            r.date === date &&
            r.classId === classId &&
            r.section === section &&
            r.subjectId === subjectId &&
            r.period === period
        );
        map[st.id] = rec?.status ?? "Present";
      }
    } else {
      for (const st of roster) {
        map[st.id] = "Present";
      }
    }
    setDraftStatuses(map);
  }, [
    roster,
    existingSubmission,
    attendanceRecords,
    date,
    classId,
    section,
    subjectId,
    period,
  ]);

  const setStudentStatus = (studentId: string, status: AttendanceStatus) => {
    if (isLocked) return;
    setDraftStatuses((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleMarkAllPresent = () => {
    if (isLocked) return;
    const next: Record<string, AttendanceStatus> = {};
    for (const st of roster) {
      next[st.id] = "Present";
    }
    setDraftStatuses(next);
  };

  const presentCount = roster.filter(
    (s) => (draftStatuses[s.id] ?? "Present") === "Present"
  ).length;
  const absentCount = roster.length - presentCount;

  const handleConfirmSubmit = () => {
    setConfirmOpen(false);
    const res = submitPeriodAttendance({
      classId,
      section,
      subjectId,
      period,
      date,
      statuses: draftStatuses,
    });
    setBanner({ ok: res.ok, message: res.message });
  };

  const activeAssignment = myAssignments.find(
    (a) =>
      a.classId === classId &&
      a.section === section &&
      a.subjectId === subjectId &&
      a.period === period
  );

  return (
    <PortalShell
      requiredRole="subject_teacher"
      title="Mark Period Attendance"
      subtitle="Select your assigned class, section, subject, period, and date to mark roll call"
    >
      {/* Session Selector Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold tracking-wide text-slate-600 uppercase">
            1. Select Assigned Session
          </p>
          <span className="text-xs text-slate-500">
            Restricted strictly to {currentUser?.name}&apos;s assigned subjects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Class
            </label>
            <select
              value={classId}
              onChange={(e) => handleClassChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {assignedClasses.map((c) => (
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
              onChange={(e) => handleSectionChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {assignedSections.map((sec) => (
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
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {assignedSubjects.map((sub) => (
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
              onChange={(e) => {
                setPeriod(Number(e.target.value));
                setBanner(null);
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {assignedPeriods.map((p) => (
                <option key={p} value={p}>
                  Period {p} ({getPeriodSlot(p).timeRange})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Attendance Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setBanner(null);
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Submission / Lock Banners */}
      {banner && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
            banner.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {banner.ok ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <ShieldAlert className="h-4 w-4 shrink-0" />
          )}
          <span>{banner.message}</span>
        </div>
      )}

      {isLocked && existingSubmission && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/90 px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0f294a] text-white">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-bold text-[#0f294a]">
                  Submitted and Locked
                </p>
                <AttendanceStatusBadge status="Locked" />
              </div>
              <p className="mt-1 text-xs text-slate-700">
                Submitted on{" "}
                <span className="font-semibold tabular-nums">
                  {existingSubmission.submittedAt}
                </span>{" "}
                by {existingSubmission.teacherName}. Subject Teachers cannot
                modify locked attendance; any change must be requested through
                the Class Teacher.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Summary & Bulk Actions */}
      {!activeAssignment ? (
        <EmptyState
          title="No matching assigned session"
          description="Select one of your assigned classes, sections, subjects, and periods above."
        />
      ) : roster.length === 0 ? (
        <EmptyState
          title="No students enrolled in this class section"
          description="Choose another assigned class or section to mark attendance."
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <div>
                <p className="text-xs text-slate-500">Session</p>
                <p className="font-bold text-slate-900">
                  {activeAssignment.className}-{activeAssignment.section} ·{" "}
                  {activeAssignment.subjectName} (Period {period})
                </p>
                <p className="text-xs text-slate-500">
                  {formatDisplayDate(date)}
                </p>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block" />
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-slate-700 tabular-nums">
                  Total: {roster.length}
                </span>
                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-emerald-700 tabular-nums">
                  Present: {presentCount}
                </span>
                <span className="rounded-lg bg-rose-50 px-3 py-1.5 text-rose-700 tabular-nums">
                  Absent: {absentCount}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={isLocked}
                onClick={handleMarkAllPresent}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CheckCheck className="h-4 w-4 text-emerald-600" />
                <span>Mark All Present</span>
              </button>

              <button
                type="button"
                disabled={isLocked}
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163761] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {isLocked ? (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Submitted &amp; Locked</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Attendance</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Student Roll-Call Table */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Roll Number</th>
                    <th className="px-5 py-3.5">Student Name</th>
                    <th className="px-5 py-3.5 text-right">
                      Attendance Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {roster.map((st) => {
                    const current = draftStatuses[st.id] ?? "Present";
                    return (
                      <tr key={st.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 font-semibold text-slate-700 tabular-nums">
                          {String(st.rollNumber).padStart(2, "0")}
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-slate-900">
                            {st.name}
                          </p>
                          <p className="text-xs text-slate-500">{st.id}</p>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-2">
                            {isLocked ? (
                              <AttendanceStatusBadge status={current} />
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setStudentStatus(st.id, "Present")
                                  }
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                    current === "Present"
                                      ? "border-emerald-600 bg-emerald-600 text-white shadow-xs"
                                      : "border-slate-200 bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                                  }`}
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  <span>Present</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setStudentStatus(st.id, "Absent")
                                  }
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                    current === "Absent"
                                      ? "border-rose-600 bg-rose-600 text-white shadow-xs"
                                      : "border-slate-200 bg-white text-slate-600 hover:bg-rose-50 hover:text-rose-700"
                                  }`}
                                >
                                  <XCircle className="h-3.5 w-3.5" />
                                  <span>Absent</span>
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Submit & Lock Attendance?"
        description={`You are submitting attendance for ${activeAssignment?.className} - Section ${section} (${activeAssignment?.subjectName}, Period ${period}) on ${formatDisplayDate(date)}. Once submitted, this record will be locked and cannot be edited by a Subject Teacher.`}
        confirmLabel="Submit & Lock"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
      >
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold">
          <span className="text-slate-700">Total: {roster.length}</span>
          <span className="text-emerald-700">Present: {presentCount}</span>
          <span className="text-rose-700">Absent: {absentCount}</span>
        </div>
      </ConfirmDialog>
    </PortalShell>
  );
}

export default function SubjectTeacherMarkAttendancePage() {
  return (
    <Suspense fallback={null}>
      <MarkAttendanceInner />
    </Suspense>
  );
}
