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
  trend?: "up" | "down" | "neutral";
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  schedule: string;
  studentsCount: number;
}
