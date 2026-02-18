export enum UserRole {
  ADMIN = "ADMIN",
  TEACHER = "TEACHER",
  STUDENT = "STUDENT",
  PARENT = "PARENT",
  GUEST = "GUEST",
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  enrollmentId: string;
  name: string;
  grade: string;
  attendance: number; // percentage
  status: "Active" | "Inactive" | "Suspended";
  guardianName: string;
  feesPaid: boolean;
  // Extended details
  email?: string;
  phone?: string;
  dob?: string;
  address?: string;
  joiningDate?: string;
  avatar?: string; // base64 encoded image or URL
  suspendReason?: string; // reason for suspension if status is 'Suspended'
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: "Academic" | "Event" | "Administrative";
  content: string;
}

export interface StatMetric {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down";
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  schedule: string;
  studentsCount: number;
}

// Student Details Enhancement Types
export interface GradeRecord {
  id: string;
  subject: string;
  score: number; // percentage
  grade: "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "D" | "F";
  remarks: string;
  term: string; // e.g., "Spring 2024"
  date: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: "Present" | "Absent" | "Late" | "Excused";
  reason?: string;
  markedBy: string; // Admin/Teacher name
}

export interface CourseEnrollment {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  instructor: string;
  schedule: string; // e.g., "Mon, Wed 10:00 AM - 11:30 AM"
  status: "Active" | "Completed" | "Dropped";
  enrolledDate: string;
}

export interface ActivityEvent {
  id: string;
  studentId: string;
  type: "enrollment" | "grade" | "payment" | "status" | "course" | "attendance";
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}
