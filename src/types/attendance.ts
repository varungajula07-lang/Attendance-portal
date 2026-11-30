export type UserRole = "admin" | "class_teacher" | "subject_teacher" | "student";

export type AttendanceStatus = "Present" | "Absent";

export type CorrectionStatus = "Pending" | "Approved" | "Rejected";

export interface DemoUser {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  username: string;
  title: string;
  avatarInitials: string;
  teacherId?: string;
  studentId?: string;
  assignedClassId?: string;
  assignedSection?: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  order: number;
  sections: string[];
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  department: string;
}

export interface Student {
  id: string;
  rollNumber: number;
  name: string;
  classId: string;
  className: string;
  section: string;
  academicYear: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  designation: string;
  isClassTeacher: boolean;
  classTeacherOf?: {
    classId: string;
    className: string;
    section: string;
  };
}

export interface PeriodSlot {
  period: number;
  label: string;
  timeRange: string;
}

export interface TeacherAssignment {
  id: string;
  teacherId: string;
  teacherName: string;
  classId: string;
  className: string;
  section: string;
  subjectId: string;
  subjectName: string;
  period: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  className: string;
  section: string;
  subjectId: string;
  subjectName: string;
  period: number;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  submittedByTeacherId: string;
  submittedByName: string;
  submittedAt: string; // ISO or formatted timestamp
}

export interface AttendanceSubmission {
  id: string;
  classId: string;
  className: string;
  section: string;
  subjectId: string;
  subjectName: string;
  period: number;
  date: string; // YYYY-MM-DD
  teacherId: string;
  teacherName: string;
  submittedAt: string;
  locked: boolean;
  totalStudents: number;
  presentCount: number;
  absentCount: number;
}

export interface CorrectionRequest {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: number;
  classId: string;
  className: string;
  section: string;
  date: string;
  subjectId: string;
  subjectName: string;
  period: number;
  currentStatus: AttendanceStatus;
  requestedStatus: AttendanceStatus;
  reason: string;
  requestedBy: string;
  requestedAt: string;
  status: CorrectionStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewNote?: string;
}

export interface CorrectionHistoryEntry {
  id: string;
  requestId?: string;
  studentId: string;
  studentName: string;
  className: string;
  section: string;
  subjectName: string;
  period: number;
  date: string;
  previousStatus: AttendanceStatus;
  correctedStatus: AttendanceStatus;
  reason: string;
  correctedBy: string;
  correctedAt: string;
}

export interface ActivityLogItem {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  type: "submission" | "correction" | "setup";
}
