import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { About } from './pages/About';
import { Admissions } from './pages/Admissions';
import { Courses } from './pages/Courses';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/admin/Dashboard';
import { StudentList } from './pages/admin/Students';
import { StudentDetails } from './pages/admin/StudentDetails';
import { FacultyManagement } from './pages/admin/Faculty';
import { CourseManagement } from './pages/admin/CourseManagement';
import { Finance } from './pages/admin/Finance';
import { Settings } from './pages/admin/Settings';
import { TeacherDashboard } from './pages/teacher/Dashboard';
import { TeacherClasses } from './pages/teacher/Classes';
import { TeacherAttendance } from './pages/teacher/Attendance';
import { TeacherGrading } from './pages/teacher/Grading';
import { StudentDashboard } from './pages/student/Dashboard';
import { StudentCourses } from './pages/student/Courses';
import { StudentResults } from './pages/student/Results';
import { StudentFees } from './pages/student/Fees';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<StudentList />} />
        <Route path="/admin/students/:id" element={<StudentDetails />} />
        <Route path="/admin/faculty" element={<FacultyManagement />} />
        <Route path="/admin/courses" element={<CourseManagement />} />
        <Route path="/admin/finance" element={<Finance />} />
        <Route path="/admin/settings" element={<Settings />} />
        
        {/* Teacher Routes */}
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/teacher/classes" element={<TeacherClasses />} />
        <Route path="/teacher/attendance" element={<TeacherAttendance />} />
        <Route path="/teacher/grades" element={<TeacherGrading />} />

        {/* Student Routes */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/courses" element={<StudentCourses />} />
        <Route path="/student/results" element={<StudentResults />} />
        <Route path="/student/fees" element={<StudentFees />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;