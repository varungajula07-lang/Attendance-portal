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
} from "@/types/attendance";

export const TODAY_DATE = "2026-11-30";

export const SCHOOL_INFO = {
  name: "Oakridge Academy",
  tagline: "Academic Attendance Management Portal",
  academicYear: "2026–2027",
  campus: "Main Campus · North Block",
};

export const DEMO_USERS: DemoUser[] = [
  {
    id: "USR-ADMIN",
    role: "admin",
    name: "Dr. Meera Nair",
    email: "admin@oakridge.edu",
    username: "admin.oakridge",
    title: "Principal & Attendance Administrator",
    avatarInitials: "MN",
  },
  {
    id: "USR-CT",
    role: "class_teacher",
    name: "Mr. Rajesh Kulkarni",
    email: "r.kulkarni@oakridge.edu",
    username: "rajesh.kulkarni",
    title: "Class Teacher · Class 8 - Section A",
    avatarInitials: "RK",
    teacherId: "TCH-02",
    assignedClassId: "CLS-8",
    assignedSection: "A",
  },
  {
    id: "USR-ST",
    role: "subject_teacher",
    name: "Ms. Ananya Sharma",
    email: "a.sharma@oakridge.edu",
    username: "ananya.sharma",
    title: "Subject Teacher · Mathematics & Computer",
    avatarInitials: "AS",
    teacherId: "TCH-03",
  },
  {
    id: "USR-STU",
    role: "student",
    name: "Aarav Verma",
    email: "aarav.0801@oakridge.edu",
    username: "aarav.verma",
    title: "Student · Class 8 - Section A (Roll 01)",
    avatarInitials: "AV",
    studentId: "STU-2026-0801",
    assignedClassId: "CLS-8",
    assignedSection: "A",
  },
];

export const PERIOD_SLOTS: PeriodSlot[] = [
  { period: 1, label: "Period 1", timeRange: "08:30 AM – 09:15 AM" },
  { period: 2, label: "Period 2", timeRange: "09:20 AM – 10:05 AM" },
  { period: 3, label: "Period 3", timeRange: "10:20 AM – 11:05 AM" },
  { period: 4, label: "Period 4", timeRange: "11:10 AM – 11:55 AM" },
  { period: 5, label: "Period 5", timeRange: "12:40 PM – 01:25 PM" },
  { period: 6, label: "Period 6", timeRange: "01:30 PM – 02:15 PM" },
];

export const INITIAL_CLASSES: SchoolClass[] = [
  { id: "CLS-NUR", name: "Nursery", order: 1, sections: ["A", "B"] },
  { id: "CLS-LKG", name: "LKG", order: 2, sections: ["A", "B"] },
  { id: "CLS-UKG", name: "UKG", order: 3, sections: ["A", "B"] },
  { id: "CLS-1", name: "Class 1", order: 4, sections: ["A", "B"] },
  { id: "CLS-2", name: "Class 2", order: 5, sections: ["A", "B"] },
  { id: "CLS-3", name: "Class 3", order: 6, sections: ["A", "B"] },
  { id: "CLS-4", name: "Class 4", order: 7, sections: ["A", "B"] },
  { id: "CLS-5", name: "Class 5", order: 8, sections: ["A", "B"] },
  { id: "CLS-6", name: "Class 6", order: 9, sections: ["A", "B"] },
  { id: "CLS-7", name: "Class 7", order: 10, sections: ["A", "B"] },
  { id: "CLS-8", name: "Class 8", order: 11, sections: ["A", "B", "C"] },
  { id: "CLS-9", name: "Class 9", order: 12, sections: ["A", "B"] },
  { id: "CLS-10", name: "Class 10", order: 13, sections: ["A", "B", "C"] },
];

export const INITIAL_SUBJECTS: Subject[] = [
  { id: "SUB-MATH", code: "MATH-101", name: "Mathematics", department: "STEM" },
  { id: "SUB-ENG", code: "ENG-101", name: "English", department: "Languages" },
  { id: "SUB-SCI", code: "SCI-101", name: "Science", department: "STEM" },
  { id: "SUB-SOC", code: "SOC-101", name: "Social Studies", department: "Humanities" },
  { id: "SUB-COMP", code: "COMP-101", name: "Computer", department: "Technology" },
  { id: "SUB-TEL", code: "TEL-101", name: "Telugu", department: "Languages" },
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: "TCH-02",
    name: "Mr. Rajesh Kulkarni",
    email: "r.kulkarni@oakridge.edu",
    designation: "Senior Science Faculty",
    isClassTeacher: true,
    classTeacherOf: { classId: "CLS-8", className: "Class 8", section: "A" },
  },
  {
    id: "TCH-03",
    name: "Ms. Ananya Sharma",
    email: "a.sharma@oakridge.edu",
    designation: "Mathematics & Computer Faculty",
    isClassTeacher: false,
  },
  {
    id: "TCH-04",
    name: "Mr. Vikram Menon",
    email: "v.menon@oakridge.edu",
    designation: "English Literature Faculty",
    isClassTeacher: true,
    classTeacherOf: { classId: "CLS-8", className: "Class 8", section: "B" },
  },
  {
    id: "TCH-05",
    name: "Mrs. Priya Reddy",
    email: "p.reddy@oakridge.edu",
    designation: "Social Studies Faculty",
    isClassTeacher: true,
    classTeacherOf: { classId: "CLS-9", className: "Class 9", section: "A" },
  },
  {
    id: "TCH-06",
    name: "Mr. Suresh Babu",
    email: "s.babu@oakridge.edu",
    designation: "Telugu Language Faculty",
    isClassTeacher: false,
  },
  {
    id: "TCH-07",
    name: "Ms. Kavita Iyer",
    email: "k.iyer@oakridge.edu",
    designation: "Science & Biology Faculty",
    isClassTeacher: true,
    classTeacherOf: { classId: "CLS-10", className: "Class 10", section: "A" },
  },
  {
    id: "TCH-08",
    name: "Mr. Arjun Das",
    email: "a.das@oakridge.edu",
    designation: "Primary Mathematics Faculty",
    isClassTeacher: true,
    classTeacherOf: { classId: "CLS-5", className: "Class 5", section: "A" },
  },
];

export const INITIAL_STUDENTS: Student[] = [
  // Class 8 - Section A (12 students)
  { id: "STU-2026-0801", rollNumber: 1, name: "Aarav Verma", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0802", rollNumber: 2, name: "Anika Deshmukh", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0803", rollNumber: 3, name: "Vivaan Nair", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0804", rollNumber: 4, name: "Diya Krishnan", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0805", rollNumber: 5, name: "Ishaan Chatterjee", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0806", rollNumber: 6, name: "Meera Subramanian", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0807", rollNumber: 7, name: "Rohan Malhotra", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0808", rollNumber: 8, name: "Saanvi Rao", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0809", rollNumber: 9, name: "Kabir Joshi", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0810", rollNumber: 10, name: "Nitya Srinivasan", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0811", rollNumber: 11, name: "Aditya Patil", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0812", rollNumber: 12, name: "Tara Sengupta", classId: "CLS-8", className: "Class 8", section: "A", academicYear: "2026–2027" },

  // Class 8 - Section B (8 students)
  { id: "STU-2026-0821", rollNumber: 1, name: "Siddharth Menon", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0822", rollNumber: 2, name: "Kavya Nambiar", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0823", rollNumber: 3, name: "Pranav Kulkarni", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0824", rollNumber: 4, name: "Rhea Kapoor", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0825", rollNumber: 5, name: "Devansh Agarwal", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0826", rollNumber: 6, name: "Zoya Siddiqui", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0827", rollNumber: 7, name: "Nikhil Varma", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0828", rollNumber: 8, name: "Tanvi Bhat", classId: "CLS-8", className: "Class 8", section: "B", academicYear: "2026–2027" },

  // Class 8 - Section C (4 students)
  { id: "STU-2026-0841", rollNumber: 1, name: "Arnav Ghosh", classId: "CLS-8", className: "Class 8", section: "C", academicYear: "2026–2027" },
  { id: "STU-2026-0842", rollNumber: 2, name: "Ira Banerji", classId: "CLS-8", className: "Class 8", section: "C", academicYear: "2026–2027" },
  { id: "STU-2026-0843", rollNumber: 3, name: "Harshvardhan Rao", classId: "CLS-8", className: "Class 8", section: "C", academicYear: "2026–2027" },
  { id: "STU-2026-0844", rollNumber: 4, name: "Maya Pillai", classId: "CLS-8", className: "Class 8", section: "C", academicYear: "2026–2027" },

  // Class 9 - Section A (6 students)
  { id: "STU-2026-0901", rollNumber: 1, name: "Karanveer Singh", classId: "CLS-9", className: "Class 9", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0902", rollNumber: 2, name: "Shruti Hegde", classId: "CLS-9", className: "Class 9", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0903", rollNumber: 3, name: "Manav Saxena", classId: "CLS-9", className: "Class 9", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0904", rollNumber: 4, name: "Pooja Venkataraman", classId: "CLS-9", className: "Class 9", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0905", rollNumber: 5, name: "Yashwant Reddy", classId: "CLS-9", className: "Class 9", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0906", rollNumber: 6, name: "Aishwarya Iyer", classId: "CLS-9", className: "Class 9", section: "A", academicYear: "2026–2027" },

  // Class 9 - Section B (6 students)
  { id: "STU-2026-0921", rollNumber: 1, name: "Varun Kothari", classId: "CLS-9", className: "Class 9", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0922", rollNumber: 2, name: "Nandini Dasgupta", classId: "CLS-9", className: "Class 9", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0923", rollNumber: 3, name: "Omkar Shinde", classId: "CLS-9", className: "Class 9", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0924", rollNumber: 4, name: "Sneha Choudhary", classId: "CLS-9", className: "Class 9", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0925", rollNumber: 5, name: "Tejas Kamath", classId: "CLS-9", className: "Class 9", section: "B", academicYear: "2026–2027" },
  { id: "STU-2026-0926", rollNumber: 6, name: "Lavanya Prasad", classId: "CLS-9", className: "Class 9", section: "B", academicYear: "2026–2027" },

  // Class 10 - Section A (6 students)
  { id: "STU-2026-1001", rollNumber: 1, name: "Dhruv Acharya", classId: "CLS-10", className: "Class 10", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-1002", rollNumber: 2, name: "Priyanka Tiwari", classId: "CLS-10", className: "Class 10", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-1003", rollNumber: 3, name: "Raghavendra Gowda", classId: "CLS-10", className: "Class 10", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-1004", rollNumber: 4, name: "Mitali Bhardwaj", classId: "CLS-10", className: "Class 10", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-1005", rollNumber: 5, name: "Samarth Naik", classId: "CLS-10", className: "Class 10", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-1006", rollNumber: 6, name: "Esha Mahajan", classId: "CLS-10", className: "Class 10", section: "A", academicYear: "2026–2027" },

  // Class 5 & Primary sample students
  { id: "STU-2026-0501", rollNumber: 1, name: "Reyansh Mishra", classId: "CLS-5", className: "Class 5", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0502", rollNumber: 2, name: "Pari Shetty", classId: "CLS-5", className: "Class 5", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-0101", rollNumber: 1, name: "Vihaan Kapoor", classId: "CLS-1", className: "Class 1", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-N001", rollNumber: 1, name: "Aadhya Roy", classId: "CLS-NUR", className: "Nursery", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-L001", rollNumber: 1, name: "Kiaan Bhatt", classId: "CLS-LKG", className: "LKG", section: "A", academicYear: "2026–2027" },
  { id: "STU-2026-U001", rollNumber: 1, name: "Myra Soni", classId: "CLS-UKG", className: "UKG", section: "A", academicYear: "2026–2027" },
];

export const INITIAL_ASSIGNMENTS: TeacherAssignment[] = [
  // Class 8 - Section A (Full 6-period schedule)
  {
    id: "ASG-01",
    teacherId: "TCH-03",
    teacherName: "Ms. Ananya Sharma",
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    subjectId: "SUB-MATH",
    subjectName: "Mathematics",
    period: 1,
  },
  {
    id: "ASG-02",
    teacherId: "TCH-04",
    teacherName: "Mr. Vikram Menon",
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    subjectId: "SUB-ENG",
    subjectName: "English",
    period: 2,
  },
  {
    id: "ASG-03",
    teacherId: "TCH-02",
    teacherName: "Mr. Rajesh Kulkarni",
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    subjectId: "SUB-SCI",
    subjectName: "Science",
    period: 3,
  },
  {
    id: "ASG-04",
    teacherId: "TCH-05",
    teacherName: "Mrs. Priya Reddy",
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    subjectId: "SUB-SOC",
    subjectName: "Social Studies",
    period: 4,
  },
  {
    id: "ASG-05",
    teacherId: "TCH-03",
    teacherName: "Ms. Ananya Sharma",
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    subjectId: "SUB-COMP",
    subjectName: "Computer",
    period: 5,
  },
  {
    id: "ASG-06",
    teacherId: "TCH-06",
    teacherName: "Mr. Suresh Babu",
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    subjectId: "SUB-TEL",
    subjectName: "Telugu",
    period: 6,
  },

  // Additional assignments for Ms. Ananya Sharma (TCH-03) across classes
  {
    id: "ASG-07",
    teacherId: "TCH-03",
    teacherName: "Ms. Ananya Sharma",
    classId: "CLS-8",
    className: "Class 8",
    section: "B",
    subjectId: "SUB-MATH",
    subjectName: "Mathematics",
    period: 2,
  },
  {
    id: "ASG-08",
    teacherId: "TCH-03",
    teacherName: "Ms. Ananya Sharma",
    classId: "CLS-9",
    className: "Class 9",
    section: "A",
    subjectId: "SUB-MATH",
    subjectName: "Mathematics",
    period: 3,
  },
  {
    id: "ASG-09",
    teacherId: "TCH-03",
    teacherName: "Ms. Ananya Sharma",
    classId: "CLS-9",
    className: "Class 9",
    section: "B",
    subjectId: "SUB-COMP",
    subjectName: "Computer",
    period: 4,
  },
  {
    id: "ASG-10",
    teacherId: "TCH-03",
    teacherName: "Ms. Ananya Sharma",
    classId: "CLS-10",
    className: "Class 10",
    section: "A",
    subjectId: "SUB-MATH",
    subjectName: "Mathematics",
    period: 6,
  },

  // Other teachers' assignments across Class 8-B, 9-A, 10-A, 5-A
  {
    id: "ASG-11",
    teacherId: "TCH-04",
    teacherName: "Mr. Vikram Menon",
    classId: "CLS-8",
    className: "Class 8",
    section: "B",
    subjectId: "SUB-ENG",
    subjectName: "English",
    period: 1,
  },
  {
    id: "ASG-12",
    teacherId: "TCH-07",
    teacherName: "Ms. Kavita Iyer",
    classId: "CLS-9",
    className: "Class 9",
    section: "A",
    subjectId: "SUB-SCI",
    subjectName: "Science",
    period: 1,
  },
  {
    id: "ASG-13",
    teacherId: "TCH-07",
    teacherName: "Ms. Kavita Iyer",
    classId: "CLS-10",
    className: "Class 10",
    section: "A",
    subjectId: "SUB-SCI",
    subjectName: "Science",
    period: 2,
  },
  {
    id: "ASG-14",
    teacherId: "TCH-08",
    teacherName: "Mr. Arjun Das",
    classId: "CLS-5",
    className: "Class 5",
    section: "A",
    subjectId: "SUB-MATH",
    subjectName: "Mathematics",
    period: 1,
  },
];

// Holidays in November 2026 (plus all Sundays)
export const SCHOOL_HOLIDAYS: Record<string, string> = {
  "2026-11-14": "Children's Day Holiday",
  "2026-11-25": "Founder's Day Holiday",
};

const NOVEMBER_SCHOOL_DATES = [
  "2026-11-02",
  "2026-11-03",
  "2026-11-04",
  "2026-11-05",
  "2026-11-06",
  "2026-11-07",
  "2026-11-09",
  "2026-11-10",
  "2026-11-11",
  "2026-11-12",
  "2026-11-13",
  "2026-11-16",
  "2026-11-17",
  "2026-11-18",
  "2026-11-19",
  "2026-11-20",
  "2026-11-21",
  "2026-11-23",
  "2026-11-24",
  "2026-11-26",
  "2026-11-27",
  "2026-11-28",
  "2026-11-30",
];

function computeClass8AStudentStatus(
  studentId: string,
  date: string,
  period: number,
  rollNumber: number
): AttendanceStatus {
  // Specific deterministic scenarios for demo student STU-2026-0801 (Aarav Verma)
  if (studentId === "STU-2026-0801") {
    // Full absent day on Nov 18 (sick leave)
    if (date === "2026-11-18") return "Absent";
    // Today (30 Nov 2026): Period 2 English is Absent (matches spec example!)
    if (date === "2026-11-30") {
      return period === 2 ? "Absent" : "Present";
    }
    // Partial day on Nov 06 (Period 6 Telugu Absent)
    if (date === "2026-11-06" && period === 6) return "Absent";
    // Partial day on Nov 19 (Period 3 Science Absent)
    if (date === "2026-11-19" && period === 3) return "Absent";
    // Partial day on Nov 24 (Period 1 Math Absent)
    if (date === "2026-11-24" && period === 1) return "Absent";
    return "Present";
  }

  // Realistic deterministic absences for classmates in Class 8-A
  if (date === "2026-11-30") {
    if (studentId === "STU-2026-0804" && period <= 3) return "Absent";
    if (studentId === "STU-2026-0807" && period >= 4) return "Absent";
    if (studentId === "STU-2026-0811") return "Absent";
    return "Present";
  }

  const dayNum = Number(date.slice(8, 10));
  if ((dayNum + rollNumber * 3 + period) % 19 === 0) {
    return "Absent";
  }
  if (studentId === "STU-2026-0807" && (dayNum + period) % 7 === 0) {
    return "Absent";
  }
  return "Present";
}

function buildSeededAttendance(): {
  records: AttendanceRecord[];
  submissions: AttendanceSubmission[];
} {
  const records: AttendanceRecord[] = [];
  const submissions: AttendanceSubmission[] = [];

  const class8AStudents = INITIAL_STUDENTS.filter(
    (s) => s.classId === "CLS-8" && s.section === "A"
  );
  const class8AAssignments = INITIAL_ASSIGNMENTS.filter(
    (a) => a.classId === "CLS-8" && a.section === "A"
  );

  // Seed Class 8-A across all November school dates
  for (const date of NOVEMBER_SCHOOL_DATES) {
    for (const assignment of class8AAssignments) {
      let presentCount = 0;
      let absentCount = 0;
      const submittedAt = `${date} ${
        assignment.period === 1
          ? "09:10 AM"
          : assignment.period === 2
          ? "10:02 AM"
          : assignment.period === 3
          ? "11:01 AM"
          : assignment.period === 4
          ? "11:52 AM"
          : assignment.period === 5
          ? "01:20 PM"
          : "02:10 PM"
      }`;

      for (const student of class8AStudents) {
        const status = computeClass8AStudentStatus(
          student.id,
          date,
          assignment.period,
          student.rollNumber
        );
        if (status === "Present") presentCount += 1;
        else absentCount += 1;

        records.push({
          id: `ATT-${date}-${assignment.classId}-${assignment.section}-P${assignment.period}-${student.id}`,
          studentId: student.id,
          classId: assignment.classId,
          className: assignment.className,
          section: assignment.section,
          subjectId: assignment.subjectId,
          subjectName: assignment.subjectName,
          period: assignment.period,
          date,
          status,
          submittedByTeacherId: assignment.teacherId,
          submittedByName: assignment.teacherName,
          submittedAt,
        });
      }

      submissions.push({
        id: `SUBM-${date}-${assignment.classId}-${assignment.section}-P${assignment.period}`,
        classId: assignment.classId,
        className: assignment.className,
        section: assignment.section,
        subjectId: assignment.subjectId,
        subjectName: assignment.subjectName,
        period: assignment.period,
        date,
        teacherId: assignment.teacherId,
        teacherName: assignment.teacherName,
        submittedAt,
        locked: true,
        totalStudents: class8AStudents.length,
        presentCount,
        absentCount,
      });
    }
  }

  // Seed prior-day submissions for Class 8-B, 9-A, 10-A, 5-A (so history & Admin reports are rich,
  // while leaving Ms. Ananya Sharma's 2026-11-30 periods for 8-B, 9-A, 9-B, 10-A PENDING for live demo)
  const extraDates = ["2026-11-26", "2026-11-27", "2026-11-28"];
  const otherAssignments = INITIAL_ASSIGNMENTS.filter(
    (a) => !(a.classId === "CLS-8" && a.section === "A")
  );

  for (const date of extraDates) {
    for (const assignment of otherAssignments) {
      const roster = INITIAL_STUDENTS.filter(
        (s) => s.classId === assignment.classId && s.section === assignment.section
      );
      if (roster.length === 0) continue;

      let presentCount = 0;
      let absentCount = 0;
      const submittedAt = `${date} 11:30 AM`;

      for (const student of roster) {
        const dayNum = Number(date.slice(8, 10));
        const status: AttendanceStatus =
          (dayNum + student.rollNumber + assignment.period) % 9 === 0
            ? "Absent"
            : "Present";
        if (status === "Present") presentCount += 1;
        else absentCount += 1;

        records.push({
          id: `ATT-${date}-${assignment.classId}-${assignment.section}-P${assignment.period}-${student.id}`,
          studentId: student.id,
          classId: assignment.classId,
          className: assignment.className,
          section: assignment.section,
          subjectId: assignment.subjectId,
          subjectName: assignment.subjectName,
          period: assignment.period,
          date,
          status,
          submittedByTeacherId: assignment.teacherId,
          submittedByName: assignment.teacherName,
          submittedAt,
        });
      }

      submissions.push({
        id: `SUBM-${date}-${assignment.classId}-${assignment.section}-P${assignment.period}`,
        classId: assignment.classId,
        className: assignment.className,
        section: assignment.section,
        subjectId: assignment.subjectId,
        subjectName: assignment.subjectName,
        period: assignment.period,
        date,
        teacherId: assignment.teacherId,
        teacherName: assignment.teacherName,
        submittedAt,
        locked: true,
        totalStudents: roster.length,
        presentCount,
        absentCount,
      });
    }
  }

  // Also seed today's (2026-11-30) attendance for other teachers in 8-B, 9-A, 10-A, 5-A
  // (Leaving Ms. Ananya Sharma's TCH-03 classes 8-B, 9-A, 9-B, 10-A pending on 2026-11-30!)
  const todayOtherTeachers = otherAssignments.filter((a) => a.teacherId !== "TCH-03");
  for (const assignment of todayOtherTeachers) {
    const roster = INITIAL_STUDENTS.filter(
      (s) => s.classId === assignment.classId && s.section === assignment.section
    );
    if (roster.length === 0) continue;

    let presentCount = 0;
    let absentCount = 0;
    const submittedAt = "2026-11-30 10:15 AM";

    for (const student of roster) {
      const status: AttendanceStatus = student.rollNumber === 3 ? "Absent" : "Present";
      if (status === "Present") presentCount += 1;
      else absentCount += 1;

      records.push({
        id: `ATT-2026-11-30-${assignment.classId}-${assignment.section}-P${assignment.period}-${student.id}`,
        studentId: student.id,
        classId: assignment.classId,
        className: assignment.className,
        section: assignment.section,
        subjectId: assignment.subjectId,
        subjectName: assignment.subjectName,
        period: assignment.period,
        date: "2026-11-30",
        status,
        submittedByTeacherId: assignment.teacherId,
        submittedByName: assignment.teacherName,
        submittedAt,
      });
    }

    submissions.push({
      id: `SUBM-2026-11-30-${assignment.classId}-${assignment.section}-P${assignment.period}`,
      classId: assignment.classId,
      className: assignment.className,
      section: assignment.section,
      subjectId: assignment.subjectId,
      subjectName: assignment.subjectName,
      period: assignment.period,
      date: "2026-11-30",
      teacherId: assignment.teacherId,
      teacherName: assignment.teacherName,
      submittedAt,
      locked: true,
      totalStudents: roster.length,
      presentCount,
      absentCount,
    });
  }

  return { records, submissions };
}

const seeded = buildSeededAttendance();

export const INITIAL_ATTENDANCE_RECORDS: AttendanceRecord[] = seeded.records;
export const INITIAL_SUBMISSIONS: AttendanceSubmission[] = seeded.submissions;

export const INITIAL_CORRECTION_REQUESTS: CorrectionRequest[] = [
  {
    id: "CR-101",
    studentId: "STU-2026-0801",
    studentName: "Aarav Verma",
    rollNumber: 1,
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    date: "2026-11-30",
    subjectId: "SUB-ENG",
    subjectName: "English",
    period: 2,
    currentStatus: "Absent",
    requestedStatus: "Present",
    reason:
      "Attended the inter-house Science Quiz briefing in the library with permission slip; marked absent during roll call.",
    requestedBy: "Aarav Verma (Student)",
    requestedAt: "2026-11-30 10:35 AM",
    status: "Pending",
  },
  {
    id: "CR-102",
    studentId: "STU-2026-0804",
    studentName: "Diya Krishnan",
    rollNumber: 4,
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    date: "2026-11-30",
    subjectId: "SUB-MATH",
    subjectName: "Mathematics",
    period: 1,
    currentStatus: "Absent",
    requestedStatus: "Present",
    reason:
      "Visited the school infirmary before Period 1; nurse note submitted at class desk.",
    requestedBy: "Ms. Ananya Sharma (Subject Teacher)",
    requestedAt: "2026-11-30 09:30 AM",
    status: "Pending",
  },
  {
    id: "CR-103",
    studentId: "STU-2026-0801",
    studentName: "Aarav Verma",
    rollNumber: 1,
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    date: "2026-11-19",
    subjectId: "SUB-COMP",
    subjectName: "Computer",
    period: 5,
    currentStatus: "Absent",
    requestedStatus: "Present",
    reason:
      "Lab terminal reassignment caused roll-call mismatch; verified against computer lab entry register.",
    requestedBy: "Aarav Verma (Student)",
    requestedAt: "2026-11-19 02:45 PM",
    status: "Approved",
    reviewedBy: "Mr. Rajesh Kulkarni",
    reviewedAt: "2026-11-19 03:20 PM",
    reviewNote: "Verified with lab attendance log and updated to Present.",
  },
  {
    id: "CR-104",
    studentId: "STU-2026-0801",
    studentName: "Aarav Verma",
    rollNumber: 1,
    classId: "CLS-8",
    className: "Class 8",
    section: "A",
    date: "2026-11-06",
    subjectId: "SUB-TEL",
    subjectName: "Telugu",
    period: 6,
    currentStatus: "Absent",
    requestedStatus: "Present",
    reason: "Requested attendance credit for Period 6 after early departure.",
    requestedBy: "Aarav Verma (Student)",
    requestedAt: "2026-11-07 08:40 AM",
    status: "Rejected",
    reviewedBy: "Mr. Rajesh Kulkarni",
    reviewedAt: "2026-11-07 10:15 AM",
    reviewNote: "Student departed early before Period 6 began; Absent status stands.",
  },
];

export const INITIAL_CORRECTION_HISTORY: CorrectionHistoryEntry[] = [
  {
    id: "CH-201",
    requestId: "CR-103",
    studentId: "STU-2026-0801",
    studentName: "Aarav Verma",
    className: "Class 8",
    section: "A",
    subjectName: "Computer",
    period: 5,
    date: "2026-11-19",
    previousStatus: "Absent",
    correctedStatus: "Present",
    reason: "Verified against computer lab entry register.",
    correctedBy: "Mr. Rajesh Kulkarni",
    correctedAt: "2026-11-19 03:20 PM",
  },
  {
    id: "CH-202",
    studentId: "STU-2026-0807",
    studentName: "Rohan Malhotra",
    className: "Class 8",
    section: "A",
    subjectName: "Science",
    period: 3,
    date: "2026-11-24",
    previousStatus: "Absent",
    correctedStatus: "Present",
    reason: "School sports trial participation approved by Vice Principal.",
    correctedBy: "Mr. Rajesh Kulkarni",
    correctedAt: "2026-11-24 03:05 PM",
  },
];

export const INITIAL_ACTIVITY_LOG: ActivityLogItem[] = [
  {
    id: "ACT-01",
    title: "Telugu Period 6 submitted & locked",
    detail: "Class 8 - Section A · 11/12 Present · Submitted by Mr. Suresh Babu",
    timestamp: "2026-11-30 02:10 PM",
    type: "submission",
  },
  {
    id: "ACT-02",
    title: "Computer Period 5 submitted & locked",
    detail: "Class 8 - Section A · 10/12 Present · Submitted by Ms. Ananya Sharma",
    timestamp: "2026-11-30 01:20 PM",
    type: "submission",
  },
  {
    id: "ACT-03",
    title: "New attendance correction request",
    detail: "Aarav Verma (Class 8-A) requested correction for Period 2 English",
    timestamp: "2026-11-30 10:35 AM",
    type: "correction",
  },
  {
    id: "ACT-04",
    title: "Mathematics Period 1 submitted & locked",
    detail: "Class 8 - Section A · 10/12 Present · Submitted by Ms. Ananya Sharma",
    timestamp: "2026-11-30 09:10 AM",
    type: "submission",
  },
];
