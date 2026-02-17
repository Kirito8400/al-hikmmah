import { Announcement, Student, Course } from './types';
import { BookOpen, Users, GraduationCap, Calendar, DollarSign, Award } from 'lucide-react';

export const INSTITUTION_NAME = "Al-Hikmah Institute";

export const MOCK_STUDENTS: Student[] = [
  { 
    id: '1', 
    enrollmentId: 'AH-2024-001', 
    name: 'Yusuf Ahmed', 
    grade: 'Hifz - Year 2', 
    attendance: 98, 
    status: 'Active', 
    guardianName: 'Ahmed Ali', 
    feesPaid: true,
    email: 'yusuf.ahmed@student.alhikmah.edu',
    phone: '+1 (555) 123-4567',
    dob: '2012-05-15',
    address: '45 Palm Street, West District',
    joiningDate: '2022-08-20'
  },
  { 
    id: '2', 
    enrollmentId: 'AH-2024-002', 
    name: 'Ibrahim Khalil', 
    grade: 'Arabic Lit', 
    attendance: 85, 
    status: 'Active', 
    guardianName: 'Khalil Omar', 
    feesPaid: false,
    email: 'ibrahim.k@student.alhikmah.edu',
    phone: '+1 (555) 234-5678',
    dob: '2010-03-22',
    address: '12 Oak Avenue, North District',
    joiningDate: '2023-01-10'
  },
  { 
    id: '3', 
    enrollmentId: 'AH-2024-003', 
    name: 'Sarah Malik', 
    grade: 'Islamic Studies', 
    attendance: 92, 
    status: 'Active', 
    guardianName: 'Malik Noor', 
    feesPaid: true,
    email: 'sarah.m@student.alhikmah.edu',
    phone: '+1 (555) 345-6789',
    dob: '2011-11-05',
    address: '89 Pine Lane, East District',
    joiningDate: '2022-08-20'
  },
  { 
    id: '4', 
    enrollmentId: 'AH-2024-004', 
    name: 'Omar Farooq', 
    grade: 'Hifz - Year 1', 
    attendance: 78, 
    status: 'Inactive', 
    guardianName: 'Farooq Hassan', 
    feesPaid: true,
    email: 'omar.f@student.alhikmah.edu',
    phone: '+1 (555) 456-7890',
    dob: '2013-07-30',
    address: '67 Maple Drive, South District',
    joiningDate: '2023-08-15'
  },
  { 
    id: '5', 
    enrollmentId: 'AH-2024-005', 
    name: 'Fatima Zahra', 
    grade: 'Theology', 
    attendance: 95, 
    status: 'Active', 
    guardianName: 'Ali Hassan', 
    feesPaid: true,
    email: 'fatima.z@student.alhikmah.edu',
    phone: '+1 (555) 567-8901',
    dob: '2009-09-12',
    address: '23 Birch Road, Central District',
    joiningDate: '2021-08-20'
  },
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
  { id: '4', title: 'Seerah of the Prophet', instructor: 'Ustadha Maryam', schedule: 'Sat 11:00 AM', studentsCount: 60 },
  { id: '5', title: 'Hadith Methodology', instructor: 'Dr. Ibrahim', schedule: 'Mon/Wed 1:00 PM', studentsCount: 18 },
];

export const MOCK_FACULTY = [
  { id: '1', name: 'Sheikh Abdullah Omar', department: 'Quranic Sciences', role: 'Head of Department', email: 'abdullah.o@alhikmah.edu', status: 'Active' },
  { id: '2', name: 'Dr. Rahman Ali', department: 'Islamic Jurisprudence', role: 'Senior Lecturer', email: 'rahman.a@alhikmah.edu', status: 'Active' },
  { id: '3', name: 'Ustadha Maryam Khan', department: 'History & Seerah', role: 'Lecturer', email: 'maryam.k@alhikmah.edu', status: 'On Leave' },
  { id: '4', name: 'Ustadh Bilal Ahmed', department: 'Arabic Language', role: 'Lecturer', email: 'bilal.a@alhikmah.edu', status: 'Active' },
  { id: '5', name: 'Dr. Fatima Syed', department: 'Theology', role: 'Visiting Professor', email: 'fatima.s@alhikmah.edu', status: 'Active' },
];

export const MOCK_FINANCE = [
  { id: 'INV-001', student: 'Yusuf Ahmed', type: 'Tuition Fee - Term 1', amount: 1500, date: '2024-03-01', status: 'Paid' },
  { id: 'INV-002', student: 'Ibrahim Khalil', type: 'Tuition Fee - Term 1', amount: 1500, date: '2024-03-02', status: 'Pending' },
  { id: 'INV-003', student: 'Sarah Malik', type: 'Library Fine', amount: 25, date: '2024-03-05', status: 'Paid' },
  { id: 'INV-004', student: 'Omar Farooq', type: 'Exam Fee', amount: 100, date: '2024-03-10', status: 'Pending' },
  { id: 'INV-005', student: 'Fatima Zahra', type: 'Tuition Fee - Term 1', amount: 1500, date: '2024-03-12', status: 'Paid' },
];

export const DASHBOARD_STATS = [
  { label: 'Total Students', value: '1,240', icon: Users, change: '+12%', trend: 'up' },
  { label: 'Active Faculty', value: '64', icon: GraduationCap, change: '+4%', trend: 'up' },
  { label: 'Courses Active', value: '28', icon: BookOpen, change: '0%', trend: 'neutral' },
  { label: 'Monthly Revenue', value: '$124k', icon: DollarSign, change: '+8%', trend: 'up' },
];

export const MOCK_SCHEDULE = [
  { id: 1, subject: 'Advanced Tajweed', time: '09:00 AM - 10:30 AM', room: 'Hall A', type: 'Lecture' },
  { id: 2, subject: 'Fiqh of Worship', time: '11:00 AM - 12:30 PM', room: 'Room 304', type: 'Seminar' },
  { id: 3, subject: 'Arabic Grammar', time: '02:00 PM - 03:30 PM', room: 'Hall B', type: 'Lecture' },
];

export const MOCK_GRADES = [
  { id: 1, subject: 'Advanced Tajweed', score: 95, grade: 'A', remarks: 'Excellent recitation' },
  { id: 2, subject: 'Fiqh of Worship', score: 88, grade: 'A-', remarks: 'Good understanding of concepts' },
  { id: 3, subject: 'Arabic Grammar', score: 92, grade: 'A', remarks: 'Strong vocabulary usage' },
  { id: 4, subject: 'Islamic History', score: 85, grade: 'B+', remarks: 'Well structured essays' },
];