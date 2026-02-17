import { Announcement, Student, Course } from './types';
import { BookOpen, Users, GraduationCap, Calendar, DollarSign, Award } from 'lucide-react';

export const INSTITUTION_NAME = "Al-Hikmah Institute";

export const MOCK_STUDENTS: Student[] = [
  { id: '1', enrollmentId: 'AH-2024-001', name: 'Yusuf Ahmed', grade: 'Hifz - Year 2', attendance: 98, status: 'Active', guardianName: 'Ahmed Ali', feesPaid: true },
  { id: '2', enrollmentId: 'AH-2024-002', name: 'Ibrahim Khalil', grade: 'Arabic Lit', attendance: 85, status: 'Active', guardianName: 'Khalil Omar', feesPaid: false },
  { id: '3', enrollmentId: 'AH-2024-003', name: 'Sarah Malik', grade: 'Islamic Studies', attendance: 92, status: 'Active', guardianName: 'Malik Noor', feesPaid: true },
  { id: '4', enrollmentId: 'AH-2024-004', name: 'Omar Farooq', grade: 'Hifz - Year 1', attendance: 78, status: 'Inactive', guardianName: 'Farooq Hassan', feesPaid: true },
  { id: '5', enrollmentId: 'AH-2024-005', name: 'Fatima Zahra', grade: 'Theology', attendance: 95, status: 'Active', guardianName: 'Ali Hassan', feesPaid: true },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'Ramadan Break Schedule', date: '2024-03-10', category: 'Administrative', content: 'The institute will remain closed for the last 10 days of Ramadan.' },
  { id: '2', title: 'Annual Quran Competition', date: '2024-04-15', category: 'Event', content: 'Registration is now open for the annual recitation competition.' },
  { id: '3', title: 'Exam Results Released', date: '2024-02-28', category: 'Academic', content: 'Mid-term results for all departments have been published.' },
];

export const MOCK_COURSES: Course[] = [
  { id: '1', title: 'Advanced Tajweed', instructor: 'Sheikh Abdullah', schedule: 'Mon/Wed 10:00 AM', studentsCount: 24 },
  { id: '2', title: 'Fiqh of Transactions', instructor: 'Dr. Rahman', schedule: 'Tue/Thu 02:00 PM', studentsCount: 45 },
  { id: '3', title: 'Classical Arabic I', instructor: 'Ustadh Bilal', schedule: 'Sun 09:00 AM', studentsCount: 30 },
];

export const DASHBOARD_STATS = [
  { label: 'Total Students', value: '1,240', icon: Users, change: '+12%', trend: 'up' },
  { label: 'Active Faculty', value: '64', icon: GraduationCap, change: '+4%', trend: 'up' },
  { label: 'Courses Active', value: '28', icon: BookOpen, change: '0%', trend: 'neutral' },
  { label: 'Monthly Revenue', value: '$124k', icon: DollarSign, change: '+8%', trend: 'up' },
];
