"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import {
  ActivityLogItem,
  AttendanceRecord,
  AttendanceStatus,
  AttendanceSubmission,
  CorrectionHistoryEntry,
  CorrectionRequest,
  DemoUser,
  PeriodSlot,
  SchoolClass,
  Student,
  Subject,
  Teacher,
  TeacherAssignment,
  UserRole,
} from "@/types/attendance";
import {
  DEMO_USERS,
  INITIAL_ACTIVITY_LOG,
  INITIAL_ASSIGNMENTS,
  INITIAL_ATTENDANCE_RECORDS,
  INITIAL_CLASSES,
  INITIAL_CORRECTION_HISTORY,
  INITIAL_CORRECTION_REQUESTS,
  INITIAL_STUDENTS,
  INITIAL_SUBJECTS,
  INITIAL_SUBMISSIONS,
  INITIAL_TEACHERS,
  PERIOD_SLOTS,
  SCHOOL_INFO,
} from "@/data/mockData";
import { formatCurrentTimestamp } from "@/lib/attendanceUtils";

interface PortalSettings {
  schoolName: string;
  academicYear: string;
  lockAfterSubmission: boolean;
  allowStudentCorrectionRequests: boolean;
  periodSlots: PeriodSlot[];
}

interface SubmitPeriodAttendanceInput {
  classId: string;
  section: string;
  subjectId: string;
  period: number;
  date: string;
  statuses: Record<string, AttendanceStatus>;
}

interface SubmitCorrectionInput {
  studentId: string;
  date: string;
  subjectId: string;
  period: number;
  currentStatus: AttendanceStatus;
  requestedStatus: AttendanceStatus;
  reason: string;
}

interface ProcessCorrectionInput {
  requestId: string;
  decision: "Approved" | "Rejected";
  correctedStatus: AttendanceStatus;
  reason: string;
}

interface PortalContextValue {
  currentUser: DemoUser | null;
  loginAsRole: (role: UserRole) => DemoUser;
  logout: () => void;
  classes: SchoolClass[];
  addClass: (name: string, sections: string[]) => { ok: boolean; message: string };
  addSectionToClass: (
    classId: string,
    section: string
  ) => { ok: boolean; message: string };
  students: Student[];
  teachers: Teacher[];
  subjects: Subject[];
  addSubject: (
    code: string,
    name: string,
    department: string
  ) => { ok: boolean; message: string };
  assignments: TeacherAssignment[];
  addAssignment: (input: {
    teacherId: string;
    classId: string;
    section: string;
    subjectId: string;
    period: number;
  }) => { ok: boolean; message: string };
  attendanceRecords: AttendanceRecord[];
  submissions: AttendanceSubmission[];
  submitPeriodAttendance: (
    input: SubmitPeriodAttendanceInput
  ) => { ok: boolean; message: string; submission?: AttendanceSubmission };
  correctionRequests: CorrectionRequest[];
  submitCorrectionRequest: (
    input: SubmitCorrectionInput
  ) => { ok: boolean; message: string; request?: CorrectionRequest };
  processCorrectionRequest: (
    input: ProcessCorrectionInput
  ) => { ok: boolean; message: string };
  correctionHistory: CorrectionHistoryEntry[];
  activityLog: ActivityLogItem[];
  settings: PortalSettings;
  updateSettings: (partial: Partial<PortalSettings>) => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);
  const [classes, setClasses] = useState<SchoolClass[]>(INITIAL_CLASSES);
  const [students] = useState<Student[]>(INITIAL_STUDENTS);
  const [teachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [assignments, setAssignments] =
    useState<TeacherAssignment[]>(INITIAL_ASSIGNMENTS);
  const [attendanceRecords, setAttendanceRecords] = useState<
    AttendanceRecord[]
  >(INITIAL_ATTENDANCE_RECORDS);
  const [submissions, setSubmissions] =
    useState<AttendanceSubmission[]>(INITIAL_SUBMISSIONS);
  const [correctionRequests, setCorrectionRequests] = useState<
    CorrectionRequest[]
  >(INITIAL_CORRECTION_REQUESTS);
  const [correctionHistory, setCorrectionHistory] = useState<
    CorrectionHistoryEntry[]
  >(INITIAL_CORRECTION_HISTORY);
  const [activityLog, setActivityLog] =
    useState<ActivityLogItem[]>(INITIAL_ACTIVITY_LOG);
  const [settings, setSettings] = useState<PortalSettings>({
    schoolName: SCHOOL_INFO.name,
    academicYear: SCHOOL_INFO.academicYear,
    lockAfterSubmission: true,
    allowStudentCorrectionRequests: true,
    periodSlots: PERIOD_SLOTS,
  });

  const loginAsRole = (role: UserRole): DemoUser => {
    const found = DEMO_USERS.find((u) => u.role === role) ?? DEMO_USERS[0];
    setCurrentUser(found);
    return found;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addClass = (name: string, rawSections: string[]) => {
    const trimmed = name.trim();
    if (!trimmed) {
      return { ok: false, message: "Please enter a class name." };
    }
    const exists = classes.some(
      (c) => c.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      return { ok: false, message: `${trimmed} already exists.` };
    }
    const cleanSections = Array.from(
      new Set(
        rawSections
          .map((s) => s.trim().toUpperCase())
          .filter((s) => s.length > 0)
      )
    );
    const sections = cleanSections.length > 0 ? cleanSections : ["A"];
    const newClass: SchoolClass = {
      id: `CLS-${Date.now().toString().slice(-5)}`,
      name: trimmed,
      order: classes.length + 1,
      sections,
    };
    setClasses((prev) => [...prev, newClass]);
    setActivityLog((prev) => [
      {
        id: `ACT-${Date.now()}`,
        title: `New class added: ${trimmed}`,
        detail: `Sections configured: ${sections.join(", ")}`,
        timestamp: formatCurrentTimestamp(),
        type: "setup",
      },
      ...prev,
    ]);
    return { ok: true, message: `${trimmed} added with sections ${sections.join(", ")}.` };
  };

  const addSectionToClass = (classId: string, sectionInput: string) => {
    const sec = sectionInput.trim().toUpperCase();
    if (!sec) {
      return { ok: false, message: "Please enter a section label." };
    }
    const target = classes.find((c) => c.id === classId);
    if (!target) {
      return { ok: false, message: "Selected class was not found." };
    }
    if (target.sections.includes(sec)) {
      return {
        ok: false,
        message: `Section ${sec} already exists in ${target.name}.`,
      };
    }
    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? { ...c, sections: [...c.sections, sec].sort() } : c
      )
    );
    setActivityLog((prev) => [
      {
        id: `ACT-${Date.now()}`,
        title: `Section ${sec} added to ${target.name}`,
        detail: `Updated by Administrator`,
        timestamp: formatCurrentTimestamp(),
        type: "setup",
      },
      ...prev,
    ]);
    return { ok: true, message: `Section ${sec} added to ${target.name}.` };
  };

  const addSubject = (code: string, name: string, department: string) => {
    const cleanCode = code.trim().toUpperCase();
    const cleanName = name.trim();
    const cleanDept = department.trim() || "General";
    if (!cleanCode || !cleanName) {
      return { ok: false, message: "Subject code and name are required." };
    }
    if (
      subjects.some(
        (s) =>
          s.code.toLowerCase() === cleanCode.toLowerCase() ||
          s.name.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      return { ok: false, message: "Subject already exists." };
    }
    const newSubject: Subject = {
      id: `SUB-${Date.now().toString().slice(-5)}`,
      code: cleanCode,
      name: cleanName,
      department: cleanDept,
    };
    setSubjects((prev) => [...prev, newSubject]);
    return { ok: true, message: `${cleanName} (${cleanCode}) added.` };
  };

  const addAssignment = (input: {
    teacherId: string;
    classId: string;
    section: string;
    subjectId: string;
    period: number;
  }) => {
    const teacher = teachers.find((t) => t.id === input.teacherId);
    const cls = classes.find((c) => c.id === input.classId);
    const subject = subjects.find((s) => s.id === input.subjectId);
    if (!teacher || !cls || !subject) {
      return { ok: false, message: "Invalid teacher, class, or subject." };
    }
    const slotConflict = assignments.find(
      (a) =>
        a.classId === input.classId &&
        a.section === input.section &&
        a.period === input.period
    );
    if (slotConflict) {
      return {
        ok: false,
        message: `${cls.name} - ${input.section} Period ${input.period} is already assigned to ${slotConflict.teacherName} (${slotConflict.subjectName}).`,
      };
    }

    const newAssignment: TeacherAssignment = {
      id: `ASG-${Date.now().toString().slice(-5)}`,
      teacherId: teacher.id,
      teacherName: teacher.name,
      classId: cls.id,
      className: cls.name,
      section: input.section,
      subjectId: subject.id,
      subjectName: subject.name,
      period: input.period,
    };
    setAssignments((prev) => [...prev, newAssignment]);
    setActivityLog((prev) => [
      {
        id: `ACT-${Date.now()}`,
        title: `Teacher assigned: ${teacher.name}`,
        detail: `${cls.name} - ${input.section} · ${subject.name} (Period ${input.period})`,
        timestamp: formatCurrentTimestamp(),
        type: "setup",
      },
      ...prev,
    ]);
    return { ok: true, message: "Teacher assignment added successfully." };
  };

  const submitPeriodAttendance = (input: SubmitPeriodAttendanceInput) => {
    if (!currentUser || !currentUser.teacherId) {
      return {
        ok: false,
        message: "Only an authenticated Subject Teacher can submit attendance.",
      };
    }

    const isAssigned = assignments.some(
      (a) =>
        a.teacherId === currentUser.teacherId &&
        a.classId === input.classId &&
        a.section === input.section &&
        a.subjectId === input.subjectId &&
        a.period === input.period
    );

    if (!isAssigned) {
      return {
        ok: false,
        message:
          "You are not assigned to this class, section, subject, and period.",
      };
    }

    const existingSubmission = submissions.find(
      (s) =>
        s.classId === input.classId &&
        s.section === input.section &&
        s.subjectId === input.subjectId &&
        s.period === input.period &&
        s.date === input.date
    );

    if (existingSubmission?.locked) {
      return {
        ok: false,
        message:
          "Attendance for this session is already submitted and locked. Only the Class Teacher can process corrections.",
      };
    }

    const cls = classes.find((c) => c.id === input.classId);
    const subject = subjects.find((s) => s.id === input.subjectId);
    const roster = students.filter(
      (st) => st.classId === input.classId && st.section === input.section
    );
    if (!cls || !subject || roster.length === 0) {
      return {
        ok: false,
        message: "No students enrolled in the selected class and section.",
      };
    }

    const submittedAt = formatCurrentTimestamp();
    let presentCount = 0;
    let absentCount = 0;

    const newRecords: AttendanceRecord[] = roster.map((student) => {
      const status: AttendanceStatus = input.statuses[student.id] ?? "Present";
      if (status === "Present") presentCount += 1;
      else absentCount += 1;
      return {
        id: `ATT-${input.date}-${input.classId}-${input.section}-P${input.period}-${student.id}`,
        studentId: student.id,
        classId: cls.id,
        className: cls.name,
        section: input.section,
        subjectId: subject.id,
        subjectName: subject.name,
        period: input.period,
        date: input.date,
        status,
        submittedByTeacherId: currentUser.teacherId!,
        submittedByName: currentUser.name,
        submittedAt,
      };
    });

    const newSubmission: AttendanceSubmission = {
      id: `SUBM-${input.date}-${cls.id}-${input.section}-P${input.period}`,
      classId: cls.id,
      className: cls.name,
      section: input.section,
      subjectId: subject.id,
      subjectName: subject.name,
      period: input.period,
      date: input.date,
      teacherId: currentUser.teacherId,
      teacherName: currentUser.name,
      submittedAt,
      locked: true,
      totalStudents: roster.length,
      presentCount,
      absentCount,
    };

    setAttendanceRecords((prev) => {
      const filtered = prev.filter(
        (r) =>
          !(
            r.classId === input.classId &&
            r.section === input.section &&
            r.subjectId === input.subjectId &&
            r.period === input.period &&
            r.date === input.date
          )
      );
      return [...newRecords, ...filtered];
    });

    setSubmissions((prev) => [newSubmission, ...prev]);

    setActivityLog((prev) => [
      {
        id: `ACT-${Date.now()}`,
        title: `${subject.name} Period ${input.period} submitted & locked`,
        detail: `${cls.name} - Section ${input.section} · ${presentCount}/${roster.length} Present · Submitted by ${currentUser.name}`,
        timestamp: submittedAt,
        type: "submission",
      },
      ...prev,
    ]);

    return {
      ok: true,
      message: `Attendance submitted and locked for ${cls.name} - ${input.section} (${subject.name}, Period ${input.period}).`,
      submission: newSubmission,
    };
  };

  const submitCorrectionRequest = (input: SubmitCorrectionInput) => {
    const student = students.find((s) => s.id === input.studentId);
    const subject = subjects.find((s) => s.id === input.subjectId);
    if (!student || !subject) {
      return { ok: false, message: "Invalid student or subject selected." };
    }
    if (!input.reason.trim()) {
      return { ok: false, message: "Please provide a reason for the request." };
    }

    const request: CorrectionRequest = {
      id: `CR-${Math.floor(105 + Math.random() * 890)}`,
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      classId: student.classId,
      className: student.className,
      section: student.section,
      date: input.date,
      subjectId: subject.id,
      subjectName: subject.name,
      period: input.period,
      currentStatus: input.currentStatus,
      requestedStatus: input.requestedStatus,
      reason: input.reason.trim(),
      requestedBy: `${student.name} (Student)`,
      requestedAt: formatCurrentTimestamp(),
      status: "Pending",
    };

    setCorrectionRequests((prev) => [request, ...prev]);
    setActivityLog((prev) => [
      {
        id: `ACT-${Date.now()}`,
        title: "New attendance correction request",
        detail: `${student.name} (${student.className}-${student.section}) requested ${subject.name} Period ${input.period} on ${input.date}`,
        timestamp: request.requestedAt,
        type: "correction",
      },
      ...prev,
    ]);

    return {
      ok: true,
      message: "Correction request submitted to your Class Teacher.",
      request,
    };
  };

  const processCorrectionRequest = (input: ProcessCorrectionInput) => {
    const targetReq = correctionRequests.find((r) => r.id === input.requestId);
    if (!targetReq) {
      return { ok: false, message: "Correction request not found." };
    }
    if (!input.reason.trim()) {
      return { ok: false, message: "Please enter a correction/review reason." };
    }

    const reviewerName = currentUser?.name ?? "Mr. Rajesh Kulkarni";
    const reviewedAt = formatCurrentTimestamp();

    setCorrectionRequests((prev) =>
      prev.map((req) =>
        req.id === input.requestId
          ? {
              ...req,
              status: input.decision,
              reviewedBy: reviewerName,
              reviewedAt,
              reviewNote: input.reason.trim(),
            }
          : req
      )
    );

    if (input.decision === "Approved") {
      setAttendanceRecords((prev) => {
        const matchExists = prev.some(
          (r) =>
            r.studentId === targetReq.studentId &&
            r.date === targetReq.date &&
            r.subjectId === targetReq.subjectId &&
            r.period === targetReq.period
        );
        if (!matchExists) {
          return prev;
        }
        return prev.map((r) =>
          r.studentId === targetReq.studentId &&
          r.date === targetReq.date &&
          r.subjectId === targetReq.subjectId &&
          r.period === targetReq.period
            ? { ...r, status: input.correctedStatus }
            : r
        );
      });

      // Keep submission summary counts synchronized
      if (targetReq.currentStatus !== input.correctedStatus) {
        setSubmissions((prev) =>
          prev.map((sub) => {
            if (
              sub.classId === targetReq.classId &&
              sub.section === targetReq.section &&
              sub.subjectId === targetReq.subjectId &&
              sub.period === targetReq.period &&
              sub.date === targetReq.date
            ) {
              const deltaPresent =
                input.correctedStatus === "Present" ? 1 : -1;
              return {
                ...sub,
                presentCount: Math.max(
                  0,
                  Math.min(sub.totalStudents, sub.presentCount + deltaPresent)
                ),
                absentCount: Math.max(
                  0,
                  Math.min(sub.totalStudents, sub.absentCount - deltaPresent)
                ),
              };
            }
            return sub;
          })
        );
      }

      const historyEntry: CorrectionHistoryEntry = {
        id: `CH-${Date.now().toString().slice(-5)}`,
        requestId: targetReq.id,
        studentId: targetReq.studentId,
        studentName: targetReq.studentName,
        className: targetReq.className,
        section: targetReq.section,
        subjectName: targetReq.subjectName,
        period: targetReq.period,
        date: targetReq.date,
        previousStatus: targetReq.currentStatus,
        correctedStatus: input.correctedStatus,
        reason: input.reason.trim(),
        correctedBy: reviewerName,
        correctedAt: reviewedAt,
      };
      setCorrectionHistory((prev) => [historyEntry, ...prev]);
    }

    setActivityLog((prev) => [
      {
        id: `ACT-${Date.now()}`,
        title: `Correction request ${input.decision.toLowerCase()}`,
        detail: `${targetReq.studentName} · ${targetReq.subjectName} Period ${targetReq.period} (${targetReq.date}) · Reviewed by ${reviewerName}`,
        timestamp: reviewedAt,
        type: "correction",
      },
      ...prev,
    ]);

    return {
      ok: true,
      message:
        input.decision === "Approved"
          ? `Correction confirmed and attendance updated to ${input.correctedStatus}.`
          : "Correction request rejected and logged.",
    };
  };

  const updateSettings = (partial: Partial<PortalSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const value = useMemo<PortalContextValue>(
    () => ({
      currentUser,
      loginAsRole,
      logout,
      classes,
      addClass,
      addSectionToClass,
      students,
      teachers,
      subjects,
      addSubject,
      assignments,
      addAssignment,
      attendanceRecords,
      submissions,
      submitPeriodAttendance,
      correctionRequests,
      submitCorrectionRequest,
      processCorrectionRequest,
      correctionHistory,
      activityLog,
      settings,
      updateSettings,
    }),
    [
      currentUser,
      classes,
      students,
      teachers,
      subjects,
      assignments,
      attendanceRecords,
      submissions,
      correctionRequests,
      correctionHistory,
      activityLog,
      settings,
    ]
  );

  return (
    <PortalContext.Provider value={value}>{children}</PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within a PortalProvider");
  }
  return ctx;
}
