# Al-Hikmah Institute — Admin Panel

A comprehensive school management system for **Al-Hikmah Islamic Institute**, built with React, TypeScript, and Vite. The platform serves three user roles: **Admin**, **Teacher**, and **Student**, each with dedicated dashboards and workflows.

---

## 🚀 Tech Stack

| Technology       | Version | Purpose                 |
| ---------------- | ------- | ----------------------- |
| React            | 19      | UI Framework            |
| TypeScript       | 5.8     | Type Safety             |
| Vite             | 6       | Build Tool & Dev Server |
| React Router DOM | 7       | Client-side Routing     |
| Recharts         | 3       | Analytics Charts        |
| Lucide React     | 0.574   | Icon Library            |
| Tailwind CSS     | —       | Styling                 |

---

## 📁 Project Structure

```
al-hikmmah/
├── pages/
│   ├── Home.tsx              # Public landing page
│   ├── About.tsx             # About the institute
│   ├── Admissions.tsx        # Admissions info
│   ├── Courses.tsx           # Public course listings
│   ├── Contact.tsx           # Contact page
│   ├── Login.tsx             # Authentication
│   ├── admin/
│   │   ├── Dashboard.tsx     # Admin overview & analytics
│   │   ├── Students.tsx      # Student directory (CRUD)
│   │   ├── StudentDetails.tsx# Individual student profile
│   │   ├── Faculty.tsx       # Faculty management
│   │   ├── CourseManagement.tsx # Course management
│   │   ├── Finance.tsx       # Fee & finance tracking
│   │   └── Settings.tsx      # System settings
│   ├── teacher/
│   │   ├── Dashboard.tsx     # Teacher overview
│   │   ├── Classes.tsx       # Class management
│   │   ├── Attendance.tsx    # Mark attendance
│   │   └── Grading.tsx       # Grade management
│   └── student/
│       ├── Dashboard.tsx     # Student overview
│       ├── Courses.tsx       # Enrolled courses
│       ├── Results.tsx       # Academic results
│       └── Fees.tsx          # Fee status & history
├── components/
│   ├── DashboardLayout.tsx   # Shared layout with sidebar
│   ├── Modal.tsx             # Reusable modal component
│   ├── Button.tsx            # Reusable button component
│   └── ...
├── types.ts                  # TypeScript interfaces
├── constants.ts              # Mock data & constants
├── App.tsx                   # Route definitions
└── index.tsx                 # Entry point
```

---

## 🔑 Routes

### Public

| Route         | Page                   |
| ------------- | ---------------------- |
| `/`           | Home / Landing Page    |
| `/about`      | About the Institute    |
| `/admissions` | Admissions Information |
| `/courses`    | Course Listings        |
| `/contact`    | Contact Us             |
| `/login`      | Login                  |

### Admin

| Route                 | Page                   |
| --------------------- | ---------------------- |
| `/admin`              | Admin Dashboard        |
| `/admin/students`     | Student Directory      |
| `/admin/students/:id` | Student Detail Profile |
| `/admin/faculty`      | Faculty Management     |
| `/admin/courses`      | Course Management      |
| `/admin/finance`      | Finance & Fees         |
| `/admin/settings`     | Settings               |

### Teacher

| Route                 | Page              |
| --------------------- | ----------------- |
| `/teacher`            | Teacher Dashboard |
| `/teacher/classes`    | My Classes        |
| `/teacher/attendance` | Mark Attendance   |
| `/teacher/grades`     | Grading           |

### Student

| Route              | Page              |
| ------------------ | ----------------- |
| `/student`         | Student Dashboard |
| `/student/courses` | My Courses        |
| `/student/results` | Academic Results  |
| `/student/fees`    | Fee Status        |

---

## ✅ Implemented Features

### Admin — Student Directory

- **Pagination** — Page size selector (10/25/50/100), prev/next navigation
- **Advanced Filtering** — Filter by Grade/Program, Status, Fee Status
- **Add Student** — Full registration form with photo upload
- **Edit Student** — Pre-filled modal with all fields editable
- **Suspend Student** — Suspend with mandatory reason, visual badge
- **Delete Student** — Confirmation before deletion
- **Photo/Avatar** — Upload, preview, base64 storage, initials fallback

### Admin — Student Details Page

- **Edit Profile** — Full edit modal accessible from detail page
- **Academic Performance** — Student-specific grades with Add Grade functionality
- **Attendance Tracking** — Mark attendance with status & reason
- **Course Enrollment** — Enroll/drop courses with schedule info
- **Activity Timeline** — Auto-logged chronological event history
- **Personal & Guardian Info** — Contact details, address, DOB

### Admin — Finance

- **Transaction Management** — View, add, edit, delete transactions
- **Date Range Filters** — Filter by custom date ranges
- **PDF Reports** — Generate and download finance reports
- **WhatsApp Sharing** — Share reports via WhatsApp

---

## 💾 Data Persistence

Currently uses **LocalStorage** for all data persistence (frontend-only prototype):

| Key                        | Data                           |
| -------------------------- | ------------------------------ |
| `app_students`             | All student records            |
| `student_grades_${id}`     | Grades per student             |
| `student_attendance_${id}` | Attendance records per student |
| `student_courses_${id}`    | Course enrollments per student |
| `student_activities_${id}` | Activity timeline per student  |

> **Note:** A backend API + database is planned for production. LocalStorage has ~5-10MB limits; photo uploads (base64) can fill this quickly.

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd al-hikmmah

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗺️ Roadmap

### In Progress

- [ ] Complete Student Details UI (Attendance calendar, Course enrollment list, Activity timeline)

### Planned

- [ ] Backend API (Node.js / Express or Django)
- [ ] Database integration (PostgreSQL / MongoDB)
- [ ] Authentication & Authorization (JWT / session-based)
- [ ] Teacher & Student portal enhancements
- [ ] PDF report card generation
- [ ] Email/SMS notifications
- [ ] Cloud storage for student photos (AWS S3 / Cloudinary)
- [ ] PWA support for mobile access

---

## 📄 License

Private — Al-Hikmah Institute. All rights reserved.
